'use client';

import { ArrowRight, Building2, GraduationCap, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import SabaLogo from './SabaLogo';
import { useSite } from './SiteProvider';
import type { TabKey } from '@/types';

const ANCHOR_LINKS: Array<{ id: string; label: string; tab: TabKey }> = [
  { id: 'tracks-section', label: 'Насоки', tab: 'upisi' },
  { id: 'quiz-section', label: 'Квиз', tab: 'upisi' },
  { id: 'campuses-section', label: 'Локации', tab: 'saba' },
];

const ROUTE_LINKS = [
  { href: '/erasmus', label: 'Еразмус проекти' },
  { href: '/news', label: 'Новости' },
] as const;

export default function Navbar() {
  const { activeTab, switchTab, goToSection, openEnroll } = useSite();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const onHome = pathname === '/';
  const modeActive = (tab: TabKey) => onHome && activeTab === tab;
  const handleMode = (tab: TabKey) => { setMenuOpen(false); switchTab(tab); };
  const anchor = (id: string, tab: TabKey) => () => { setMenuOpen(false); goToSection(id, tab); };
  const isRoute = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
      <nav aria-label="Главна навигација" className="max-w-7xl mx-auto glass-card rounded-2xl sm:rounded-full px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <button onClick={() => handleMode('saba')} className="text-left focus:outline-none group shrink-0" aria-label="САБА Почетна">
          <SabaLogo size="sm" />
        </button>

        {/* Primary mode switcher: САБА vs УПИСИ */}
        <div className="hidden md:flex items-center p-1.5 rounded-full bg-[#271953]/5 border border-[#271953]/10 shrink-0">
          <button
            onClick={() => handleMode('saba')}
            className={cn('px-5 py-2 rounded-full text-xs font-extrabold tracking-wide transition-all duration-300 flex items-center gap-2',
              modeActive('saba') ? 'bg-[#271953] text-white shadow-md shadow-[#271953]/25' : 'text-[#271953] hover:bg-white/60')}
          >
            <Building2 className="w-3.5 h-3.5 text-[#0096C7]" /><span>САБА</span>
          </button>
          <button
            onClick={() => handleMode('upisi')}
            className={cn('px-5 py-2 rounded-full text-xs font-extrabold tracking-wide transition-all duration-300 flex items-center gap-2',
              modeActive('upisi') ? 'bg-gradient-to-r from-[#0096C7] to-[#271953] text-white shadow-md shadow-[#0096C7]/30' : 'text-[#271953] hover:bg-white/60')}
          >
            <GraduationCap className="w-3.5 h-3.5" /><span>УПИСИ 2026/27</span>
          </button>
        </div>

        {/* Wide screens (>=1280px): all links inline + CTA */}
        <div className="hidden xl:flex items-center gap-5 text-xs font-bold text-[#271953]/85">
          {ANCHOR_LINKS.map((l) => (
            <button key={l.id} onClick={anchor(l.id, l.tab)} className="hover:text-[#0096C7] transition-colors">{l.label}</button>
          ))}
          {ROUTE_LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isRoute(l.href) ? 'page' : undefined}
              className={cn('transition-colors whitespace-nowrap', isRoute(l.href) ? 'text-[#0096C7] underline underline-offset-4 decoration-2' : 'hover:text-[#0096C7]')}>
              {l.label}
            </Link>
          ))}
          <CtaButton onClick={() => openEnroll()} />
        </div>

        {/* Tablet / small laptop: only the CTA stays in the bar; links move to the strip below */}
        <div className="hidden md:flex xl:hidden"><CtaButton onClick={() => openEnroll()} /></div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2.5 rounded-xl bg-[#271953]/5 text-[#271953]" aria-label="Мени" aria-expanded={menuOpen}>
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Medium screens (768-1279px): every link, so nothing is hidden */}
      <div className="hidden md:flex xl:hidden flex-wrap justify-center gap-x-5 gap-y-1 mt-2 text-xs font-bold text-[#271953]">
        {ANCHOR_LINKS.map((l) => (
          <button key={l.id} onClick={anchor(l.id, l.tab)} className="px-3 py-1.5 rounded-full glass-card hover:text-[#0096C7] transition-colors">{l.label}</button>
        ))}
        {ROUTE_LINKS.map((l) => (
          <Link key={l.href} href={l.href} aria-current={isRoute(l.href) ? 'page' : undefined} className={cn('px-3 py-1.5 rounded-full glass-card hover:text-[#0096C7] transition-colors', isRoute(l.href) && 'text-[#0096C7]')}>{l.label}</Link>
        ))}
      </div>

      {menuOpen && (
        <div className="md:hidden mt-2 glass-card rounded-2xl p-4 space-y-3 animate-fade-up">
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => handleMode('saba')} className={cn('py-2.5 rounded-xl text-xs font-extrabold', modeActive('saba') ? 'bg-[#271953] text-white' : 'bg-white/70 text-[#271953]')}>САБА</button>
            <button onClick={() => handleMode('upisi')} className={cn('py-2.5 rounded-xl text-xs font-extrabold', modeActive('upisi') ? 'bg-[#0096C7] text-white' : 'bg-white/70 text-[#271953]')}>УПИСИ 2026/27</button>
          </div>
          <div className="flex flex-col gap-2 pt-2 border-t border-[#271953]/10 text-xs font-bold text-[#271953]">
            <button onClick={anchor('tracks-section', 'upisi')} className="py-2 text-left">Образовни насоки</button>
            <button onClick={anchor('quiz-section', 'upisi')} className="py-2 text-left">Квиз: „Која насока е за мене?“</button>
            <button onClick={anchor('campuses-section', 'saba')} className="py-2 text-left">Локации</button>
            {ROUTE_LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className={cn('py-2 text-left', isRoute(l.href) && 'text-[#0096C7]')}>{l.label}</Link>
            ))}
            <button onClick={() => { setMenuOpen(false); openEnroll(); }} className="w-full py-3 rounded-xl bg-gradient-to-r from-[#271953] to-[#0096C7] text-white font-extrabold text-center">
              Електронска пријава за упис
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function CtaButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#271953] to-[#0096C7] text-white text-xs font-extrabold shadow-md shadow-[#0096C7]/25 hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center gap-1.5 whitespace-nowrap">
      <span>Пријави се</span><ArrowRight className="w-3.5 h-3.5" />
    </button>
  );
}
