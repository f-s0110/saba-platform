import 'server-only';
import { getPublicSupabase } from '@/lib/supabase/public';
import { toImage } from '@/lib/content/media';
import type { ErasmusItem, ErasmusRow, NewsItem, NewsKind, NewsRow } from '@/types';

/**
 * PUBLIC reads. They run with the anon key, so Postgres Row Level Security independently guarantees
 * that only `published = true` rows can ever be returned, even if a filter below were forgotten.
 */

const NEWS_LIST_COLUMNS = 'id, slug, kind, title, excerpt, content, cover_image_path, published, published_at, created_at, updated_at';
const ERASMUS_COLUMNS =
  'id, slug, title, summary, description, status, country, city, partner_organization, project_code, start_date, end_date, participants_count, website_url, cover_image_path, gallery_paths, published, published_at, created_at, updated_at';

export function toNewsItem(row: NewsRow): NewsItem {
  const { cover_image_path, ...rest } = row;
  return { ...rest, cover: toImage(cover_image_path) };
}

export function toErasmusItem(row: ErasmusRow): ErasmusItem {
  const { cover_image_path, gallery_paths, ...rest } = row;
  return {
    ...rest,
    cover: toImage(cover_image_path),
    gallery: (gallery_paths ?? []).map((p) => toImage(p)!).filter(Boolean),
  };
}

export async function listPublishedNews(kind?: NewsKind, limit = 60): Promise<NewsItem[]> {
  const db = getPublicSupabase();
  if (!db) return [];
  let query = db.from('news').select(NEWS_LIST_COLUMNS).eq('published', true).order('published_at', { ascending: false }).limit(limit);
  if (kind) query = query.eq('kind', kind);
  const { data, error } = await query;
  if (error) {
    console.error('[content] listPublishedNews failed', error.code);
    return [];
  }
  return ((data ?? []) as NewsRow[]).map(toNewsItem);
}

export async function getPublishedNewsBySlug(slug: string): Promise<NewsItem | null> {
  const db = getPublicSupabase();
  if (!db) return null;
  const { data, error } = await db.from('news').select(NEWS_LIST_COLUMNS).eq('slug', slug).eq('published', true).maybeSingle();
  if (error) {
    console.error('[content] getPublishedNewsBySlug failed', error.code);
    return null;
  }
  return data ? toNewsItem(data as NewsRow) : null;
}

export async function listPublishedErasmus(limit = 60): Promise<ErasmusItem[]> {
  const db = getPublicSupabase();
  if (!db) return [];
  const { data, error } = await db
    .from('erasmus_projects')
    .select(ERASMUS_COLUMNS)
    .eq('published', true)
    .order('start_date', { ascending: false, nullsFirst: false })
    .order('published_at', { ascending: false })
    .limit(limit);
  if (error) {
    console.error('[content] listPublishedErasmus failed', error.code);
    return [];
  }
  return ((data ?? []) as ErasmusRow[]).map(toErasmusItem);
}

export async function getPublishedErasmusBySlug(slug: string): Promise<ErasmusItem | null> {
  const db = getPublicSupabase();
  if (!db) return null;
  const { data, error } = await db.from('erasmus_projects').select(ERASMUS_COLUMNS).eq('slug', slug).eq('published', true).maybeSingle();
  if (error) {
    console.error('[content] getPublishedErasmusBySlug failed', error.code);
    return null;
  }
  return data ? toErasmusItem(data as ErasmusRow) : null;
}
