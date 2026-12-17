import type { MetadataRoute } from 'next';
import { listPublishedErasmus, listPublishedNews } from '@/lib/content/queries';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/+$/, '');
  if (!base) return [];
  const [news, erasmus] = await Promise.all([listPublishedNews(undefined, 500), listPublishedErasmus(500)]);
  return [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/about`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${base}/news`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${base}/erasmus`, changeFrequency: 'weekly', priority: 0.8 },
    ...news.map((n) => ({ url: `${base}/news/${n.slug}`, lastModified: n.updated_at })),
    ...erasmus.map((p) => ({ url: `${base}/erasmus/${p.slug}`, lastModified: p.updated_at })),
  ];
}
