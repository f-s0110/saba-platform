'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { GALLERY_SLIDES } from '@/data/school';
import { cn } from '@/lib/utils';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80';

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState<Set<number>>(new Set());
  const count = GALLERY_SLIDES.length;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setCurrent((p) => (p + 1) % count), 4000);
    return () => clearInterval(timer);
  }, [paused, count]);

  return (
    <div className="glass-card rounded-[2rem] p-4 sm:p-5 relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex items-center justify-between pb-3.5 border-b border-[#271953]/10">
        <div className="flex items-center gap-2" aria-hidden>
          <span className="w-3 h-3 rounded-full bg-[#271953]" /><span className="w-3 h-3 rounded-full bg-[#0096C7]" /><span className="w-3 h-3 rounded-full bg-[#E0F4FC] border border-[#0096C7]/40" />
        </div>
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0096C7]">Животот во САБА • {current + 1}/{count}</span>
      </div>

      <div className="relative mt-3.5 rounded-2xl overflow-hidden h-80 sm:h-96 group">
        {GALLERY_SLIDES.map((slide, idx) => {
          const active = idx === current;
          // Only the first slide is eager; neighbours load lazily as the carousel advances.
          return (
            <div key={slide.image} aria-hidden={!active} className={cn('absolute inset-0 transition-all duration-1000 ease-out', active ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none')}>
              <Image
                src={failed.has(idx) ? FALLBACK_IMAGE : slide.image}
                alt={slide.badge}
                fill
                sizes="(min-width:1024px) 45vw, 100vw"
                priority={idx === 0}
                onError={() => setFailed((s) => new Set(s).add(idx))}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#271953]/90 via-[#271953]/25 to-transparent" />
              <div className="absolute bottom-11 left-5 right-5 text-white">
                <span className="px-2.5 py-1 rounded-lg bg-[#0096C7] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">{slide.badge}</span>
                <p className="text-base sm:text-lg font-bold mt-2 leading-snug">{slide.quote}</p>
                <p className="text-xs text-[#E0F4FC]/85 mt-1 font-medium">{slide.sub}</p>
              </div>
            </div>
          );
        })}

        {(['prev', 'next'] as const).map((dir) => (
          <button key={dir} type="button" onClick={() => setCurrent((p) => (dir === 'next' ? (p + 1) % count : (p - 1 + count) % count))}
            aria-label={dir === 'next' ? 'Следна слика' : 'Претходна слика'}
            className={cn('absolute top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/25 hover:bg-white/45 backdrop-blur-md border border-white/40 text-white flex items-center justify-center transition-all opacity-90 hover:scale-105', dir === 'next' ? 'right-3' : 'left-3')}>
            {dir === 'next' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        ))}

        <div className="absolute bottom-3.5 left-0 right-0 z-20 flex items-center justify-center gap-1.5">
          {GALLERY_SLIDES.map((_, i) => (
            <button key={i} type="button" onClick={() => setCurrent(i)} aria-label={`Слика ${i + 1}`}
              className={cn('h-1.5 rounded-full transition-all duration-300', i === current ? 'w-6 bg-[#0096C7]' : 'w-1.5 bg-white/60 hover:bg-white')} />
          ))}
        </div>
      </div>
    </div>
  );
}
