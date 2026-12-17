import { CalendarRange } from 'lucide-react';
import type { CurriculumYear } from '@/types';


export default function CurriculumGrid({ plan, trackName }: { plan: CurriculumYear[]; trackName: string }) {
    if (plan.length === 0) return null;
    return (
        <div className="mt-10 pt-8 border-t border-[#271953]/10 space-y-5">
            <div className="space-y-1">
                <h4 className="text-sm sm:text-base font-black uppercase tracking-wider text-[#271953] flex items-center gap-2">
                    <CalendarRange className="w-5 h-5 text-[#0096C7]" />Наставен план по години
                </h4>
                <p className="text-xs text-slate-600">Сите предмети од I до IV година – насока {trackName}.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {plan.map((year) => (
                    <section key={year.year} aria-label={year.year} className="rounded-2xl bg-white/80 border border-[#271953]/10 overflow-hidden">
                        <header className="px-4 py-2.5 bg-gradient-to-r from-[#271953] to-[#0096C7] text-white flex items-center justify-between">
                            <h5 className="text-sm font-black">{year.year}</h5>
                            <span className="text-[10px] font-bold text-[#E0F4FC]">{year.subjects.length} предмети</span>
                        </header>
                        <ol className="p-4 space-y-1.5">
                            {year.subjects.map((subject, i) => (
                                <li key={subject} className="flex gap-2.5 text-xs text-slate-700 font-medium leading-snug">
                                    <span className="w-5 shrink-0 text-right font-black text-[#0096C7]">{i + 1}.</span>
                                    <span>{subject}</span>
                                </li>
                            ))}
                        </ol>
                    </section>
                ))}
            </div>
        </div>
    );
}