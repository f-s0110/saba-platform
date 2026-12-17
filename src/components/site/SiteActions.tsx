'use client';

import type { ReactNode } from 'react';
import { useSite } from './SiteProvider';

/** Tiny client leaves so surrounding sections can stay Server Components. */
export function EnrollButton({ track = null, city = null, className, children }: { track?: string | null; city?: string | null; className?: string; children: ReactNode }) {
  const { openEnroll } = useSite();
  return <button type="button" onClick={() => openEnroll(track, city)} className={className}>{children}</button>;
}

export function QuizButton({ className, children }: { className?: string; children: ReactNode }) {
  const { startQuiz } = useSite();
  return <button type="button" onClick={startQuiz} className={className}>{children}</button>;
}
