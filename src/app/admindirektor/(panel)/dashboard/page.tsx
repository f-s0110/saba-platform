import { Globe, Newspaper, Plus } from 'lucide-react';
import Link from 'next/link';
import { ButtonLink } from '@/components/ui/Button';
import { requireAdmin } from '@/lib/auth/guard';
import { adminCounts } from '@/lib/content/admin-queries';
import { ADMIN_ROUTE } from '@/lib/constants';

export default async function DashboardPage() {
  await requireAdmin();
  const c = await adminCounts();
  const cards = [
    { title: 'Новости и активности', icon: Newspaper, total: c.news, published: c.newsPublished, href: `${ADMIN_ROUTE}/news` },
    { title: 'Еразмус проекти', icon: Globe, total: c.erasmus, published: c.erasmusPublished, href: `${ADMIN_ROUTE}/erasmus` },
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-xl sm:text-2xl font-black text-[#271953]">Добредојдовте</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map(({ title, icon: Icon, total, published, href }) => (
          <div key={href} className="glass-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#271953] to-[#0096C7] text-white flex items-center justify-center"><Icon className="w-5 h-5" /></div>
              <Link href={href} className="text-base font-black text-[#271953] hover:text-[#0096C7]">{title}</Link>
            </div>
            <p className="text-sm text-slate-600"><strong className="text-2xl text-[#271953]">{total}</strong> вкупно • {published} објавени • {total - published} нацрти</p>
            <ButtonLink href={`${href}/new`} size="sm"><Plus className="w-3.5 h-3.5" />Додади</ButtonLink>
          </div>
        ))}
      </div>
    </div>
  );
}
