import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props { eyebrow: ReactNode; title: ReactNode; description?: ReactNode; pill?: boolean; className?: string; as?: 'h1' | 'h2' | 'h3' }

/** Centered eyebrow + heading + paragraph block, repeated across most sections. */
export function SectionHeader({ eyebrow, title, description, pill = false, className, as: Tag = 'h2' }: Props) {
  return (
    <div className={cn('text-center max-w-3xl mx-auto space-y-3', className)}>
      <span
        className={cn(
          'text-xs font-extrabold uppercase tracking-wider text-[#0096C7]',
          pill && 'inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E0F4FC] border border-[#0096C7]/25',
        )}
      >
        {eyebrow}
      </span>
      <Tag className="text-2xl sm:text-4xl font-black text-[#271953] tracking-tight">{title}</Tag>
      {description && <p className="text-sm text-slate-600">{description}</p>}
    </div>
  );
}
