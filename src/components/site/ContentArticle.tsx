import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Prose } from '@/components/ui/Prose';
import type { MediaImage } from '@/types';

interface Props {
  backHref: string;
  backLabel: string;
  badge: ReactNode;
  title: string;
  meta?: ReactNode;
  cover: MediaImage | null;
  text: string;
  aside?: ReactNode;
  gallery?: MediaImage[];
}

/** Detail layout shared by single News and single Erasmus pages. */
export default function ContentArticle({ backHref, backLabel, badge, title, meta, cover, text, aside, gallery = [] }: Props) {
  return (
    <section className="pt-8 pb-20 sm:pt-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link href={backHref} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card glass-card-hover text-xs font-extrabold text-[#271953]">
          <ArrowLeft className="w-4 h-4 text-[#0096C7]" /><span>{backLabel}</span>
        </Link>
        <article className="glass-card rounded-[2rem] overflow-hidden">
          {cover && (
            <div className="relative h-56 sm:h-96">
              <Image src={cover.url} alt="" fill priority sizes="(min-width:1024px) 896px, 100vw" className="object-cover" />
            </div>
          )}
          <div className="p-6 sm:p-10 space-y-6">
            <div className="space-y-3">
              <span className="inline-block px-3 py-1 rounded-lg bg-[#0096C7] text-white text-[10px] font-extrabold uppercase tracking-wider">{badge}</span>
              <h1 className="text-2xl sm:text-4xl font-black text-[#271953] tracking-tight leading-tight">{title}</h1>
              {meta && <div className="text-xs font-bold text-slate-500 flex flex-wrap gap-x-5 gap-y-1">{meta}</div>}
            </div>
            {aside}
            <Prose text={text} />
            {gallery.length > 0 && (
              <div className="pt-4 border-t border-[#271953]/10 space-y-3">
                <h2 className="text-sm font-black uppercase tracking-wider text-[#271953]">Галерија</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {gallery.map((img) => (
                    <a key={img.path} href={img.url} target="_blank" rel="noopener noreferrer" className="relative block aspect-[4/3] rounded-2xl overflow-hidden bg-[#271953]/5">
                      <Image src={img.url} alt="" fill sizes="(min-width:640px) 280px, 50vw" className="object-cover hover:scale-105 transition-transform duration-500" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
