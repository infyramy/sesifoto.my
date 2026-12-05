import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import { ArrowUpRightIcon, CheckIcon } from './Icons';

export const V2StickyShowcase: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].flow;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [stageMode, setStageMode] = useState<'video' | 'interactive'>('video');
  const [isPaused, setIsPaused] = useState(false);

  // Interactive Booking Simulator State
  const [themeIdx, setThemeIdx] = useState(0);
  const [slotIdx, setSlotIdx] = useState(1);
  const [extraPax, setExtraPax] = useState(true);

  // Interactive Crew Payout Simulator State
  const [rateIdx, setRateIdx] = useState(1);
  const [splitId, setSplitId] = useState<'p40' | 'p50' | 'flat60'>('p40');

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reduceMotion = useReducedMotion();

  const activeStep = copy.steps[activeIndex] ?? copy.steps[0];
  const hasInteractive = activeStep.id === 'booking' || activeStep.id === 'dashboard';
  const showInteractive = hasInteractive && stageMode === 'interactive';

  useEffect(() => {
    setIsPaused(false);
    if (!hasInteractive && stageMode === 'interactive') {
      setStageMode('video');
    }
  }, [activeStep.id, hasInteractive, stageMode]);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPaused(false);
    } else {
      el.pause();
      setIsPaused(true);
    }
  };

  const handleSelect = (nextIdx: number) => {
    const tabEl = tabRefs.current[nextIdx];
    tabEl?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
    if (nextIdx === activeIndex) return;
    setDirection(nextIdx > activeIndex ? 1 : -1);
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

  const selectedTheme = copy.bookingSim.themes[themeIdx] ?? copy.bookingSim.themes[0];
  const bookingTotal = selectedTheme.price + (extraPax ? copy.bookingSim.addOnPrice : 0);
  const bookingDeposit = Math.round(bookingTotal * 0.5);

  const selectedRate = copy.crewSim.rates[rateIdx] ?? copy.crewSim.rates[1];
  const crewPayout =
    splitId === 'flat60'
      ? 60
      : Math.round(selectedRate * (splitId === 'p50' ? 0.5 : 0.4));
  const studioNet = selectedRate - crewPayout;

  const pillTransition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 420, damping: 36 };

  const slideTransition = reduceMotion
    ? { duration: 0.2 }
    : { duration: 0.36, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section id="v2-flow" className="bg-transparent py-14 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-3 text-sm text-[#A1A1AA] sm:mt-4 sm:text-base">{copy.subtitle}</p>

            {/* Sliding Primary Tab Trigger with Horizontal Mobile Scroll & Keyboard Support */}
            <div className="mt-7 flex justify-center sm:mt-8">
              <div
                role="tablist"
                aria-label={copy.heading}
                className="no-scrollbar flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-white/[0.03] p-1 sm:inline-flex"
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
                      className={`relative isolate shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] sm:px-4 sm:text-sm ${
                        selected ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId={reduceMotion ? undefined : 'v2-flow-active-pill'}
                          transition={pillTransition}
                          className="absolute inset-0 -z-10 rounded-full bg-[#EA580C]"
                        />
                      )}
                      <span>{step.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </V2Reveal>

        <div className="mt-10 overflow-hidden md:mt-14">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={activeStep.id}
              id={`v2-flow-panel-${activeStep.id}`}
              role="tabpanel"
              aria-labelledby={`v2-flow-tab-${activeStep.id}`}
              custom={direction}
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * 32 }
              }
              animate={
                reduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, x: 0 }
              }
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -32 }
              }
              transition={slideTransition}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {/* Open Typographic Narrative */}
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
                      <span className="mt-0.5 shrink-0 text-[#EA580C]">
                        <CheckIcon size={16} />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Framed Stage (Video Walkthrough or Interactive Live Calculator) */}
              <div className="lg:col-span-7">
                <div data-nosnippet className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D0D10]">
                  {/* Clean Control Bar */}
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] bg-[#111114] px-4 py-2.5">
                    <span className="hidden font-mono-v2 text-xs text-[#71717A] sm:inline">
                      {activeStep.id === 'booking' ? 'studio-demo.sesifoto.my' : activeStep.tabLabel}
                    </span>

                    <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
                      {hasInteractive && (
                        <div className="inline-flex rounded-full border border-white/[0.08] bg-[#09090B] p-0.5 text-xs">
                          <button
                            type="button"
                            onClick={() => setStageMode('video')}
                            className={`rounded-full px-2.5 py-1 font-medium transition-colors ${
                              stageMode === 'video'
                                ? 'bg-[#EA580C] text-white'
                                : 'text-[#A1A1AA] hover:text-white'
                            }`}
                          >
                            {copy.videoModeLabel}
                          </button>
                          <button
                            type="button"
                            onClick={() => setStageMode('interactive')}
                            className={`rounded-full px-2.5 py-1 font-medium transition-colors ${
                              stageMode === 'interactive'
                                ? 'bg-[#EA580C] text-white'
                                : 'text-[#A1A1AA] hover:text-white'
                            }`}
                          >
                            {copy.interactiveModeLabel}
                          </button>
                        </div>
                      )}

                      {!showInteractive && (
                        <button
                          type="button"
                          onClick={togglePlayback}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono-v2 text-[11px] text-[#A1A1AA] transition-colors hover:border-white/[0.16] hover:text-white"
                        >
                          {isPaused ? copy.playLabel : copy.pauseLabel}
                        </button>
                      )}
                    </div>
                  </div>

                  {!showInteractive ? (
                    <div className="p-4 sm:p-6">
                      <div
                        className="mx-auto aspect-[27/25] w-full max-w-[440px] overflow-hidden rounded-xl bg-[#09090B]"
                        style={{
                          maskImage:
                            'radial-gradient(ellipse 96% 96% at 50% 50%, black 82%, transparent 100%)',
                          WebkitMaskImage:
                            'radial-gradient(ellipse 96% 96% at 50% 50%, black 82%, transparent 100%)',
                        }}
                      >
                        <video
                          ref={videoRef}
                          src={`${activeStep.videoSrc}?v=20260307d`}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          aria-label={activeStep.title}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>
                  ) : activeStep.id === 'booking' ? (
                    <div className="p-5 sm:p-8">
                      <div className="space-y-6">
                        <div>
                          <p className="text-xs font-medium text-[#A1A1AA]">
                            {copy.bookingSim.themeLabel}
                          </p>
                          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                            {copy.bookingSim.themes.map((theme, i) => {
                              const selected = i === themeIdx;
                              return (
                                <button
                                  key={theme.name}
                                  type="button"
                                  onClick={() => setThemeIdx(i)}
                                  className={`rounded-xl border p-3 text-left transition-colors ${
                                    selected
                                      ? 'border-[#EA580C] bg-[#EA580C]/10 text-white'
                                      : 'border-white/[0.08] bg-[#141417] text-[#D4D4D8] hover:border-white/[0.16]'
                                  }`}
                                >
                                  <p className="text-sm font-medium">{theme.name}</p>
                                  <p className="mt-1 font-mono-v2 text-xs text-[#A1A1AA]">
                                    RM{theme.price}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-medium text-[#A1A1AA]">
                            {copy.bookingSim.slotLabel}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {copy.bookingSim.slots.map((slot, i) => {
                              const selected = i === slotIdx;
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => setSlotIdx(i)}
                                  className={`rounded-lg border px-3 py-1.5 font-mono-v2 text-xs transition-colors ${
                                    selected
                                      ? 'border-[#EA580C] bg-[#EA580C] font-semibold text-white'
                                      : 'border-white/[0.08] bg-[#141417] text-[#D4D4D8] hover:border-white/[0.18]'
                                  }`}
                                >
                                  {slot}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#141417] px-4 py-3">
                          <label
                            htmlFor="v2-sim-extra-pax"
                            className="cursor-pointer text-sm text-[#D4D4D8]"
                          >
                            {copy.bookingSim.addOnLabel}{' '}
                            <span className="font-mono-v2 text-xs text-[#71717A]">
                              +RM{copy.bookingSim.addOnPrice}
                            </span>
                          </label>
                          <input
                            id="v2-sim-extra-pax"
                            type="checkbox"
                            checked={extraPax}
                            onChange={(e) => setExtraPax(e.target.checked)}
                            className="h-4 w-4 accent-[#EA580C]"
                          />
                        </div>

                        <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-end">
                          <div className="flex items-baseline gap-6">
                            <div>
                              <p className="text-xs text-[#71717A]">
                                {copy.bookingSim.totalLabel}
                              </p>
                              <p className="font-mono-v2 text-2xl font-semibold text-white tabular-nums">
                                RM{bookingTotal}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-[#71717A]">
                                {copy.bookingSim.depositLabel}
                              </p>
                              <p className="font-mono-v2 text-lg font-medium text-[#FF8A5C] tabular-nums">
                                RM{bookingDeposit}
                              </p>
                            </div>
                          </div>

                          <a
                            href="https://studio-demo.sesifoto.my"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C] sm:w-auto sm:py-2"
                          >
                            <span>{copy.bookingSim.demoAction}</span>
                            <ArrowUpRightIcon size={14} />
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 sm:p-8">
                      <div className="space-y-6">
                        <div>
                          <p className="text-xs font-medium text-[#A1A1AA]">
                            {copy.crewSim.sessionLabel}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {copy.crewSim.rates.map((rate, i) => {
                              const selected = i === rateIdx;
                              return (
                                <button
                                  key={rate}
                                  type="button"
                                  onClick={() => setRateIdx(i)}
                                  className={`rounded-lg border px-4 py-2 font-mono-v2 text-sm transition-colors ${
                                    selected
                                      ? 'border-[#EA580C] bg-[#EA580C]/15 font-semibold text-white'
                                      : 'border-white/[0.08] bg-[#141417] text-[#D4D4D8] hover:border-white/[0.18]'
                                  }`}
                                >
                                  RM{rate}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-medium text-[#A1A1AA]">
                            {copy.crewSim.splitLabel}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {copy.crewSim.splits.map((rule) => {
                              const selected = rule.id === splitId;
                              return (
                                <button
                                  key={rule.id}
                                  type="button"
                                  onClick={() => setSplitId(rule.id)}
                                  className={`rounded-lg border px-4 py-2 text-xs font-medium transition-colors ${
                                    selected
                                      ? 'border-[#EA580C] bg-[#EA580C] text-white'
                                      : 'border-white/[0.08] bg-[#141417] text-[#D4D4D8] hover:border-white/[0.18]'
                                  }`}
                                >
                                  {rule.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
                          <div className="rounded-xl border border-white/[0.08] bg-[#141417] p-4">
                            <p className="text-xs text-[#71717A]">
                              {copy.crewSim.photographerPayLabel}
                            </p>
                            <p className="mt-1 font-mono-v2 text-2xl font-semibold text-[#FF8A5C] tabular-nums">
                              RM{crewPayout}
                            </p>
                          </div>

                          <div className="rounded-xl border border-white/[0.08] bg-[#141417] p-4">
                            <p className="text-xs text-[#71717A]">
                              {copy.crewSim.studioNetLabel}
                            </p>
                            <p className="mt-1 font-mono-v2 text-2xl font-semibold text-white tabular-nums">
                              RM{studioNet}
                            </p>
                          </div>
                        </div>

                        <p className="text-xs text-[#71717A]">{copy.crewSim.note}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
