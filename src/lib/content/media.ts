import { STORAGE_BUCKET } from '@/lib/constants';
import type { MediaImage } from '@/types';

/** Public URL of an object in the (public) media bucket. Safe for server and client code. */
export function mediaUrl(path: string): string {
  const base = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(/\/+$/, '');
  return `${base}/storage/v1/object/public/${STORAGE_BUCKET}/${path}`;
}

export function toImage(path: string | null | undefined): MediaImage | null {
  return path ? { path, url: mediaUrl(path) } : null;
}
