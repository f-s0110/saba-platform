'use client';

import { Calendar, Clock, Mail, Phone } from 'lucide-react';
import EnrollmentForm from './EnrollmentForm';
import { useSite } from './SiteProvider';

/** Embedded enrollment section at the bottom of the home page. */
export default function EnrollmentSection() {
  const { enroll } = useSite();
  return (
    <section id="enrollment-section" className="py-16 sm:py-20 relative scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-[2rem] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E0F4FC] text-[#0096C7] text-[11px] font-extrabold uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5" /> Уписи 2026/2027
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#271953] leading-tight">Електронска пријава и закажување посета</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Оставете податоци за да закажете индивидуална посета на кампусот, разговор со педагошкиот тим или онлајн консултација во работно време.
              </p>
              <div className="p-4 rounded-2xl bg-[#271953] text-white space-y-2.5 text-xs">
                <div className="font-extrabold text-[#0096C7]">Директен контакт и работно време:</div>
                <div className="flex items-center gap-2 text-[#E0F4FC]"><Clock className="w-3.5 h-3.5 text-[#0096C7] shrink-0" /><span>Пон – Пет: 08:00 – 16:00 часот</span></div>
                <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-[#0096C7] shrink-0" /><span>+389 78 384 005</span></div>
                <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-[#0096C7] shrink-0" /><span>info@saba.edu.mk</span></div>
              </div>
            </div>
            <div className="lg:col-span-8">
              <EnrollmentForm initialTrack={enroll.track} initialCity={enroll.city} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
