'use client';

import { ArrowRight, BookOpen, Briefcase, Check, CheckCircle2, ChevronDown, GraduationCap, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { CURRICULUM } from '@/data/curriculum';
import { TRACKS_DATA } from '@/data/tracks';
import { TRACK_ICONS } from '@/lib/icons';
import { cn } from '@/lib/utils';
import { SectionHeader } from '@/components/ui/SectionHeader';
import CurriculumGrid from './CurriculumGrid';
import { useSite } from './SiteProvider';
import TrackPhotoGrid from './TrackPhotoGrid';

export default function TracksSection() {
    const { openEnroll } = useSite();
    const [selectedId, setSelectedId] = useState('informatics');
    const [openFaqIdx, setOpenFaqIdx] = useState(0);

    const activeTrack = TRACKS_DATA.find((t) => t.id === selectedId) ?? TRACKS_DATA[0]!;
    const ActiveIcon = TRACK_ICONS[activeTrack.icon];

    const switchTrack = (id: string) => { setSelectedId(id); setOpenFaqIdx(0); };

    return (
        <section id="tracks-section" className="py-16 sm:py-20 relative scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <SectionHeader pill eyebrow="Образовни профили" title="Избери насока што одговара на твоите таленти"
                               description="Истражи ги предметите, практичните вештини и реалните ученички проекти за секоја насока во САБА." />

                <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3" role="tablist">
                    {TRACKS_DATA.map((track) => {
                        const Icon = TRACK_ICONS[track.icon];
                        const selected = track.id === selectedId;
                        return (
                            <button key={track.id} role="tab" aria-selected={selected} onClick={() => switchTrack(track.id)}
                                    className={cn('px-4 sm:px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all duration-300 flex items-center gap-2.5',
                                        selected ? 'bg-gradient-to-r from-[#271953] to-[#0096C7] text-white shadow-lg shadow-[#0096C7]/25 scale-[1.02]' : 'glass-card text-[#271953] hover:bg-white')}>
                                <Icon className={cn('w-4 h-4', selected ? 'text-[#E0F4FC]' : 'text-[#0096C7]')} /><span>{track.shortName}</span>
                            </button>
                        );
                    })}
                </div>

                <div key={activeTrack.id} className="glass-card rounded-[2rem] p-6 sm:p-10 animate-fade-up">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                        <div className="lg:col-span-7 space-y-6">
                            <div className="flex flex-wrap items-center gap-3">
                                <span className="px-3 py-1 rounded-full bg-[#0096C7]/15 text-[#0096C7] text-[11px] font-black uppercase tracking-wider">{activeTrack.tag}</span>
                                <span className="text-xs font-bold text-slate-500">4-годишно стручно образование</span>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-[#271953] text-white flex items-center justify-center shrink-0"><ActiveIcon className="w-6 h-6 text-[#0096C7]" /></div>
                                <div>
                                    <h3 className="text-2xl sm:text-3xl font-black text-[#271953]">{activeTrack.title}</h3>
                                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{activeTrack.summary}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                                <ListPanel icon={BookOpen} title="Клучни предмети" items={activeTrack.subjects} bullet={<CheckCircle2 className="w-3.5 h-3.5 text-[#0096C7] shrink-0 mt-0.5" />} />
                                <ListPanel icon={Briefcase} title="Практични вештини" items={activeTrack.skills} bullet={<Check className="w-3.5 h-3.5 text-[#271953] shrink-0 mt-0.5" />} />
                            </div>

                            <div className="p-4 rounded-2xl bg-[#E0F4FC]/60 border border-[#0096C7]/25 flex items-start gap-3">
                                <GraduationCap className="w-5 h-5 text-[#271953] shrink-0 mt-0.5" />
                                <div className="text-xs text-[#271953]"><span className="font-extrabold">Можност за понатамошно образование: </span><span className="text-slate-700">{activeTrack.futureEducation}</span></div>
                            </div>

                            <div className="pt-2">
                                <button onClick={() => openEnroll(activeTrack.id)} className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-[#271953] to-[#0096C7] hover:opacity-95 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-[#0096C7]/25 transition-all hover:scale-[1.02] flex items-center justify-center gap-2.5">
                                    <span>Сакам да дознаам повеќе за {activeTrack.shortName}</span><ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div className="lg:col-span-5 space-y-5">
                            <TrackPhotoGrid />

                            <div className="p-5 rounded-2xl bg-white/80 border border-[#271953]/10 space-y-2.5">
                                <h4 className="text-xs font-black uppercase tracking-wider text-[#271953] flex items-center gap-2"><HelpCircle className="w-4 h-4 text-[#0096C7]" />Често поставувани прашања</h4>
                                {activeTrack.faqs.map((faq, idx) => (
                                    <div key={faq.q} className="border-b last:border-b-0 border-[#271953]/10 pb-2 last:pb-0">
                                        <button onClick={() => setOpenFaqIdx(openFaqIdx === idx ? -1 : idx)} aria-expanded={openFaqIdx === idx} className="w-full py-1.5 flex items-center justify-between text-left text-xs font-bold text-[#271953]">
                                            <span>{faq.q}</span><ChevronDown className={cn('w-4 h-4 text-[#0096C7] transition-transform shrink-0', openFaqIdx === idx && 'rotate-180')} />
                                        </button>
                                        {openFaqIdx === idx && <p className="text-[11px] text-slate-600 pt-1 leading-relaxed">{faq.a}</p>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <CurriculumGrid plan={CURRICULUM[activeTrack.id] ?? []} trackName={activeTrack.shortName} />
                </div>
            </div>
        </section>
    );
}

function ListPanel({ icon: Icon, title, items, bullet }: { icon: typeof BookOpen; title: string; items: string[]; bullet: React.ReactNode }) {
    return (
        <div className="p-4 rounded-2xl bg-white/75 border border-[#271953]/10 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#271953] flex items-center gap-2"><Icon className="w-4 h-4 text-[#0096C7]" />{title}</h4>
            <ul className="space-y-2">
                {items.map((item) => <li key={item} className="text-xs text-slate-700 font-medium flex items-start gap-2">{bullet}<span>{item}</span></li>)}
            </ul>
        </div>
    );
}