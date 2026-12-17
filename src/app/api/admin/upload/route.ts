import { NextResponse } from 'next/server';
import { z } from 'zod';
import { apiError, readJsonBody, withAdmin } from '@/lib/auth/guard';
import { MAX_IMAGE_BYTES, MAX_IMAGE_MB, UPLOAD_SCOPES, mediaPathRegex } from '@/lib/constants';
import { mediaUrl } from '@/lib/content/media';
import { validateAndNormalizeImage } from '@/lib/uploads/image';
import { filterUnreferenced, removeMedia, storeWebp } from '@/lib/uploads/storage';

export const runtime = 'nodejs';

/** POST multipart/form-data { scope: 'news'|'erasmus', file: File } -> { path, url } */
export const POST = withAdmin(async (req) => {
  const declared = Number(req.headers.get('content-length') ?? 0);
  if (declared > MAX_IMAGE_BYTES + 64 * 1024) {
    return apiError(413, `Сликата е преголема (максимум ${MAX_IMAGE_MB} MB).`);
  }
  if (!(req.headers.get('content-type') ?? '').toLowerCase().startsWith('multipart/form-data')) {
    return apiError(415, 'Неподдржан тип на содржина.');
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return apiError(400, 'Невалидно барање.');
  }

  const scope = form.get('scope');
  const file = form.get('file');
  if (typeof scope !== 'string' || !(UPLOAD_SCOPES as readonly string[]).includes(scope)) return apiError(422, 'Невалиден опсег.');
  if (!(file instanceof File)) return apiError(422, 'Не е избрана датотека.');

  const checked = await validateAndNormalizeImage(file);
  if (!checked.ok) return apiError(checked.status, checked.error);

  const path = await storeWebp(scope as (typeof UPLOAD_SCOPES)[number], checked.webp);
  return NextResponse.json({ path, url: mediaUrl(path) }, { status: 201 });
});

const cleanupSchema = z
  .object({ paths: z.array(z.string().max(100)).min(1).max(12) })
  .strict();

/** DELETE { paths } — removes freshly uploaded images the admin abandoned (only if no record uses them). */
export const DELETE = withAdmin(async (req) => {
  const body = await readJsonBody(req, 4096);
  if (body instanceof Response) return body;
  const parsed = cleanupSchema.safeParse(body);
  if (!parsed.success) return apiError(422, 'Невалидни податоци.');

  const valid = parsed.data.paths.filter((p) => UPLOAD_SCOPES.some((s) => mediaPathRegex(s).test(p)));
  await removeMedia(await filterUnreferenced(valid));
  return NextResponse.json({ ok: true });
});
