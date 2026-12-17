import { Calendar } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ContentArticle from '@/components/site/ContentArticle';
import { KIND_LABEL } from '@/components/site/NewsBrowser';
import { getPublishedNewsBySlug } from '@/lib/content/queries';
import { formatDate, truncate } from '@/lib/utils';

// Must be a literal for Next.js (keep in sync with PUBLIC_REVALIDATE_SECONDS).
export const revalidate = 60;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getPublishedNewsBySlug((await params).slug);
  if (!item) return { title: 'Не е пронајдено' };
  const description = item.excerpt ?? truncate(item.content, 160);
  return { title: item.title, description, openGraph: { title: item.title, description, ...(item.cover ? { images: [item.cover.url] } : {}) } };
}

export default async function NewsDetailPage({ params }: Props) {
  const item = await getPublishedNewsBySlug((await params).slug);
  if (!item) notFound();
  return (
    <ContentArticle backHref="/news" backLabel="Сите новости" badge={KIND_LABEL[item.kind]} title={item.title} cover={item.cover} text={item.content}
      meta={<span className="inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#0096C7]" />{formatDate(item.published_at)}</span>} />
  );
}
