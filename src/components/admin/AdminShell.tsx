import { Globe, LayoutDashboard, Newspaper } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import SabaLogo from '@/components/site/SabaLogo';
import { ADMIN_ROUTE } from '@/lib/constants';
import LogoutButton from './LogoutButton';

const NAV = [
  { href: `${ADMIN_ROUTE}/dashboard`, label: 'Преглед', icon: LayoutDashboard },
  { href: `${ADMIN_ROUTE}/news`, label: 'Новости / Активности', icon: Newspaper },
  { href: `${ADMIN_ROUTE}/erasmus`, label: 'Еразмус проекти', icon: Globe },
];

export default function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #F4F7FB 0%, #E0F4FC 50%, #F4F7FB 100%)' }}>
      <header className="sticky top-0 z-30 px-3 sm:px-6 pt-3">
        <div className="max-w-6xl mx-auto glass-card rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <Link href={`${ADMIN_ROUTE}/dashboard`} aria-label="Админ почетна"><SabaLogo size="sm" /></Link>
          <nav aria-label="Админ навигација" className="flex flex-wrap items-center gap-1.5">
            {NAV.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} className="px-3.5 py-2 rounded-xl text-xs font-extrabold text-[#271953] hover:bg-[#271953]/5 flex items-center gap-2">
                <Icon className="w-3.5 h-3.5 text-[#0096C7]" />{label}
              </Link>
            ))}
            <Link href="/" target="_blank" className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-[#271953]">Сајт ↗</Link>
            <LogoutButton />
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">{children}</main>
    </div>
  );
}
