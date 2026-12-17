'use client';

import { Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useSite } from './SiteProvider';
import EnrollmentSection from './EnrollmentSection';

interface Props { info: ReactNode; tracks: ReactNode; quiz: ReactNode }

/**
 * Home-page body. The three sections are rendered on the server and passed in as props;
 * only their ORDER depends on the САБА / УПИСИ tab (same behaviour as the original SPA).
 */
export default function TabbedSections({ info, tracks, quiz }: Props) {
  const { activeTab, switchTab } = useSite();
  const saba = activeTab === 'saba';

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-2xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#271953] px-2">
            <Sparkles className="w-4 h-4 text-[#0096C7]" />
            <span>
              {saba
                ? 'Моментално го разгледувате информаторот за САБА (кампуси, Erasmus+ и насоки).'
                : 'Моментално сте во делот УПИСИ 2026/27 (интерактивен квиз, програми и пријава).'}
            </span>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button onClick={() => switchTab('saba')} className={cn('flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-extrabold transition-all', saba ? 'bg-[#271953] text-white' : 'bg-white/70 text-[#271953] hover:bg-white')}>САБА Инфо</button>
            <button onClick={() => switchTab('upisi')} className={cn('flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-extrabold transition-all', !saba ? 'bg-[#0096C7] text-white' : 'bg-white/70 text-[#271953] hover:bg-white')}>УПИСИ 2026/27</button>
          </div>
        </div>
      </div>

      {saba ? <>{info}{tracks}{quiz}</> : <>{quiz}{tracks}{info}</>}
      <EnrollmentSection />
    </>
  );
}
