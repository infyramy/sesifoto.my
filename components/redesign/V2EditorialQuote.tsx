import React, { useMemo, useRef } from 'react';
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

export const V2EditorialQuote: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';
  const reducedMotion = Boolean(useReducedMotion());

  const mobileRef = useRef<HTMLDivElement | null>(null);
  const desktopRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: mobileScroll } = useScroll({
    target: mobileRef,
    offset: ['start 0.86', 'center 0.38'],
  });

  const { scrollYProgress: desktopScroll } = useScroll({
    target: desktopRef,
    offset: ['start 0.25', 'end 0.85'],
  });

  const mobileProgress = useSpring(mobileScroll, {
    stiffness: 210,
    damping: 30,
    mass: 0.35,
    restDelta: 0.001,
  });

  const desktopProgress = useSpring(desktopScroll, {
    stiffness: 200,
    damping: 30,
    mass: 0.4,
    restDelta: 0.001,
  });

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
      {/* Mobile / Small Tablet: direct natural scroll reveal without sticky height trap */}
      <div ref={mobileRef} className="py-16 sm:py-20 md:hidden">
        <div className="mx-auto max-w-2xl px-5 sm:px-6">
          <QuoteSentence
            words={words}
            totalChars={totalChars}
            fullQuote={fullQuote}
            reducedMotion={reducedMotion}
            progress={mobileProgress}
            className="text-2xl font-semibold leading-[1.28] tracking-[-0.03em] text-white antialiased sm:text-4xl sm:leading-[1.18]"
          />
        </div>
      </div>

      {/* Desktop: sticky full-viewport typographic scrub */}
      <div
        ref={desktopRef}
        className={reducedMotion ? 'hidden py-28 md:block' : 'relative hidden h-[190vh] md:block'}
      >
        <div
          className={
            reducedMotion
              ? 'mx-auto max-w-4xl px-6'
              : 'sticky top-0 flex h-[100svh] items-center pt-14'
          }
        >
          <div className="mx-auto w-full max-w-4xl px-6">
            <QuoteSentence
              words={words}
              totalChars={totalChars}
              fullQuote={fullQuote}
              reducedMotion={reducedMotion}
              progress={desktopProgress}
              className="text-5xl font-semibold leading-[1.1] tracking-[-0.04em] text-white antialiased lg:text-6xl lg:leading-[1.08]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
