import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';

const lerpChannel = (a: number, b: number, t: number) => Math.round(a + (b - a) * t);

const lerpRgb = (c1: [number, number, number], c2: [number, number, number], t: number) =>
  `rgb(${lerpChannel(c1[0], c2[0], t)}, ${lerpChannel(c1[1], c2[1], t)}, ${lerpChannel(c1[2], c2[2], t)})`;

// Matches V2Hero Line 2 gradient: #FFFFFF (0-38%) -> #FDBA74 (74%) -> #EA580C (100%)
const getHeroRampColor = (t: number): string => {
  const clamped = Math.min(1, Math.max(0, t));
  if (clamped <= 0.38) return '#FFFFFF';
  if (clamped <= 0.74) {
    return lerpRgb([255, 255, 255], [253, 186, 116], (clamped - 0.38) / 0.36);
  }
  return lerpRgb([253, 186, 116], [234, 88, 12], (clamped - 0.74) / 0.26);
};

type CharProps = {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
  color: string;
};

const ScrollChar: React.FC<CharProps> = ({ char, progress, range, color }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);

  return (
    <motion.span style={{ opacity, color }}>
      {char}
    </motion.span>
  );
};

type CharToken = {
  char: string;
  color: string;
  index: number;
};

type WordGroup = CharToken[];

type QuoteSentenceProps = {
  words: WordGroup[];
  totalChars: number;
  fullQuote: string;
  reducedMotion: boolean;
  progress: MotionValue<number>;
  className: string;
};

const QuoteSentence: React.FC<QuoteSentenceProps> = ({
  words,
  totalChars,
  fullQuote,
  reducedMotion,
  progress,
  className,
}) => {
  const revealWindow = 0.1;

  return (
    <blockquote className="text-center">
      <p className="sr-only">{fullQuote}</p>
      <p aria-hidden="true" className={className}>
        {words.map((wordGroup, wordIdx) => (
          <React.Fragment key={wordGroup[0]?.index ?? wordIdx}>
            <span className="whitespace-nowrap">
              {wordGroup.map((token) => {
                if (reducedMotion) {
                  return (
                    <span key={token.index} style={{ color: token.color }}>
                      {token.char}
                    </span>
                  );
                }

                const start = (token.index / totalChars) * (1 - revealWindow);
                const end = start + revealWindow;

                return (
                  <ScrollChar
                    key={token.index}
                    char={token.char}
                    progress={progress}
                    range={[start, end]}
                    color={token.color}
                  />
                );
              })}
            </span>
            {wordIdx < words.length - 1 ? ' ' : null}
          </React.Fragment>
        ))}
      </p>
    </blockquote>
  );
};

const ScrollWord: React.FC<{
  wordGroup: WordGroup;
  progress: MotionValue<number>;
  range: [number, number];
}> = ({ wordGroup, progress, range }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);

  return (
    <motion.span style={{ opacity }} className="whitespace-nowrap">
      {wordGroup.map((token) => (
        <span key={token.index} style={{ color: token.color }}>
          {token.char}
        </span>
      ))}
    </motion.span>
  );
};

const QuoteWords: React.FC<{
  words: WordGroup[];
  fullQuote: string;
  reducedMotion: boolean;
  progress: MotionValue<number>;
  className: string;
}> = ({ words, fullQuote, reducedMotion, progress, className }) => {
  const revealWindow = 0.16;
  const totalWords = Math.max(1, words.length);

  return (
    <blockquote className="text-center">
      <p className="sr-only">{fullQuote}</p>
      <p aria-hidden="true" className={className}>
        {words.map((wordGroup, wordIdx) => {
          const start = (wordIdx / totalWords) * (1 - revealWindow);
          const end = start + revealWindow;

          return (
            <React.Fragment key={wordGroup[0]?.index ?? wordIdx}>
              {reducedMotion ? (
                <span className="whitespace-nowrap">
                  {wordGroup.map((token) => (
                    <span key={token.index} style={{ color: token.color }}>
                      {token.char}
                    </span>
                  ))}
                </span>
              ) : (
                <ScrollWord
                  wordGroup={wordGroup}
                  progress={progress}
                  range={[start, end]}
                />
              )}
              {wordIdx < words.length - 1 ? ' ' : null}
            </React.Fragment>
          );
        })}
      </p>
    </blockquote>
  );
};

const MobileEditorialQuote: React.FC<{
  words: WordGroup[];
  fullQuote: string;
  reducedMotion: boolean;
}> = ({ words, fullQuote, reducedMotion }) => {
  const mobileRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: mobileRef,
    offset: ['start 0.86', 'center 0.38'],
  });
  const mobileProgress = useSpring(scrollYProgress, {
    stiffness: 210,
    damping: 30,
    mass: 0.35,
    restDelta: 0.001,
  });

  return (
    <div ref={mobileRef} className="py-16 sm:py-20">
      <div className="mx-auto max-w-2xl px-5 sm:px-6">
        <QuoteWords
          words={words}
          fullQuote={fullQuote}
          reducedMotion={reducedMotion}
          progress={mobileProgress}
          className="text-2xl font-semibold leading-[1.28] tracking-[-0.03em] text-white antialiased sm:text-4xl sm:leading-[1.18]"
        />
      </div>
    </div>
  );
};

const DesktopEditorialQuote: React.FC<{
  words: WordGroup[];
  totalChars: number;
  fullQuote: string;
  reducedMotion: boolean;
}> = ({ words, totalChars, fullQuote, reducedMotion }) => {
  const desktopRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: desktopRef,
    offset: ['start 0.85', 'center 0.45'],
  });
  const desktopProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.4,
    restDelta: 0.001,
  });

  return (
    <div ref={desktopRef} className="py-24 lg:py-32">
      <div className="mx-auto w-full max-w-4xl px-6">
        <QuoteSentence
          words={words}
          totalChars={totalChars}
          fullQuote={fullQuote}
          reducedMotion={reducedMotion}
          progress={desktopProgress}
          className="text-4xl font-semibold leading-[1.14] tracking-[-0.035em] text-white antialiased lg:text-5xl lg:leading-[1.12]"
        />
      </div>
    </div>
  );
};

export const V2EditorialQuote: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';
  const reducedMotion = Boolean(useReducedMotion());
  const [isDesktopMd, setIsDesktopMd] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktopMd(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const segments = useMemo(() => {
    if (bm) {
      return [
        { text: 'Kerja di studio patut ', accent: false },
        { text: 'fokus pada shoot dan pelanggan', accent: true },
        {
          text: ', bukan semak resit serta balas WhatsApp sehingga tengah malam.',
          accent: false,
        },
      ];
    }

    return [
      { text: 'Studio work should ', accent: false },
      { text: 'focus on the shoot and your clients', accent: true },
      {
        text: ', not checking receipts and replying on WhatsApp past midnight.',
        accent: false,
      },
    ];
  }, [bm]);

  const { words, totalChars, fullQuote } = useMemo(() => {
    const groups: WordGroup[] = [];
    let currentWord: WordGroup = [];
    let cursor = 0;

    segments.forEach((segment) => {
      const segLength = Math.max(1, segment.text.length - 1);
      let segIndex = 0;

      for (const ch of segment.text) {
        const color = segment.accent ? getHeroRampColor(segIndex / segLength) : '#FFFFFF';
        if (ch === ' ') {
          if (currentWord.length > 0) {
            groups.push(currentWord);
            currentWord = [];
          }
        } else {
          currentWord.push({
            char: ch,
            color,
            index: cursor,
          });
        }
        cursor += 1;
        segIndex += 1;
      }
    });

    if (currentWord.length > 0) {
      groups.push(currentWord);
    }

    return {
      words: groups,
      totalChars: Math.max(1, cursor),
      fullQuote: segments.map((s) => s.text).join(''),
    };
  }, [segments]);

  return (
    <section
      aria-label={bm ? 'Prinsip studio sesifoto' : 'Studio principle'}
      className="bg-transparent"
    >
      {isDesktopMd ? (
        <DesktopEditorialQuote
          words={words}
          totalChars={totalChars}
          fullQuote={fullQuote}
          reducedMotion={reducedMotion}
        />
      ) : (
        <MobileEditorialQuote
          words={words}
          fullQuote={fullQuote}
          reducedMotion={reducedMotion}
        />
      )}
    </section>
  );
};
