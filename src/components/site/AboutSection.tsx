import { ArrowLeft, Award, BookOpen, Calendar, Compass, ExternalLink, FileCheck2, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { ACCREDITATION_DOCUMENTS } from '@/data/school';
import { AmbientOrbs } from '@/components/ui/AmbientOrbs';
import { EnrollButton, QuizButton } from './SiteActions';

export default function AboutSection() {
  return (
    <section id="about-section" className="relative pt-8 pb-20 sm:pt-12 sm:pb-28 overflow-hidden animate-fade-up">
      <AmbientOrbs />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-6">
          <Link href="/" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card glass-card-hover text-xs font-extrabold text-[#271953] transition-all">
            <ArrowLeft className="w-4 h-4 text-[#0096C7]" /><span>Назад на почетна</span>
          </Link>
        </div>

        <div className="glass-card rounded-[2rem] p-6 sm:p-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0F4FC]/80 border border-[#0096C7]/25 text-xs font-extrabold text-[#271953]">
            <BookOpen className="w-3.5 h-3.5 text-[#0096C7]" /><span>За нас</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-[#271953] tracking-tight leading-tight">ЗА САБА-Средношколска Академија за Бизнис Администрација</h1>

          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
            <p>
              Знаењето отвара нови можности, дава сила и мудрост, кои се неопходно потребни во животот. Затоа е важно да се стекне што е можно повеќе знаење низ процесот на образование. Но, образованието е многу повеќе од наставна програма.
            </p>
            <p>
              Досегашните 19 години на САБА ја оправдаа не само потребата од нејзино постоење, но и самото име на САБА кое покрај „знаење” го означува и моментот на сфаќање – „Аха, сега знам!” – но и моментот кога Сонцето се крева над хоризонтот и се раѓа нов ден. Како што хоризонтот нема граници, така и ние во следните децении очекуваме бројни задоволни генерации, чиј сон ќе стане реалност.
            </p>
            <p>
              САБА им овозможува на сите ученици да стекнат знаења, способности и самопочитување. Наша главна цел е да ја унапредиме способноста за комуникација на учениците, да ги поттикнеме ефикасно да ги решаваат проблемите и ефективно да размислуваат, со цел да го подобрат квалитетот на животот и да дадат свој придонес во општеството.
            </p>
            <div className="pt-2">
              <h2 className="text-lg sm:text-xl font-black text-[#271953] uppercase tracking-wide flex items-center gap-2"><Award className="w-5 h-5 text-[#0096C7]" /><span>НАШАТА МИСИЈА</span></h2>
            </div>
            <p>
              Наша цел е да создадеме позитивна средина која ќе ги промовира и истакнува постигнувањата на учениците. Наставата се одвива во мали групи, во кои секој ученик ќе има можности да се стекне со поголемо лично образование.
            </p>
            <p>
              Учениците учествуваат во строга академска програма која ќе ги подготви за повисоко образование, а истовремено и ќе ги внесе во деловниот свет преку разни изборни и волонтерски активности. На сите ученици ќе им овозможиме образование со висок квалитет за да бидеме сигурни дека нашите матуранти ќе бидат добро подготвени и успешни во нивните професионални ангажмани насочени кон развојот и напредокот на Р. Македонија.
            </p>
            <p className="font-bold text-[#271953] pt-1">САБА е првото приватно средно стручно училиште во Македонија. Саба е првото приватно средно стручно училиште во Македонија. За прв пат е акредитирано од МОН во 2007 година. Акредитациите за сите насоки се повторно обновени во 2026 година.</p>
          </div>

          <div className="pt-6 border-t border-[#271953]/10 space-y-4">
            <h2 className="text-lg sm:text-xl font-black text-[#271953] uppercase tracking-wide flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-[#0096C7]" /><span>АКРЕДИТАЦИЈА:</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ACCREDITATION_DOCUMENTS.map((item) => (
                <a key={item.id} href={item.docUrl} target="_blank" rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-white/80 hover:bg-white backdrop-blur-md border border-[#0096C7]/25 hover:border-[#0096C7] shadow-sm hover:shadow-md transition-all text-left flex flex-col justify-between gap-3 group">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#0096C7]"><FileCheck2 className="w-3.5 h-3.5 shrink-0" /><span>{item.docNumber} • {item.date}</span></div>
                    <h3 className="text-sm font-black text-[#271953] leading-snug group-hover:text-[#0096C7] transition-colors">{item.qualification}</h3>
                    <p className="text-xs text-slate-600 font-medium">{item.sector}</p>
                  </div>
                  <div className="pt-2 border-t border-[#271953]/10 flex items-center justify-between text-[11px] font-extrabold text-[#271953]">
                    <span>Официјален документ</span><ExternalLink className="w-4 h-4 text-[#0096C7] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <QuizButton className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#271953] to-[#0096C7] hover:opacity-95 text-white font-extrabold text-sm shadow-lg shadow-[#0096C7]/20 transition-all hover:scale-[1.02] flex items-center justify-center gap-2">
              <Compass className="w-4 h-4 text-[#E0F4FC]" /><span>Откриј ја својата насока</span>
            </QuizButton>
            <EnrollButton className="px-6 py-3.5 rounded-2xl glass-card glass-card-hover text-[#271953] font-extrabold text-sm flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4 text-[#0096C7]" /><span>Информирај се за упис</span>
            </EnrollButton>
          </div>
        </div>
      </div>
    </section>
  );
}
