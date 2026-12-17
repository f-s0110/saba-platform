import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ImageIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { MediaImage } from '@/types';

interface Props {
  href: string;
  image: MediaImage | null;
  badge: ReactNode;
  meta?: ReactNode;
  title: string;
  excerpt?: string | null;
  footer?: ReactNode;
  priority?: boolean;
}

/** Presentational card shared by the News and Erasmus lists. */
export function ContentCard({ href, image, badge, meta, title, excerpt, footer, priority }: Props) {
  return (
    <article className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col h-full">
      <Link href={href} className="relative block h-48 bg-gradient-to-br from-[#271953]/10 to-[#0096C7]/20" aria-label={title}>
        {image ? (
          <Image src={image.url} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" priority={priority} />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-[#271953]/30"><ImageIcon className="w-10 h-10" /></span>
        )}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#0096C7] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">{badge}</span>
      </Link>
      <div className="p-5 flex flex-col gap-2.5 flex-1">
        {meta && <div className="text-[11px] font-bold text-slate-500 flex flex-wrap items-center gap-x-3 gap-y-1">{meta}</div>}
        <h3 className="text-base font-black text-[#271953] leading-snug"><Link href={href} className="hover:text-[#0096C7] transition-colors">{title}</Link></h3>
        {excerpt && <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{excerpt}</p>}
        <div className="mt-auto pt-3 flex items-center justify-between text-xs font-extrabold text-[#271953]">
          {footer ?? <span />}
          <Link href={href} className="inline-flex items-center gap-1.5 text-[#0096C7] hover:text-[#271953] transition-colors">Прочитај повеќе <ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>
      </div>
    </article>
  );
}
