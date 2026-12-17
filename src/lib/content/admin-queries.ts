import 'server-only';
import { getAdminSupabase } from '@/lib/supabase/admin';
import type { ErasmusRow, NewsRow } from '@/types';
import { toErasmusItem, toNewsItem } from '@/lib/content/queries';

/** ADMIN reads (service role; includes drafts). Call only after `requireAdmin()`. */

export async function adminListNews(): Promise<NewsRow[]> {
  const { data, error } = await getAdminSupabase().from('news').select('*').order('published_at', { ascending: false }).limit(500);
  if (error) {
    console.error('[admin] list news failed', error.code);
    return [];
  }
  return (data ?? []) as NewsRow[];
}

export async function adminGetNews(id: string) {
  const { data, error } = await getAdminSupabase().from('news').select('*').eq('id', id).maybeSingle();
  if (error || !data) return null;
  return toNewsItem(data as NewsRow);
}

export async function adminListErasmus(): Promise<ErasmusRow[]> {
  const { data, error } = await getAdminSupabase().from('erasmus_projects').select('*').order('published_at', { ascending: false }).limit(500);
  if (error) {
    console.error('[admin] list erasmus failed', error.code);
    return [];
  }
  return (data ?? []) as ErasmusRow[];
}

export async function adminGetErasmus(id: string) {
  const { data, error } = await getAdminSupabase().from('erasmus_projects').select('*').eq('id', id).maybeSingle();
  if (error || !data) return null;
  return toErasmusItem(data as ErasmusRow);
}

export async function adminCounts() {
  const db = getAdminSupabase();
  const count = async (table: string, published?: boolean) => {
    let q = db.from(table).select('id', { count: 'exact', head: true });
    if (published !== undefined) q = q.eq('published', published);
    const { count: n } = await q;
    return n ?? 0;
  };
  const [news, newsPub, erasmus, erasmusPub] = await Promise.all([
    count('news'),
    count('news', true),
    count('erasmus_projects'),
    count('erasmus_projects', true),
  ]);
  return { news, newsPublished: newsPub, erasmus, erasmusPublished: erasmusPub };
}
