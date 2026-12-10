import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import VariableProximity from './VariableProximity';

const PLASTER_WALL_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="280" viewBox="0 0 280 280"><filter id="w" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="5" seed="7" stitchTiles="stitch" result="n"/><feColorMatrix type="saturate" values="0" in="n" result="g"/><feComponentTransfer in="g"><feFuncR type="linear" slope="2.4" intercept="-0.65"/><feFuncG type="linear" slope="2.4" intercept="-0.65"/><feFuncB type="linear" slope="2.4" intercept="-0.65"/></feComponentTransfer></filter><rect width="280" height="280" filter="url(#w)"/></svg>`
);

const MINERAL_GRIT_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><filter id="m" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" seed="11" stitchTiles="stitch" result="n"/><feColorMatrix type="saturate" values="0" in="n"/></filter><rect width="180" height="180" filter="url(#m)"/></svg>`
);

export const V2EditorialQuote: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';
  const reducedMotion = Boolean(useReducedMotion());
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.28', 'end 0.9'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.35,
    restDelta: 0.001,
  });

  const markOpacity = useTransform(smoothProgress, [0, 0.14], [0.2, 1]);
  const wordsProgress = useTransform(smoothProgress, [0.05, 0.84], [0, 1]);
  const captionOpacity = useTransform(smoothProgress, [0.76, 0.94], [0, 1]);

  const quoteLabel = bm
    ? 'Kerja di studio patut fokus pada sesi bersama pelanggan, bukan semak resit bank serta membalas mesej sehingga tengah malam.'
    : 'Studio work belongs on set with your clients, not checking bank receipts and answering chats past midnight.';

  const cardInner = (
    <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
      <div
        ref={cardRef}
        className="relative isolate cursor-default select-none overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0E0E11] px-6 py-16 text-center sm:px-12 sm:py-24 lg:px-16 lg:py-28"
      >
        {/* Warm primary gradient painted strictly inside padding-box so it never bleeds into outer borders */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(140deg, #9A3412 0%, #C2410C 22%, #5A1E0B 52%, #1C110E 78%, #0E0E11 100%)',
          }}
        />

        {/* Seamless tiled rough plaster wall texture (avoids feDiffuseLighting edge lines) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.28] mix-blend-soft-light"
          style={{
            backgroundImage: `url("data:image/svg+xml,${PLASTER_WALL_SVG}")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '280px 280px',
          }}
        />

        {/* Secondary fine mineral grit */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.09] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,${MINERAL_GRIT_SVG}")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '180px 180px',
          }}
        />

        {/* Calm vignette + subtle edge attenuation so text stays crisp and borders stay clean */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 48%, rgba(12, 10, 11, 0.22) 0%, rgba(10, 10, 12, 0.68) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-2 sm:px-4">
          <motion.span
            aria-hidden="true"
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontVariationSettings: "'wght' 450, 'opsz' 144, 'SOFT' 100, 'WONK' 1",
              opacity: reducedMotion ? 1 : markOpacity,
            }}
            className="mb-4 block select-none text-5xl font-normal italic leading-none text-[#FDBA74] sm:text-6xl"
          >
            “
          </motion.span>

          <figure>
            <blockquote className="text-[1.65rem] leading-[1.28] tracking-[-0.015em] antialiased sm:text-4xl lg:text-[2.85rem]">
              <VariableProximity
                label={quoteLabel}
                fromFontVariationSettings="'wght' 340, 'opsz' 36, 'SOFT' 35, 'WONK' 1"
                toFontVariationSettings="'wght' 760, 'opsz' 120, 'SOFT' 100, 'WONK' 1"
                fromColor="#F4F4F5"
                toColor="#FDBA74"
                containerRef={cardRef}
                radius={reducedMotion ? 0 : 120}
                falloff="gaussian"
                smoothing={0.18}
                scale={reducedMotion ? 1 : 1.03}
                lift={reducedMotion ? 0 : 0.03}
                idleWave={false}
                revealProgress={reducedMotion ? undefined : wordsProgress}
                revealBaseOpacity={0.16}
              />
            </blockquote>

            <motion.figcaption
              style={{ opacity: reducedMotion ? 1 : captionOpacity }}
              className="mt-8 flex items-center justify-center gap-3 sm:mt-10"
            >
              <span aria-hidden="true" className="h-px w-5 bg-white/30" />
              <span className="font-mono-v2 text-xs uppercase tracking-widest text-[#D4D4D8]">
                {bm ? 'sesifoto · fokus di studio' : 'sesifoto · built for studio days'}
              </span>
              <span aria-hidden="true" className="h-px w-5 bg-white/30" />
            </motion.figcaption>
          </figure>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="v2-quote"
      aria-label={bm ? 'Prinsip studio sesifoto' : 'Studio principle'}
      className="bg-transparent"
    >
      <div
        ref={trackRef}
        className={reducedMotion ? 'py-16 md:py-24' : 'relative h-[175vh] sm:h-[190vh]'}
      >
        {reducedMotion ? (
          cardInner
        ) : (
          <div className="sticky top-0 flex min-h-screen items-center pt-14 pb-8">
            {cardInner}
          </div>
        )}
      </div>
    </section>
  );
};
