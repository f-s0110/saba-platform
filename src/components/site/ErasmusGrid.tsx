import { Calendar, Globe, MapPin, Users } from 'lucide-react';
import { ContentCard } from '@/components/ui/ContentCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatDate, truncate } from '@/lib/utils';
import type { ErasmusItem, ErasmusStatus } from '@/types';

export const STATUS_LABEL: Record<ErasmusStatus, string> = { completed: 'Завршен проект', visited: 'Посетен' };

export function projectPeriod(item: Pick<ErasmusItem, 'start_date' | 'end_date'>): string | null {
  if (item.start_date && item.end_date) return `${formatDate(item.start_date, 'short')} – ${formatDate(item.end_date, 'short')}`;
  if (item.start_date) return formatDate(item.start_date, 'short');
  return null;
}

export default function ErasmusGrid({ items }: { items: ErasmusItem[] }) {
  if (items.length === 0) {
    return <EmptyState icon={Globe} title="Нема објавени проекти" text="Еразмус проектите ќе бидат прикажани овде штом ги додадеме." />;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((p, i) => {
        const period = projectPeriod(p);
        return (
          <ContentCard key={p.id} href={`/erasmus/${p.slug}`} image={p.cover} badge={STATUS_LABEL[p.status]} priority={i < 3}
            meta={<>
              <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#0096C7]" />{[p.city, p.country].filter(Boolean).join(', ')}</span>
              {period && <span className="inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#0096C7]" />{period}</span>}
            </>}
            title={p.title} excerpt={p.summary ?? truncate(p.description, 160)}
            footer={p.participants_count ? <span className="inline-flex items-center gap-1.5 text-slate-500"><Users className="w-3.5 h-3.5" />{p.participants_count} учесници</span> : undefined} />
        );
      })}
    </div>
  );
}
