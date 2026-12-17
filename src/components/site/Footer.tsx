import { Clock, Lock, Mail, MapPin, Phone, Shield } from 'lucide-react';
import Link from 'next/link';
import { ADMIN_ROUTE } from '@/lib/constants';
import FooterQuickLinks from './FooterQuickLinks';
import SabaLogo from './SabaLogo';

export default function Footer() {
  return (
    <footer className="bg-[#271953] text-white pt-16 pb-10 relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(0, 150, 199, 0.18)' }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="lg:col-span-4 space-y-4">
            <SabaLogo lightText size="md" />
            <p className="text-xs text-[#E0F4FC]/80 leading-relaxed max-w-sm">
              Прво приватно стручно средно училиште во Република Македонија. Современа настава, менторство и меѓународни Erasmus+ искуства.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 text-[11px] font-bold text-[#E0F4FC]">
              <Shield className="w-4 h-4 text-[#0096C7]" /><span>100% Акредитирано од МОН во 2007</span>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-2.5 text-xs">
            <h4 className="font-black uppercase tracking-wider text-[#0096C7]">Кампус Скопје</h4>
            <p className="text-[#E0F4FC]/85 flex items-start gap-2"><MapPin className="w-4 h-4 text-[#0096C7] shrink-0 mt-0.5" /><span>ул. Антон Попов бр. 1/2, Скопје</span></p>
            <p className="text-[#E0F4FC]/85 flex items-center gap-2"><Clock className="w-4 h-4 text-[#0096C7] shrink-0" /><span>Пон – Пет: 08:00 – 16:00</span></p>
            <p className="text-[#E0F4FC]/85 flex items-center gap-2"><Phone className="w-4 h-4 text-[#0096C7] shrink-0" /><span>+389 78 384 005</span></p>
            <p className="text-[#E0F4FC]/85 flex items-center gap-2"><Mail className="w-4 h-4 text-[#0096C7] shrink-0" /><span>info@saba.edu.mk</span></p>
          </div>

          <div className="lg:col-span-3 space-y-2.5 text-xs">
            <h4 className="font-black uppercase tracking-wider text-[#0096C7]">Штип и Битола</h4>
            <p className="text-[#E0F4FC]/85"><strong>Штип:</strong> ул. Браќа Миладиновци бр. 6</p>
            <p className="text-[#E0F4FC]/85"><strong>Битола:</strong> ул. Солунска 168 Б</p>
            <p className="text-[#E0F4FC]/75 pt-1">Официјален веб: <span className="text-white font-bold">www.saba.edu.mk</span></p>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-xs">
            <h4 className="font-black uppercase tracking-wider text-[#0096C7]">Брзи линкови</h4>
            <FooterQuickLinks />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#E0F4FC]/65">
          <div>© {new Date().getFullYear()} Приватно средно училиште САБА. Сите права се задржани.</div>
          <div className="flex items-center gap-4">
            <span>Дизајнирано за идните генерации лидери и иноватори.</span>
            <Link href={ADMIN_ROUTE} rel="nofollow" className="inline-flex items-center gap-1 text-[#E0F4FC]/50 hover:text-white transition-colors" aria-label="Администрација">
              <Lock className="w-3 h-3" /><span>Админ</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
