import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const TaglineReveal: React.FC = () => {
  const { language, isChanging } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [revealedCount, setRevealedCount] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const lines = language === 'bm'
    ? [
        'Setiap slot terurus.',
        'Setiap bayaran terus masuk.',
        'Anda fokus hasilkan gambar terbaik.',
      ]
    : [
        'Every slot stays organized.',
        'Every payment settles automatically.',
        'You focus on the shoot.',
      ];

  const allWords = lines.flatMap((line, lineIndex) =>
    line.split(' ').map((word, wordIndex, arr) => ({
      word,
      isLastInLine: wordIndex === arr.length - 1,
      lineIndex,
    }))
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealedCount(allWords.length);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;
      const start = viewportHeight * 0.85;
      const end = viewportHeight * 0.35;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      const nextCount = Math.round(clamped * allWords.length);
      setRevealedCount((prev) => (nextCount > prev ? nextCount : prev));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [allWords.length, prefersReducedMotion]);

  return (
    <section ref={sectionRef} className="py-16 md:py-24">
      <div
        className={`mx-auto max-w-[680px] px-6 text-center transition-opacity duration-300 ${
          isChanging ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <p className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
          {lines.map((line, lineIdx) => {
            const offset = lines
              .slice(0, lineIdx)
              .reduce((sum, prev) => sum + prev.split(' ').length, 0);
            const words = line.split(' ');
            return (
              <span key={lineIdx} className="block">
                {words.map((word, wordIdx) => {
                  const globalIdx = offset + wordIdx;
                  const active = prefersReducedMotion || globalIdx < revealedCount;
                  return (
                    <React.Fragment key={`${lineIdx}-${wordIdx}`}>
                      <span
                        className={`inline-block transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          active
                            ? 'text-slate-900 opacity-100 dark:text-white'
                            : 'text-slate-900 opacity-25 dark:text-white'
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

export default TaglineReveal;
