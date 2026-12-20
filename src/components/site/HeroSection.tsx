import { ArrowUpRight, BookOpen, Calendar, Compass, Star } from 'lucide-react';
import Link from 'next/link';
import { AmbientOrbs } from '@/components/ui/AmbientOrbs';
import { GOOGLE_REVIEWS_URL } from '@/lib/constants';
import HeroCarousel from './HeroCarousel';
import { EnrollButton, QuizButton } from './SiteActions';

export default function HeroSection() {
    return (
        <section className="relative pt-8 pb-16 sm:pt-12 sm:pb-24 overflow-hidden">
            <AmbientOrbs />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                    <div className="lg:col-span-6 space-y-6 animate-fade-up">
                        <div className="inline-flex flex-wrap items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-extrabold text-[#271953]">
                            <span className="w-2 h-2 rounded-full bg-[#0096C7] animate-ping" />
                            <span>Уписи 2026/27 се во тек</span>
                            <span className="text-[#0096C7]">• Скопје | Штип | Битола</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#271953] tracking-tight leading-[1.08]">
                            Твојата иднина почнува со{' '}
                            <span className="bg-gradient-to-r from-[#271953] via-[#0096C7] to-[#271953] bg-clip-text text-transparent">вистинскиот избор.</span>
                        </h1>

                        <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-medium">
                            Во <strong>Приватното средно училиште САБА</strong> знаењето не е само теорија, тоа е моментот <em>„Аха, сега знам!“</em>. Учи во мали групи, работи на реални дигитални и бизнис проекти и стекни меѓународна пракса во Европа.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
                            <QuizButton className="px-7 py-4 rounded-2xl bg-gradient-to-r from-[#271953] to-[#0096C7] hover:opacity-95 text-white font-extrabold text-sm shadow-xl shadow-[#0096C7]/25 transition-all hover:scale-[1.02] flex items-center justify-center gap-2.5">
                                <Compass className="w-5 h-5 text-[#E0F4FC]" /><span>Откриј ја својата насока</span>
                            </QuizButton>
                            <EnrollButton className="px-7 py-4 rounded-2xl glass-card glass-card-hover text-[#271953] font-extrabold text-sm flex items-center justify-center gap-2.5">
                                <Calendar className="w-5 h-5 text-[#0096C7]" /><span>Информирај се за упис</span>
                            </EnrollButton>
                            <Link href="/about" className="px-6 py-4 rounded-2xl glass-card glass-card-hover text-[#271953] font-extrabold text-sm flex items-center justify-center gap-2">
                                <BookOpen className="w-4 h-4 text-[#0096C7]" /><span>За нас</span>
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-6 relative">
                        <HeroCarousel />
                        <a
                            href={GOOGLE_REVIEWS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Прочитај ги рецензиите за САБА на Google (се отвора во нов прозорец)"
                            className="group hidden sm:flex items-center gap-3 glass-card rounded-2xl px-4 py-3 absolute -bottom-5 -left-6 animate-float-delayed hover:[animation-play-state:paused] z-30 transition-shadow hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0096C7]"
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#271953] to-[#0096C7] text-white flex items-center justify-center font-black text-sm">4.9</div>
                            <div>
                                <div className="flex items-center gap-0.5 text-amber-400" aria-hidden>
                                    {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                                </div>
                                <div className="text-xs font-black text-[#271953]">Задоволни родители</div>
                                <div className="text-[10px] font-semibold text-[#0096C7] group-hover:underline flex items-center gap-1">
                                    Прочитај ги рецензиите на Google <ArrowUpRight className="w-3 h-3" />
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}