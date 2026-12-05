import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy } from './redesignCopy';
import { ArrowRightIcon } from './Icons';
import { V2DashboardPreview } from './V2DashboardPreview';

const STUDIO_LOGOS = [
  {
    name: 'Stitch & Shutter',
    src: '/img/stitch shutter.svg',
    link: 'https://stitchshutter.sesifoto.my',
    invert: true,
    sizeClass: 'max-h-9 sm:max-h-10 max-w-[140px]',
  },
  {
    name: 'Sedetik Studio',
    src: '/img/sedetik.png',
    link: 'https://www.instagram.com/sedetik.studio/',
    invert: false,
    sizeClass: 'max-h-10 sm:max-h-11 max-w-[145px]',
  },
  {
    name: 'Rangka Studio',
    src: '/img/rangka.png',
    link: 'https://www.instagram.com/rangkastudio',
    invert: true,
    sizeClass: 'max-h-8 sm:max-h-9 max-w-[130px]',
  },
  {
    name: 'Visual Diaries',
    src: '/img/vd.svg',
    link: 'https://www.instagram.com/the_visualdiaries/',
    invert: true,
    sizeClass: 'max-h-9 sm:max-h-10 max-w-[136px]',
  },
  {
    name: 'Golden Ring',
    src: '/img/gr.png',
    link: 'https://www.instagram.com/goldenring.studios/',
    invert: true,
    sizeClass: 'max-h-9 sm:max-h-10 max-w-[130px]',
  },
  {
    name: 'Studio Deru',
    src: '/img/studio deru.svg',
    link: 'https://studioderu.sesifoto.my',
    invert: true,
    sizeClass: 'max-h-8 sm:max-h-9 max-w-[132px]',
  },
  {
    name: 'Picxel Studio',
    src: '/img/picxel.svg',
    link: 'https://picxelstudio.sesifoto.my',
    invert: true,
    sizeClass: 'max-h-9 sm:max-h-10 max-w-[132px]',
  },
];

export const V2Hero: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].hero;
  const reduceMotion = useReducedMotion();
  const headlineLines = copy.headline.split('\n');

  const itemAnim = (delay: number) =>
    reduceMotion
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.25, delay },
        }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  const scrollToStudios = () => {
    const el = document.getElementById('v2-studios');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="v2-top"
      className="sf-redesign-bg relative overflow-x-clip pt-12 pb-14 sm:pt-20 sm:pb-20 md:pt-28 md:pb-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Centered Editorial Hero Copy */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.h1
            {...itemAnim(0)}
            className="text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-6xl md:text-[68px] md:leading-[1.04]"
          >
            {headlineLines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </motion.h1>

          <motion.p
            {...itemAnim(0.08)}
            className="mt-4 max-w-[330px] text-[15px] leading-[1.6] text-[#A1A1AA] sm:mt-6 sm:max-w-[540px] sm:text-base"
          >
            {copy.subtitle}
          </motion.p>

          <motion.div
            {...itemAnim(0.14)}
            className="mt-7 flex w-full max-w-[290px] flex-col items-stretch justify-center gap-2.5 sm:mt-8 sm:max-w-none sm:w-auto sm:flex-row sm:items-center sm:gap-3"
          >
            <a
              href="https://office.sesifoto.my/register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#C2410C] active:scale-[0.98] sm:py-2.5"
            >
              <span>{copy.primaryCta}</span>
              <ArrowRightIcon size={15} />
            </a>

            <a
              href="https://studio-demo.sesifoto.my"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/[0.1] bg-[#141417] px-6 py-3 text-sm font-medium text-[#E4E4E7] transition-[background-color,border-color,color,transform] duration-200 hover:border-white/[0.18] hover:bg-[#1C1C21] hover:text-white active:scale-[0.98] sm:py-2.5"
            >
              {copy.secondaryCta}
            </a>
          </motion.div>
        </div>

        {/* Horizon Light Arc + Floating Volume Callout + Untouched Desktop Dashboard */}
        <div className="relative mt-14 sm:mt-16 md:mt-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-14 left-1/2 h-[200px] w-full max-w-[1440px] -translate-x-1/2 overflow-hidden sm:-top-32 sm:h-[420px]"
            style={{
              maskImage:
                'radial-gradient(ellipse 68% 82% at 50% 42%, black 22%, transparent 78%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 68% 82% at 50% 42%, black 22%, transparent 78%)',
            }}
          >
            {/* Outer warm amber atmospheric halo */}
            <div
              className="absolute left-1/2 top-2 h-40 w-[440px] -translate-x-1/2 rounded-full blur-2xl sm:top-4 sm:h-64 sm:w-[1040px]"
              style={{
                background:
                  'radial-gradient(ellipse 56% 52% at 50% 60%, rgba(251, 146, 60, 0.34), rgba(234, 88, 12, 0.22) 45%, rgba(168, 85, 247, 0.06) 72%, transparent 100%)',
              }}
            />

            {/* Soft luminous solar corona ring (smaller diameter on mobile for clear curvature) */}
            <div
              className="absolute left-1/2 top-[72px] h-[680px] w-[680px] -translate-x-1/2 rounded-full sm:top-[126px] sm:h-[2100px] sm:w-[2100px]"
              style={{
                boxShadow:
                  '0 -10px 48px rgba(234, 88, 12, 0.52), 0 -3px 16px rgba(251, 146, 60, 0.65), 0 -1px 4px rgba(255, 237, 213, 0.75)',
              }}
            />

            {/* True spherical dark horizon surface catching the top rim */}
            <div
              className="absolute left-1/2 top-[73px] h-[680px] w-[680px] -translate-x-1/2 rounded-full border-t border-[#FED7AA]/50 sm:top-[127px] sm:h-[2100px] sm:w-[2100px]"
              style={{
                background:
                  'linear-gradient(180deg, #170E09 0%, #0D0B0D 8%, #09090B 20%, #09090B 100%)',
                boxShadow:
                  'inset 0 2px 26px rgba(251, 146, 60, 0.28), inset 0 18px 44px rgba(99, 102, 241, 0.06)',
              }}
            />
          </div>

          <motion.div {...itemAnim(0.2)} className="relative z-10 flex justify-center">
            <button
              type="button"
              onClick={scrollToStudios}
              className="group inline-flex max-w-full items-center gap-2 rounded-full border border-white/[0.12] bg-[#0B0B0E]/90 px-3 py-1.5 text-[11px] text-[#D4D4D8] shadow-[0_14px_38px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-[border-color,background-color,color] duration-200 hover:border-[#EA580C]/40 hover:bg-[#101014] hover:text-white sm:gap-2.5 sm:px-4 sm:py-2 sm:text-[13px]"
            >
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EA580C]/20 px-2 py-0.5 font-mono-v2 text-[10px] font-semibold tracking-wide text-[#FDBA74]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FB923C]" aria-hidden="true" />
                {copy.badge}
              </span>
              <span className="truncate text-[#D4D4D8] transition-colors group-hover:text-white sm:hidden">
                {copy.compactMetricsLine}
              </span>
              <span className="hidden text-[#D4D4D8] transition-colors group-hover:text-white sm:inline">
                {copy.metricsLine}
              </span>
              <ArrowRightIcon
                size={13}
                className="shrink-0 text-[#71717A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#FDBA74]"
              />
            </button>
          </motion.div>

          {/* Crisp Interactive High-DPI Dashboard UI (hidden on mobile to keep hero clean) */}
          <motion.div {...itemAnim(0.26)} data-nosnippet className="relative z-10 mt-10 hidden md:block">
            <V2DashboardPreview />
          </motion.div>
        </div>

        {/* Continuous Moving Studio Logos Marquee */}
        <motion.div
          {...itemAnim(0.32)}
          className="relative z-10 mt-12 flex flex-col items-center gap-5 text-center sm:gap-6 md:mt-14"
        >
          <p className="text-xs font-medium text-[#71717A]">{copy.studiosLabel}</p>

          <div
            data-nosnippet
            className="w-full touch-pan-y overflow-hidden"
            style={{
              maskImage:
                'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            }}
          >
            <div className="v2-logo-marquee flex w-max items-center gap-10 py-1 sm:gap-14">
              {[...STUDIO_LOGOS, ...STUDIO_LOGOS].map((studio, idx) => {
                const isDuplicate = idx >= STUDIO_LOGOS.length;
                return (
                  <a
                    key={`${studio.name}-${idx}`}
                    href={studio.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={studio.name}
                    aria-hidden={isDuplicate}
                    tabIndex={isDuplicate ? -1 : undefined}
                    className="flex h-12 shrink-0 items-center justify-center rounded-lg px-2 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <img
                      src={studio.src}
                      alt={isDuplicate ? '' : studio.name}
                      loading="lazy"
                      decoding="async"
                      className={`${studio.sizeClass} w-auto object-contain opacity-70 transition-opacity duration-300 hover:opacity-100 ${
                        studio.invert ? 'brightness-0 invert' : 'contrast-110'
                      }`}
                    />
                  </a>
                );
              })}
            </div>
          </div>

          <Link
            to="/directory"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF8A5C] transition-colors hover:text-[#EA580C]"
          >
            <span>{copy.directoryCta}</span>
            <ArrowRightIcon size={13} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
