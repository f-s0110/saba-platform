import { ArrowRight, GraduationCap, MapPin, Plane } from 'lucide-react';
import { SCHOOL_CAMPUSES } from '@/data/campuses';
import { ERASMUS_DESTINATIONS, PILLARS } from '@/data/school';
import { PILLAR_ICONS } from '@/lib/icons';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EnrollButton } from './SiteActions';
import Link from 'next/link';

export default function SchoolInfoSection() {
  return (
    <section className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="glass-card rounded-[2rem] p-6 sm:p-10 relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute -right-16 -bottom-16 w-72 h-72 rounded-full blur-3xl" style={{ background: 'rgba(0, 150, 199, 0.16)' }} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#271953] text-white text-[11px] font-extrabold uppercase tracking-wider">
                <GraduationCap className="w-3.5 h-3.5 text-[#0096C7]" />Информатор за САБА
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#271953] tracking-tight">Училиште создадено за генерациите што го градат утрешниот свет</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                <strong>Приватното средно училиште САБА</strong> е првото приватно стручно средно училиште во Македонија, целосно акредитирано од Министерството за образование и наука (МОН) во 2007 година. Нашата мисија е секој ученик да матурира со конкретни вештини, самодоверба и јасна визија за факултет или кариера.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="p-4 rounded-2xl bg-white/80 border border-[#0096C7]/25 space-y-1">
                <div className="text-xs font-extrabold text-[#0096C7] uppercase">Безбедна и мотивирачка средина</div>
                <p className="text-xs text-slate-600 leading-relaxed">Редовна комуникација со родителите, електронски увид во напредокот и нулта толеранција за врсничко насилство.</p>
              </div>
              <EnrollButton className="w-full py-3.5 px-5 rounded-xl bg-[#271953] hover:bg-[#35236e] text-white text-xs font-extrabold transition-all flex items-center justify-center gap-2 shadow-md">
                <span>Закажи посета во училиште</span><ArrowRight className="w-4 h-4 text-[#0096C7]" />
              </EnrollButton>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <SectionHeader eyebrow="Зошто родителите и учениците ја избираат САБА" title="Образование со европски стандарди" className="max-w-2xl [&_h2]:text-2xl sm:[&_h2]:text-3xl" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <div key={pillar.title} className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7 flex items-start gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#271953] to-[#0096C7] text-white flex items-center justify-center shrink-0 shadow-md"><Icon className="w-6 h-6" /></div>
                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-extrabold text-[#271953]">{pillar.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass-dark rounded-[2rem] p-6 sm:p-10 text-white relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute -top-20 right-10 w-80 h-80 rounded-full blur-3xl" style={{ background: 'rgba(0, 150, 199, 0.35)' }} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0096C7]/25 border border-[#0096C7]/50 text-[#E0F4FC] text-[11px] font-extrabold uppercase tracking-wider">
                <Plane className="w-3.5 h-3.5 text-[#0096C7]" />Меѓународни проекти
              </span>
              <h3 className="text-2xl sm:text-3xl font-black leading-tight">Учи во Македонија, стекнувај искуство низ цела Европа</h3>
              <p className="text-xs sm:text-sm text-[#E0F4FC]/85 leading-relaxed">
                Преку програмата <strong>Erasmus+</strong>, учениците на САБА реализираат двонеделни стручни пракси во европски компании и училишта со 100% покриени трошоци и меѓународен Europass сертификат.
              </p>
              <Link href="/erasmus" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-extrabold transition-colors">
                Погледни ги Еразмус проектите <ArrowRight className="w-3.5 h-3.5 text-[#0096C7]" />
              </Link>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ERASMUS_DESTINATIONS.map((dest) => (
                <div key={dest.city} className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md hover:bg-white/15 transition-all space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-white"><MapPin className="w-4 h-4 text-[#0096C7] shrink-0" /><span>{dest.city}</span></div>
                  <p className="text-xs text-[#E0F4FC]/80 leading-snug">{dest.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div id="campuses-section" className="space-y-8 scroll-mt-24">
          <SectionHeader eyebrow="Наши локации" title="Три современи кампуси во Македонија" className="max-w-2xl [&_h2]:text-2xl sm:[&_h2]:text-3xl" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCHOOL_CAMPUSES.map((campus) => (
              <div key={campus.city} className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-black text-[#271953]">{campus.city}</h3>
                    <span className="px-3 py-1 rounded-full bg-[#E0F4FC] text-[#0096C7] text-[10px] font-extrabold border border-[#0096C7]/25">{campus.badge}</span>
                  </div>
                  <p className="text-xs text-slate-600 flex items-start gap-2"><MapPin className="w-4 h-4 text-[#0096C7] shrink-0 mt-0.5" /><span>{campus.address}</span></p>
                  <p className="text-xs font-semibold text-[#271953]/80 bg-white/70 px-3 py-2 rounded-xl border border-[#271953]/10">{campus.tracks}</p>
                </div>
                <div className="pt-3 border-t border-[#271953]/10 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-600"><span>Телефон:</span><strong className="text-[#271953]">{campus.phone}</strong></div>
                  <div className="flex items-center justify-between text-slate-600"><span>Е-пошта:</span><strong className="text-[#0096C7]">{campus.email}</strong></div>
                  <EnrollButton city={campus.city} className="w-full mt-2 py-2.5 rounded-xl bg-[#271953]/5 hover:bg-[#271953] text-[#271953] hover:text-white font-extrabold text-xs transition-colors">
                    Закажи посета во {campus.city}
                  </EnrollButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
