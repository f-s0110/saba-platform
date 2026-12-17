'use client';

import Link from 'next/link';
import { useSite } from './SiteProvider';

/** Interactive quick links of the footer (the rest of the footer is a Server Component). */
export default function FooterQuickLinks() {
  const { switchTab, goToSection, openEnroll } = useSite();
  const link = 'hover:text-white transition-colors';
  return (
    <ul className="space-y-2 text-[#E0F4FC]/85 font-semibold">
      <li><button onClick={() => switchTab('saba')} className={link}>За САБА</button></li>
      <li><button onClick={() => goToSection('tracks-section', 'upisi')} className={link}>Насоки 2026/27</button></li>
      <li><button onClick={() => goToSection('quiz-section', 'upisi')} className={link}>Квиз за насока</button></li>
      <li><Link href="/erasmus" className={link}>Еразмус проекти</Link></li>
      <li><Link href="/news" className={link}>Новости</Link></li>
      <li><button onClick={() => openEnroll()} className="text-[#0096C7] hover:text-white font-extrabold transition-colors">Електронска пријава</button></li>
    </ul>
  );
}
