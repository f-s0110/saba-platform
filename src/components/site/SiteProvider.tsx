'use client';

import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { TabKey } from '@/types';
import EnrollmentModal from './EnrollmentModal';

interface EnrollState { open: boolean; track: string; city: string }

interface SiteContextValue {
  activeTab: TabKey;
  /** Switch САБА / УПИСИ mode; navigates home first when called from another page. */
  switchTab: (tab: TabKey) => void;
  /** Opens the enrollment modal. Like before, a null argument keeps the previous preselection. */
  openEnroll: (trackId?: string | null, city?: string | null) => void;
  closeEnroll: () => void;
  enroll: EnrollState;
  /** Smooth-scrolls to a home-page section, navigating to `/` first when needed. */
  goToSection: (id: string, tab?: TabKey) => void;
  startQuiz: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>');
  return ctx;
}

export default function SiteProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>('saba');
  const [enroll, setEnroll] = useState<EnrollState>({ open: false, track: 'informatics', city: 'Скопје' });

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const switchTab = useCallback(
    (tab: TabKey) => {
      setActiveTab(tab);
      if (pathname !== '/') router.push('/');
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pathname, router],
  );

  const goToSection = useCallback(
    (id: string, tab?: TabKey) => {
      if (tab) setActiveTab(tab);
      if (pathname === '/') setTimeout(() => scrollTo(id), 80);
      else router.push(`/#${id}`);
    },
    [pathname, router],
  );

  const openEnroll = useCallback((trackId: string | null = null, city: string | null = null) => {
    setEnroll((prev) => ({ open: true, track: trackId ?? prev.track, city: city ?? prev.city }));
  }, []);
  const closeEnroll = useCallback(() => setEnroll((prev) => ({ ...prev, open: false })), []);
  const startQuiz = useCallback(() => goToSection('quiz-section', 'upisi'), [goToSection]);

  const value = useMemo(
    () => ({ activeTab, switchTab, openEnroll, closeEnroll, enroll, goToSection, startQuiz }),
    [activeTab, switchTab, openEnroll, closeEnroll, enroll, goToSection, startQuiz],
  );

  return (
    <SiteContext.Provider value={value}>
      {children}
      <EnrollmentModal />
    </SiteContext.Provider>
  );
}
