import 'server-only';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import type { ZodTypeAny, z } from 'zod';
import { getAdminSupabase } from '@/lib/supabase/admin';
import { apiError, readJsonBody } from '@/lib/auth/guard';
import { CONTENT_CACHE_TAG } from '@/lib/constants';
import { fieldErrors, uuid } from '@/lib/validation/common';
import { publishToggleSchema } from '@/lib/validation/auth';
import { filterUnreferenced, removeMedia } from '@/lib/uploads/storage';
import { slugify, withRandomSuffix } from '@/lib/utils';

/**
 * Generic, security-checked CRUD handlers used by both /api/admin/news and /api/admin/erasmus.
 * (Authentication + same-origin checks are applied by `withAdmin` in each route file.)
 */

export interface ResourceConfig<S extends ZodTypeAny> {
  table: 'news' | 'erasmus_projects';
  schema: S;
  /** Public listing + detail URL prefix, e.g. `/news`. */
  publicBase: string;
  /** Columns that hold storage paths. */
  imageColumns: { cover: 'cover_image_path'; gallery?: 'gallery_paths' };
}

type Params = { params: Promise<{ id: string }> };
type Row = Record<string, unknown> & { id: string; slug: string; cover_image_path: string | null; gallery_paths?: string[] };

function purgeCaches(base: string) {
  revalidateTag(CONTENT_CACHE_TAG, { expire: 0 });
  revalidatePath(base);
  revalidatePath(`${base}/[slug]`, 'page');
  revalidatePath('/sitemap.xml');
}

function imagePaths(row: Pick<Row, 'cover_image_path' | 'gallery_paths'>): string[] {
  return [row.cover_image_path, ...(row.gallery_paths ?? [])].filter((p): p is string => Boolean(p));
}

export function createResourceHandlers<S extends ZodTypeAny>(cfg: ResourceConfig<S>) {
  const { table, schema, publicBase } = cfg;

  async function parseId(ctx: Params): Promise<string | null> {
    const parsed = uuid.safeParse((await ctx.params).id);
    return parsed.success ? parsed.data : null;
  }

  async function parseInput(req: NextRequest): Promise<{ ok: true; data: z.infer<S> } | { ok: false; response: Response }> {
    const body = await readJsonBody(req);
    if (body instanceof Response) return { ok: false, response: body };
    const parsed = schema.safeParse(body);
    if (!parsed.success) return { ok: false, response: apiError(422, 'Проверете ги означените полиња.', fieldErrors(parsed.error)) };
    return { ok: true, data: parsed.data };
  }

  /** POST /api/admin/<resource> */
  async function create(req: NextRequest): Promise<Response> {
    const input = await parseInput(req);
    if (!input.ok) return input.response;
    const data = input.data as Record<string, unknown> & { title: string };
    const db = getAdminSupabase();

    let slug = slugify(data.title);
    for (let attempt = 0; attempt < 4; attempt++) {
      const { data: inserted, error } = await db.from(table).insert({ ...data, slug }).select('id, slug').single();
      if (!error && inserted) {
        purgeCaches(publicBase);
        return NextResponse.json({ id: inserted.id, slug: inserted.slug }, { status: 201 });
      }
      if (error?.code === '23505') {
        slug = withRandomSuffix(slugify(data.title)); // slug already taken
        continue;
      }
      console.error(`[admin:${table}] insert failed`, error?.code);
      return apiError(500, 'Записот не може да се зачува.');
    }
    return apiError(409, 'Не може да се генерира уникатна адреса. Променете го насловот.');
  }

  /** PUT /api/admin/<resource>/:id */
  async function update(req: NextRequest, ctx: Params): Promise<Response> {
    const id = await parseId(ctx);
    if (!id) return apiError(400, 'Невалиден идентификатор.');
    const input = await parseInput(req);
    if (!input.ok) return input.response;
    const data = input.data as Record<string, unknown>;
    const db = getAdminSupabase();

    const { data: existing, error: readError } = await db.from(table).select('*').eq('id', id).maybeSingle();
    if (readError) return apiError(500, 'Записот не може да се прочита.');
    if (!existing) return apiError(404, 'Записот не е пронајден.');
    const before = existing as Row;

    const { error } = await db.from(table).update(data).eq('id', id);
    if (error) {
      console.error(`[admin:${table}] update failed`, error.code);
      return apiError(500, 'Записот не може да се зачува.');
    }

    // Drop images that were removed from this record and are not used anywhere else.
    const keep = new Set(imagePaths(data as Row));
    const removed = imagePaths(before).filter((p) => !keep.has(p));
    await removeMedia(await filterUnreferenced(removed));

    purgeCaches(publicBase);
    return NextResponse.json({ id, slug: before.slug });
  }

  /** PATCH /api/admin/<resource>/:id  { published: boolean } */
  async function togglePublished(req: NextRequest, ctx: Params): Promise<Response> {
    const id = await parseId(ctx);
    if (!id) return apiError(400, 'Невалиден идентификатор.');
    const body = await readJsonBody(req, 1024);
    if (body instanceof Response) return body;
    const parsed = publishToggleSchema.safeParse(body);
    if (!parsed.success) return apiError(422, 'Невалидни податоци.');

    const { data, error } = await getAdminSupabase().from(table).update({ published: parsed.data.published }).eq('id', id).select('id').maybeSingle();
    if (error) return apiError(500, 'Статусот не може да се промени.');
    if (!data) return apiError(404, 'Записот не е пронајден.');
    purgeCaches(publicBase);
    return NextResponse.json({ id, published: parsed.data.published });
  }

  /** DELETE /api/admin/<resource>/:id */
  async function remove(_req: NextRequest, ctx: Params): Promise<Response> {
    const id = await parseId(ctx);
    if (!id) return apiError(400, 'Невалиден идентификатор.');
    const db = getAdminSupabase();

    const { data: existing, error: readError } = await db.from(table).select('*').eq('id', id).maybeSingle();
    if (readError) return apiError(500, 'Записот не може да се прочита.');
    if (!existing) return apiError(404, 'Записот не е пронајден.');

    const { error } = await db.from(table).delete().eq('id', id);
    if (error) {
      console.error(`[admin:${table}] delete failed`, error.code);
      return apiError(500, 'Записот не може да се избрише.');
    }
    await removeMedia(await filterUnreferenced(imagePaths(existing as Row)));
    purgeCaches(publicBase);
    return NextResponse.json({ id });
  }

  return { create, update, togglePublished, remove };
}
