import React, { useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import {
  BellIcon,
  CalendarIcon,
  CheckIcon,
  QrCodeIcon,
  StoreIcon,
  UsersIcon,
} from './Icons';

const isConstrainedConnection = () => {
  if (typeof navigator === 'undefined') return false;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (!connection) return false;
  if (connection.saveData) return true;
  return connection.effectiveType === '2g' || connection.effectiveType === 'slow-2g';
};

const VIDEO_VERSION = '20260307d';

export const V2StickyShowcase: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].flow;
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const flowSectionRef = useRef<HTMLElement | null>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);
  const [constrained] = useState(() => isConstrainedConnection());
  const reducedMotion = useReducedMotion();

  const canPlayVideo = shouldLoadVideo && (!constrained || manualPlay);

  const activeStep = copy.steps[activeIndex] ?? copy.steps[0];
  const tabIcon = (id: string) => {
    if (id === 'booking') return <StoreIcon size={15} />;
    if (id === 'qr') return <QrCodeIcon size={15} />;
    if (id === 'hours') return <CalendarIcon size={15} />;
    if (id === 'notifications') return <BellIcon size={15} />;
    return <UsersIcon size={15} />;
  };

  useEffect(() => {
    const el = flowSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoadVideo(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { rootMargin: '250px 0px', threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (canPlayVideo) videoRef.current?.play().catch(() => {});
  }, [activeIndex, canPlayVideo]);

  const handleSelect = (nextIdx: number) => {
    const tabEl = tabRefs.current[nextIdx];
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    tabEl?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
    setActiveIndex(nextIdx);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, currentIdx: number) => {
    const total = copy.steps.length;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % total;
    else if (e.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + total) % total;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = total - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      handleSelect(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section ref={flowSectionRef} id="v2-flow" className="bg-transparent py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-3 text-sm text-[#A1A1AA] sm:mt-4 sm:text-base">{copy.subtitle}</p>
          </div>

          <div className="mt-7 flex justify-center sm:mt-8">
            <LayoutGroup id="v2-flow-tabs">
              <div
                role="tablist"
                aria-label={copy.heading}
                className="no-scrollbar inline-flex max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto py-0.5 sm:gap-1 sm:overflow-visible sm:rounded-full sm:border sm:border-white/[0.09] sm:bg-[#111114] sm:p-1"
              >
                {copy.steps.map((step, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={step.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={`v2-flow-tab-${step.id}`}
                      type="button"
                      role="tab"
                      tabIndex={selected ? 0 : -1}
                      aria-selected={selected}
                      aria-controls={`v2-flow-panel-${step.id}`}
                      onClick={() => handleSelect(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`relative isolate inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-3.5 text-xs font-medium leading-none transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] sm:h-9 sm:border-transparent sm:px-4 sm:text-sm ${
                        selected
                          ? 'border-transparent text-white'
                          : 'border-white/[0.08] bg-[#111114] text-[#A1A1AA] hover:text-white sm:bg-transparent'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId={reducedMotion ? undefined : 'v2-flow-tab-pill'}
                          aria-hidden="true"
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                          }
                          className="absolute inset-0 -z-10 rounded-full bg-[#C2410C]"
                        />
                      )}
                      <span aria-hidden="true" className="inline-flex shrink-0 items-center">
                        {tabIcon(step.id)}
                      </span>
                      <span>{step.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>
        </V2Reveal>

        <div className="mt-10 overflow-hidden md:mt-14">
          <div
            key={activeStep.id}
            id={`v2-flow-panel-${activeStep.id}`}
            role="tabpanel"
            aria-labelledby={`v2-flow-tab-${activeStep.id}`}
            className="grid animate-fade-in grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-5">
              <h3 className="text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl">
                {activeStep.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                {activeStep.description}
              </p>
              <ul className="mt-8 space-y-3.5">
                {activeStep.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm text-[#D4D4D8]">
                    <span aria-hidden="true" className="mt-0.5 shrink-0 text-[#EA580C]">
                      <CheckIcon size={16} />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="relative mx-auto flex aspect-[27/25] w-full max-w-[440px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D0D10] sm:max-w-[560px] lg:max-w-[600px]">
                {constrained && !manualPlay ? (
                  <button
                    type="button"
                    onClick={() => setManualPlay(true)}
                    className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-[#111114] p-6 text-center transition-colors hover:border-white/[0.16]"
                  >
                    <span className="rounded-full bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white">
                      {language === 'bm' ? 'Muat pratonton video' : 'Load video preview'}
                    </span>
                    <span className="text-xs text-[#8E8E98]">
                      {language === 'bm'
                        ? 'Mod jimat data aktif'
                        : 'Data saver mode detected'}
                    </span>
                  </button>
                ) : (
                  <video
                    ref={videoRef}
                    key={activeStep.id}
                    width={1080}
                    height={1000}
                    autoPlay={canPlayVideo}
                    muted
                    loop
                    playsInline
                    preload={canPlayVideo ? 'metadata' : 'none'}
                    aria-label={activeStep.title}
                    className="h-full w-full object-contain"
                  >
                    {canPlayVideo && activeStep.videoWebmSrc && (
                      <source
                        src={`${activeStep.videoWebmSrc}?v=${VIDEO_VERSION}`}
                        type="video/webm"
                      />
                    )}
                    {canPlayVideo && (
                      <source
                        src={`${activeStep.videoSrc}?v=${VIDEO_VERSION}`}
                        type="video/mp4"
                      />
                    )}
                  </video>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
