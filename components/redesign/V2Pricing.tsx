import React, { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { getWhatsAppSupportUrl } from '../../utils/whatsapp';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from './Icons';

const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const V2Pricing: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].pricing;
  const [selectedIdx, setSelectedIdx] = useState(2);
  const reducedMotion = Boolean(useReducedMotion());

  const active = copy.intervals[selectedIdx] ?? copy.intervals[2];
  const money = (amount: number) => `RM${amount.toLocaleString('en-MY')}`;

  const handleSelect = (idx: number) => {
    if (idx === selectedIdx) return;
    setSelectedIdx(idx);
  };

  return (
    <section id="v2-pricing" className="bg-transparent py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-3 text-sm text-[#A1A1AA] sm:mt-4 sm:text-base">{copy.subtitle}</p>

            {/* Sliding Primary Interval Tabs */}
            <LayoutGroup id="v2-pricing-tabs">
              <div
                role="group"
                aria-label={copy.heading}
                className="no-scrollbar mt-7 inline-flex max-w-full overflow-x-auto rounded-full border border-white/[0.09] bg-[#111114] p-1 sm:mt-8"
              >
                {copy.intervals.map((interval, idx) => {
                  const isSelected = idx === selectedIdx;
                  return (
                    <button
                      key={interval.months}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelect(idx)}
                      className={`relative isolate min-h-[38px] shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-0 sm:px-4 sm:text-sm ${
                        isSelected ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId={reducedMotion ? undefined : 'v2-pricing-tab-pill'}
                          aria-hidden="true"
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { duration: 0.35, ease: MOTION_EASE }
                          }
                          className="absolute inset-0 -z-10 rounded-full bg-[#C2410C]"
                        />
                      )}
                      <span>{interval.label}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>
        </V2Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 lg:grid-cols-12">
          {/* Main Studio Plan Card */}
          <V2Reveal delayMs={60} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.14] bg-[#131317] p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] transition-colors duration-300 hover:border-white/[0.22] sm:p-10">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold text-[#F4F4F5]">{copy.planName}</h3>
                  {active.saving > 0 && (
                    <span className="text-xs font-medium text-[#FF8A5C] tabular-nums">
                      {copy.saveLabel} {money(active.saving)}
                    </span>
                  )}
                </div>

                <div className="mt-6">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active.months}
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { duration: 0.25, ease: MOTION_EASE }
                      }
                    >
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        {active.compareTotal > active.total && (
                          <span className="text-xl text-[#8E8E98] line-through tabular-nums">
                            {money(active.compareTotal)}
                          </span>
                        )}
                        <span className="text-4xl font-semibold tracking-tight text-[#F4F4F5] tabular-nums sm:text-5xl">
                          {money(active.total)}
                        </span>
                        <span className="text-sm text-[#A1A1AA]">/ {active.label}</span>
                      </div>
                      <p className="mt-2 text-xs text-[#8E8E98] tabular-nums">
                        {language === 'bm'
                          ? `Bersamaan ${money(active.perMonth)} sebulan`
                          : `${money(active.perMonth)} ${copy.perMonthSuffix}`}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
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

              <div className="mt-8 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#0B0B0D] px-4 py-3 text-xs">
                  <span className="text-[#A1A1AA]">
                    {language === 'bm'
                      ? 'Contoh jualan musim RM 15,000'
                      : 'On RM 15,000 seasonal sales'}
                  </span>
                  <span className="font-medium text-[#22C55E] tabular-nums">
                    {language === 'bm'
                      ? 'Jimat RM 750+ vs caj 5%'
                      : 'Keep all RM 15,000 (0% fee)'}
                  </span>
                </div>

                <a
                  href="https://office.sesifoto.my/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group sf-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C2410C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A93709]"
                >
                  <span>{copy.cta}</span>
                  <ArrowRightIcon size={15} className="sf-arrow-right" />
                </a>
                <p className="text-center text-xs text-[#8E8E98]">{copy.zeroCommissionNote}</p>
              </div>
            </div>
          </V2Reveal>

          {/* Custom / Multi Branch Plan */}
          <V2Reveal delayMs={120} className="lg:col-span-5">
            <aside className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0B0B0D] p-6 transition-colors duration-300 hover:border-white/[0.14] sm:p-10">
              <div>
                <h3 className="text-lg font-semibold text-[#F4F4F5]">{copy.customTitle}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{copy.customDesc}</p>

                <ul className="mt-8 hidden divide-y divide-white/[0.07] border-t border-white/[0.08] sm:block">
                  {copy.customItems.map((item) => (
                    <li key={item} className="py-3 text-sm text-[#D4D4D8] last:pb-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 sm:mt-10">
                <a
                  href={getWhatsAppSupportUrl(language, 'custom')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group sf-btn-outline-accent inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#EA580C]/40 bg-[#EA580C]/10 px-5 py-3 text-sm font-medium text-[#FF8A5C] hover:bg-[#EA580C] hover:text-white"
                >
                  <span>{copy.customCta}</span>
                  <ArrowUpRightIcon size={15} className="sf-arrow-diag" />
                </a>
              </div>
            </aside>
          </V2Reveal>
        </div>
      </div>
    </section>
  );
};
