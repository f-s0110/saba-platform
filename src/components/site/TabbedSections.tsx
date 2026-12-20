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
      {saba ? <>{info}{tracks}{quiz}</> : <>{quiz}{tracks}{info}</>}
      <EnrollmentSection />
    </>
  );
}
