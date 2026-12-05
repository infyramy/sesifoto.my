import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from './Icons';

export const V2Pricing: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].pricing;
  const [selectedIdx, setSelectedIdx] = useState(2);
  const [direction, setDirection] = useState(1);
  const [volumeIdx, setVolumeIdx] = useState(1);
  const reduceMotion = useReducedMotion();

  const active = copy.intervals[selectedIdx] ?? copy.intervals[2];
  const seasonBookings = copy.roi.volumeOptions[volumeIdx] ?? copy.roi.volumeOptions[1];
  const estimatedGross = seasonBookings * copy.roi.avgSession;
  const savedAtFivePercent = Math.round(estimatedGross * 0.05);
  const money = (amount: number) => `RM${amount.toLocaleString('en-MY')}`;

  const handleSelect = (idx: number) => {
    if (idx === selectedIdx) return;
    setDirection(idx > selectedIdx ? 1 : -1);
    setSelectedIdx(idx);
  };

  const pillTransition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 420, damping: 36 };

  const priceSlideTransition = reduceMotion
    ? { duration: 0.15 }
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section id="v2-pricing" className="bg-transparent py-14 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-3 text-sm text-[#A1A1AA] sm:mt-4 sm:text-base">{copy.subtitle}</p>

            {/* Sliding Primary Interval Tabs */}
            <div
              role="group"
              aria-label={copy.heading}
              className="mt-7 inline-flex max-w-full rounded-full border border-white/[0.08] bg-white/[0.03] p-1 sm:mt-8"
            >
              {copy.intervals.map((interval, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={interval.months}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelect(idx)}
                    className={`relative isolate whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 sm:px-4 sm:text-sm ${
                      isSelected ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={reduceMotion ? undefined : 'v2-pricing-active-pill'}
                        transition={pillTransition}
                        className="absolute inset-0 -z-10 rounded-full bg-[#EA580C]"
                      />
                    )}
                    <span>{interval.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </V2Reveal>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:mt-14 lg:grid-cols-12">
          {/* Main Studio Plan Card */}
          <V2Reveal delayMs={60} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111114] p-6 transition-colors duration-300 hover:border-white/[0.15] sm:p-10">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold text-[#F4F4F5]">{copy.planName}</h3>
                  {active.saving > 0 && (
                    <span className="font-mono-v2 text-xs font-medium text-[#FF8A5C]">
                      {copy.saveLabel} {money(active.saving)}
                    </span>
                  )}
                </div>

                <div className="mt-6 overflow-hidden">
                  <AnimatePresence mode="wait" initial={false} custom={direction}>
                    <motion.div
                      key={active.months}
                      custom={direction}
                      initial={
                        reduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, x: direction * 20 }
                      }
                      animate={
                        reduceMotion
                          ? { opacity: 1 }
                          : { opacity: 1, x: 0 }
                      }
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, x: direction * -20 }
                      }
                      transition={priceSlideTransition}
                    >
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        {active.compareTotal > active.total && (
                          <span className="font-mono-v2 text-xl text-[#71717A] line-through tabular-nums">
                            {money(active.compareTotal)}
                          </span>
                        )}
                        <span className="font-mono-v2 text-4xl font-semibold tracking-tight text-[#F4F4F5] sm:text-5xl tabular-nums">
                          {money(active.total)}
                        </span>
                        <span className="text-sm text-[#A1A1AA]">/ {active.label}</span>
                      </div>
                      <p className="mt-2 font-mono-v2 text-xs text-[#71717A]">
                        {money(active.perMonth)} {copy.perMonthSuffix}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {copy.included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                      <span className="mt-0.5 shrink-0 text-[#EA580C]">
                        <CheckIcon size={15} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 space-y-3">
                <a
                  href="https://office.sesifoto.my/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#C2410C] active:scale-[0.98]"
                >
                  <span>{copy.cta}</span>
                  <ArrowRightIcon size={15} />
                </a>
                <p className="text-center text-xs text-[#71717A]">{copy.zeroCommissionNote}</p>
              </div>
            </div>
          </V2Reveal>

          {/* Custom / Multi Branch Plan */}
          <V2Reveal delayMs={120} className="lg:col-span-5">
            <aside className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D0D10] p-6 transition-colors duration-300 hover:border-white/[0.15] sm:p-10">
              <div>
                <h3 className="text-lg font-semibold text-[#F4F4F5]">{copy.customTitle}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{copy.customDesc}</p>

                <ul className="mt-8 space-y-3.5">
                  {copy.customItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                      <span className="mt-0.5 shrink-0 text-[#FF8A5C]">
                        <CheckIcon size={15} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <a
                  href="https://wa.link/rxj90f"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#EA580C]/40 bg-[#EA580C]/10 px-5 py-3 text-sm font-medium text-[#FF8A5C] transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EA580C] hover:text-white active:scale-[0.98]"
                >
                  <span>{copy.customCta}</span>
                  <ArrowUpRightIcon size={15} />
                </a>
              </div>
            </aside>
          </V2Reveal>
        </div>

        {/* Interactive Seasonal Fee Savings Strip */}
        <V2Reveal delayMs={140}>
          <div className="mx-auto mt-6 max-w-5xl rounded-2xl border border-white/[0.08] bg-[#0D0D10] p-5 sm:mt-8 sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
              <div className="max-w-md">
                <h3 className="text-base font-semibold text-[#F4F4F5]">{copy.roi.heading}</h3>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">{copy.roi.subtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs text-[#71717A]">{copy.roi.bookingsLabel}:</span>
                {copy.roi.volumeOptions.map((count, i) => {
                  const selected = i === volumeIdx;
                  return (
                    <button
                      key={count}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setVolumeIdx(i)}
                      className={`rounded-full border px-3.5 py-1.5 font-mono-v2 text-xs font-medium transition-colors ${
                        selected
                          ? 'border-[#EA580C] bg-[#EA580C] text-white'
                          : 'border-white/[0.08] bg-[#141417] text-[#D4D4D8] hover:border-white/[0.18]'
                      }`}
                    >
                      {count}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-5 sm:mt-6 sm:grid-cols-3 sm:pt-6">
              <div>
                <p className="text-xs text-[#71717A]">{copy.roi.grossLabel}</p>
                <p className="mt-1 font-mono-v2 text-xl font-semibold text-[#F4F4F5] tabular-nums">
                  {money(estimatedGross)}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#71717A]">{copy.roi.savedLabel}</p>
                <p className="mt-1 font-mono-v2 text-xl font-semibold text-[#FF8A5C] tabular-nums">
                  {money(savedAtFivePercent)}
                </p>
              </div>

              <div className="col-span-2 border-t border-white/[0.06] pt-3 sm:col-span-1 sm:border-t-0 sm:pt-0">
                <p className="text-xs text-[#71717A]">{copy.roi.commissionLabel}</p>
                <p className="mt-1 font-mono-v2 text-xl font-semibold text-[#F4F4F5] tabular-nums">
                  RM0
                </p>
              </div>
            </div>
          </div>
        </V2Reveal>
      </div>
    </section>
  );
};
