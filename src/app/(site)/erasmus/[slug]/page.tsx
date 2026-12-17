import { Building2, Calendar, ExternalLink, Hash, MapPin, Users } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ContentArticle from '@/components/site/ContentArticle';
import { STATUS_LABEL, projectPeriod } from '@/components/site/ErasmusGrid';
import { getPublishedErasmusBySlug } from '@/lib/content/queries';
import { truncate } from '@/lib/utils';

// Must be a literal for Next.js (keep in sync with PUBLIC_REVALIDATE_SECONDS).
export const revalidate = 60;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPublishedErasmusBySlug((await params).slug);
  if (!p) return { title: 'Не е пронајдено' };
  const description = p.summary ?? truncate(p.description, 160);
  return { title: p.title, description, openGraph: { title: p.title, description, ...(p.cover ? { images: [p.cover.url] } : {}) } };
}

export default async function ErasmusDetailPage({ params }: Props) {
  const p = await getPublishedErasmusBySlug((await params).slug);
  if (!p) notFound();
  const period = projectPeriod(p);
  const facts = [
    { icon: MapPin, label: 'Дестинација', value: [p.city, p.country].filter(Boolean).join(', ') },
    period && { icon: Calendar, label: 'Период', value: period },
    p.partner_organization && { icon: Building2, label: 'Партнер', value: p.partner_organization },
    p.participants_count != null && { icon: Users, label: 'Учесници', value: String(p.participants_count) },
    p.project_code && { icon: Hash, label: 'Код на проект', value: p.project_code },
  ].filter(Boolean) as Array<{ icon: typeof MapPin; label: string; value: string }>;

  return (
    <ContentArticle backHref="/erasmus" backLabel="Сите Еразмус проекти" badge={STATUS_LABEL[p.status]} title={p.title} cover={p.cover} text={p.description} gallery={p.gallery}
      aside={
        <div className="space-y-4">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="p-3.5 rounded-2xl bg-white/80 border border-[#271953]/10 flex items-start gap-3">
                <Icon className="w-4 h-4 text-[#0096C7] mt-0.5 shrink-0" />
                <div><dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">{label}</dt><dd className="text-sm font-bold text-[#271953]">{value}</dd></div>
              </div>
            ))}
          </dl>
          {p.website_url && (
            <a href={p.website_url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0096C7] hover:text-[#271953]">
              Веб-страница на проектот <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      } />
  );
}
