'use client';

import { Calendar, Newspaper } from 'lucide-react';
import { useState } from 'react';
import { ContentCard } from '@/components/ui/ContentCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { cn, formatDate, truncate } from '@/lib/utils';
import type { NewsItem, NewsKind } from '@/types';

export const KIND_LABEL: Record<NewsKind, string> = { news: 'Новост', activity: 'Активност' };
const FILTERS: Array<{ key: NewsKind | 'all'; label: string }> = [
  { key: 'all', label: 'Сите' },
  { key: 'news', label: 'Новости' },
  { key: 'activity', label: 'Дневни активности' },
];

/** Client-side filter so the page itself stays statically cached (no searchParams). */
export default function NewsBrowser({ items }: { items: NewsItem[] }) {
  const [filter, setFilter] = useState<NewsKind | 'all'>('all');
  const visible = filter === 'all' ? items : items.filter((i) => i.kind === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-center gap-2.5" role="tablist" aria-label="Филтер">
        {FILTERS.map((f) => (
          <button key={f.key} role="tab" aria-selected={filter === f.key} onClick={() => setFilter(f.key)}
            className={cn('px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all', filter === f.key ? 'bg-gradient-to-r from-[#271953] to-[#0096C7] text-white shadow-md' : 'glass-card text-[#271953] hover:bg-white')}>
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={Newspaper} title="Нема објави" text="Наскоро ќе додадеме нови објави. Навратете се повторно." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item, i) => (
            <ContentCard key={item.id} href={`/news/${item.slug}`} image={item.cover} badge={KIND_LABEL[item.kind]} priority={i < 3}
              meta={<span className="inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#0096C7]" />{formatDate(item.published_at)}</span>}
              title={item.title} excerpt={item.excerpt ?? truncate(item.content, 160)} />
          ))}
        </div>
      )}
    </div>
  );
}
