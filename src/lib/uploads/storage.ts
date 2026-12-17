import 'server-only';
import { randomUUID } from 'node:crypto';
import { getAdminSupabase } from '@/lib/supabase/admin';
import { STORAGE_BUCKET, type UploadScope } from '@/lib/constants';

/** Uploads a normalised WebP under a server-generated name (client filenames are never used). */
export async function storeWebp(scope: UploadScope, webp: Buffer): Promise<string> {
  const path = `${scope}/${randomUUID()}.webp`;
  const { error } = await getAdminSupabase()
    .storage.from(STORAGE_BUCKET)
    .upload(path, webp, { contentType: 'image/webp', cacheControl: '31536000', upsert: false });
  if (error) {
    console.error('[storage] upload failed', error.message);
    throw new Error('STORAGE_UPLOAD_FAILED');
  }
  return path;
}

/** Best-effort delete; failures are logged, never thrown (they must not block a DB change). */
export async function removeMedia(paths: string[]): Promise<void> {
  const unique = [...new Set(paths.filter(Boolean))];
  if (unique.length === 0) return;
  const { error } = await getAdminSupabase().storage.from(STORAGE_BUCKET).remove(unique);
  if (error) console.error('[storage] remove failed', error.message);
}

/** Of the given paths, returns those no row in either content table references any more. */
export async function filterUnreferenced(paths: string[], exceptRow?: { table: string; id: string }): Promise<string[]> {
  const unique = [...new Set(paths)];
  if (unique.length === 0) return [];
  const db = getAdminSupabase();
  const referenced = new Set<string>();
  const list = unique.join(',');

  for (const table of ['news', 'erasmus_projects'] as const) {
    const columns = table === 'news' ? 'id, cover_image_path' : 'id, cover_image_path, gallery_paths';
    const filter =
      table === 'news'
        ? `cover_image_path.in.(${list})`
        : `cover_image_path.in.(${list}),gallery_paths.ov.{${list}}`;
    const { data, error } = await db.from(table).select(columns).or(filter);
    if (error) {
      // Fail safe: if we cannot prove a file is unused, do not delete it.
      console.error('[storage] reference check failed', error.code);
      return [];
    }
    for (const row of (data ?? []) as unknown as Array<{ id: string; cover_image_path: string | null; gallery_paths?: string[] }>) {
      if (exceptRow && exceptRow.table === table && exceptRow.id === row.id) continue;
      if (row.cover_image_path) referenced.add(row.cover_image_path);
      row.gallery_paths?.forEach((p) => referenced.add(p));
    }
  }
  return unique.filter((p) => !referenced.has(p));
}
