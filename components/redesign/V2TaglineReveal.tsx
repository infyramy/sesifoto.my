import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy } from './redesignCopy';

export const V2TaglineReveal: React.FC = () => {
  const { language } = useLanguage();
  const lines = redesignCopy[language].tagline.lines;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealedCount, setRevealedCount] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const totalWords = lines.reduce((sum, line) => sum + line.split(' ').length, 0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener?.('change', sync);
    return () => media.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setRevealedCount(totalWords);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;
      const start = viewportHeight * 0.84;
      const end = viewportHeight * 0.34;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      const nextCount = Math.round(clamped * totalWords);
      setRevealedCount((prev) => (nextCount > prev ? nextCount : prev));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    // Defer initial DOM layout measurement to next animation frame to avoid synchronous forced reflow on mount
    rafId = window.requestAnimationFrame(updateProgress);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [totalWords, reducedMotion]);

  let runningIndex = 0;

  return (
    <section ref={sectionRef} className="bg-transparent py-16 md:py-32">
      <div className="mx-auto max-w-[680px] px-5 text-center sm:px-6">
        <p className="text-[28px] font-semibold leading-tight tracking-tight text-[#F4F4F5] sm:text-4xl md:text-5xl">
          {lines.map((line, lineIdx) => {
            const words = line.split(' ');
            return (
              <span key={lineIdx} className="block">
                {words.map((word, wordIdx) => {
                  const idx = runningIndex;
                  runningIndex += 1;
                  const active = reducedMotion || idx < revealedCount;
                  return (
                    <React.Fragment key={`${lineIdx}-${wordIdx}`}>
                      <span
                        className={`inline-block transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          active ? 'opacity-100' : 'opacity-20'
                        }`}
                      >
                        {word}
                      </span>
                      {wordIdx < words.length - 1 ? ' ' : ''}
                    </React.Fragment>
                  );
                })}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
};
