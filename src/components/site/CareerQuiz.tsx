'use client';

import { ArrowRight, Compass, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { QUIZ_QUESTIONS } from '@/data/quiz';
import { TRACKS_DATA } from '@/data/tracks';
import { TRACK_ICONS } from '@/lib/icons';
import type { Track } from '@/types';
import { Button } from '@/components/ui/Button';
import { useSite } from './SiteProvider';

/** Picks the track with most votes among tracks that actually exist (ties -> first listed). */
function pickTrack(answers: Record<number, string>): Track {
  const tally = new Map(TRACKS_DATA.map((t) => [t.id, 0]));
  Object.values(answers).forEach((id) => tally.has(id) && tally.set(id, (tally.get(id) ?? 0) + 1));
  let best = TRACKS_DATA[0]!;
  let highest = -1;
  for (const track of TRACKS_DATA) {
    const score = tally.get(track.id) ?? 0;
    if (score > highest) { highest = score; best = track; }
  }
  return best;
}

export default function CareerQuiz() {
  const { openEnroll } = useSite();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<Track | null>(null);

  const total = QUIZ_QUESTIONS.length;
  const progress = Math.round((Math.min(step + 1, total) / total) * 100);

  const choose = (trackId: string) => {
    const updated = { ...answers, [step]: trackId };
    setAnswers(updated);
    if (step < total - 1) {
      setStep(step + 1);
    } else {
      setResult(pickTrack(updated));
      setStep(total);
    }
  };
  const restart = () => { setStep(0); setAnswers({}); setResult(null); };

  const question = QUIZ_QUESTIONS[step];
  const ResultIcon = result ? TRACK_ICONS[result.icon] : null;

  return (
    <section id="quiz-section" className="py-16 sm:py-20 relative scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-[2rem] p-6 sm:p-10 relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full blur-3xl" style={{ background: 'rgba(0, 150, 199, 0.2)' }} />
          <div className="relative z-10 space-y-8">
            <div className="text-center space-y-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#271953] text-white text-[11px] font-extrabold uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5 text-[#0096C7]" /> Интерактивен водич ({total} прашања)
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#271953]">„Која насока е за мене?“</h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
                Одговори искрено на {total} кратки прашања за твоите интереси и откриј која насока во САБА најдобро одговара на твојот карактер.
              </p>
            </div>

            {question ? (
              <div className="space-y-6 animate-fade-up" key={step}>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-extrabold text-[#271953]">
                    <span>Прашање {step + 1} од {total}</span><span className="text-[#0096C7]">{progress}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#271953]/10 overflow-hidden" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                    <div className="h-full rounded-full bg-gradient-to-r from-[#271953] to-[#0096C7] transition-all duration-500" style={{ width: `${progress}%` }} />
                  </div>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#271953] leading-snug">{question.question}</h3>
                <div className="grid grid-cols-1 gap-3">
                  {question.options.map((opt, idx) => (
                    <button key={idx} onClick={() => choose(opt.track)} className="w-full text-left p-4 rounded-2xl bg-white/85 hover:bg-white border border-[#271953]/12 hover:border-[#0096C7] shadow-sm hover:shadow-md transition-all flex items-center gap-4 group">
                      <span className="w-8 h-8 rounded-xl bg-[#E0F4FC] group-hover:bg-gradient-to-br group-hover:from-[#271953] group-hover:to-[#0096C7] text-[#271953] group-hover:text-white font-black text-xs flex items-center justify-center shrink-0 transition-colors">{String.fromCharCode(65 + idx)}</span>
                      <span className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-[#271953]">{opt.text}</span>
                    </button>
                  ))}
                </div>
                {step > 0 && <div className="pt-1"><button onClick={() => setStep(step - 1)} className="text-xs font-bold text-slate-500 hover:text-[#271953] transition-colors">← Претходно прашање</button></div>}
              </div>
            ) : (
              result && ResultIcon && (
                <div className="text-center space-y-6 py-4 animate-fade-up">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#271953] to-[#0096C7] text-white mx-auto flex items-center justify-center shadow-lg"><ResultIcon className="w-8 h-8" /></div>
                  <div className="space-y-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#0096C7]">Твојата препорачана насока во САБА е:</span>
                    <h3 className="text-2xl sm:text-3xl font-black text-[#271953]">{result.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed pt-1">
                      {result.summary} Преку оваа програма ќе работиш на реални проекти, ќе имаш менторска поддршка во мала група и можност за меѓународна пракса.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <Button size="lg" className="w-full sm:w-auto !text-xs sm:!text-sm" onClick={() => openEnroll(result.id)}>
                      <span>Побарај повеќе информации и пријави се</span><ArrowRight className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="lg" className="w-full sm:w-auto !text-xs !font-bold" onClick={restart}>
                      <RotateCcw className="w-4 h-4 text-[#0096C7]" /><span>Реши го квизот повторно</span>
                    </Button>
                  </div>
                  <p className="text-[11px] text-slate-500 max-w-md mx-auto bg-white/60 px-4 py-2 rounded-xl border border-[#271953]/10">
                    * Напомена: Резултатот од квизот е информативна препорака базирана на твоите интереси, а не формален тест на способности.
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
