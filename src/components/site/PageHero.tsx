import type { ReactNode } from 'react';
import { AmbientOrbs } from '@/components/ui/AmbientOrbs';

/** Header band used by the News and Erasmus overview pages. */
export default function PageHero({ eyebrow, title, description, children }: { eyebrow: ReactNode; title: string; description: string; children?: ReactNode }) {
  return (
    <section className="relative pt-10 pb-8 sm:pt-14 overflow-hidden">
      <AmbientOrbs />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4 text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E0F4FC] text-[#0096C7] text-xs font-extrabold uppercase tracking-wider border border-[#0096C7]/25">{eyebrow}</span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#271953] tracking-tight">{title}</h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">{description}</p>
        {children}
      </div>
    </section>
  );
}
