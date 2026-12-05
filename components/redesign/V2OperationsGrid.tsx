import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import chipLogoBadge from '../../assets/CHIP.svg';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BellIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CreditCardIcon,
  QrCodeIcon,
  UsersIcon,
} from './Icons';

export const V2OperationsGrid: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].features;

  const getIcon = (idx: number) => {
    if (idx === 0) return <ClockIcon size={17} />;
    if (idx === 1) return <CreditCardIcon size={17} />;
    if (idx === 2) return <CalendarIcon size={17} />;
    if (idx === 3) return <QrCodeIcon size={17} />;
    if (idx === 4) return <BellIcon size={17} />;
    return <UsersIcon size={17} />;
  };

  return (
    <section id="v2-features" className="bg-transparent py-14 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Sticky Rail: Heading + Demo CTA + Direct Settlement Anchor */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <V2Reveal>
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                  {copy.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                  {copy.subtitle}
                </p>

                <div className="mt-6">
                  <a
                    href="https://studio-demo.sesifoto.my"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#EA580C]/35 bg-[#EA580C]/10 px-4 py-2 text-sm font-medium text-[#FF8A5C] transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EA580C] hover:text-white active:scale-[0.98]"
                  >
                    <span>{copy.demoLinkLabel}</span>
                    <ArrowUpRightIcon size={15} />
                  </a>
                </div>
              </div>
            </V2Reveal>

            {/* Anchored CHIP Direct Payout Block */}
            <V2Reveal delayMs={80}>
              <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#111114] p-6 transition-colors duration-300 hover:border-white/[0.15] sm:p-7">
                <img
                  src={chipLogoBadge}
                  alt="CHIP"
                  width={132}
                  height={44}
                  className="h-9 w-auto object-contain"
                />
                <h3 className="mt-4 text-lg font-semibold text-[#F4F4F5]">
                  {copy.chipTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {copy.chipDesc}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                  {copy.chipSteps.map((step, i) => (
                    <React.Fragment key={step}>
                      <span className="font-mono-v2 text-[#D4D4D8]">{step}</span>
                      {i < copy.chipSteps.length - 1 && (
                        <ArrowRightIcon size={12} className="shrink-0 text-[#EA580C]" />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <a
                  href="https://www.chip-in.asia/referral?code=P00001808"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#C2410C] active:scale-[0.98]"
                >
                  <span>{copy.chipCta}</span>
                  <ArrowUpRightIcon size={15} />
                </a>
              </div>
            </V2Reveal>
          </div>

          {/* Right Rail: Architectural Hairline Capability Ledger + Operational Shift */}
          <div className="lg:col-span-7">
            <V2Reveal delayMs={40}>
              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {copy.items.map((item, idx) => (
                  <div
                    key={item.title}
                    className="group flex items-start gap-4 py-4 transition-colors sm:gap-5 sm:py-7"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#111114] text-[#EA580C] transition-colors group-hover:border-[#EA580C]/40 sm:h-10 sm:w-10">
                      {getIcon(idx)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-base font-semibold text-[#F4F4F5] sm:text-[17px]">
                          {item.title}
                        </h3>
                        <span className="hidden shrink-0 font-mono-v2 text-[11px] text-[#52525B] sm:inline">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA] sm:mt-1.5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </V2Reveal>

            {/* Operational Shift Comparison Compact Table */}
            <V2Reveal delayMs={100}>
              <div className="mt-12">
                <h3 className="text-base font-semibold text-[#F4F4F5] sm:text-lg">
                  {copy.comparison.heading}
                </h3>

                <div className="mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D0D10]">
                  <div className="hidden grid-cols-12 border-b border-white/[0.08] px-5 py-3 text-xs font-medium text-[#71717A] sm:grid">
                    <span className="col-span-3" />
                    <span className="col-span-4">{copy.comparison.beforeTitle}</span>
                    <span className="col-span-5 text-[#F4F4F5]">
                      {copy.comparison.afterTitle}
                    </span>
                  </div>

                  <div className="divide-y divide-white/[0.06]">
                    {copy.comparison.rows.map((row) => (
                      <div
                        key={row.topic}
                        className="grid grid-cols-1 gap-2.5 px-4 py-4 sm:grid-cols-12 sm:items-start sm:gap-3 sm:px-5"
                      >
                        <span className="font-mono-v2 text-xs text-[#71717A] sm:col-span-3">
                          {row.topic}
                        </span>
                        <div className="sm:col-span-4">
                          <span className="mb-0.5 block text-[11px] font-medium text-[#52525B] sm:hidden">
                            {copy.comparison.beforeTitle}
                          </span>
                          <p className="text-xs leading-relaxed text-[#71717A]">{row.before}</p>
                        </div>
                        <div className="sm:col-span-5">
                          <span className="mb-0.5 block text-[11px] font-medium text-[#FF8A5C] sm:hidden">
                            {copy.comparison.afterTitle}
                          </span>
                          <p className="flex items-start gap-2 text-xs leading-relaxed text-[#E4E4E7]">
                            <span className="mt-0.5 shrink-0 text-[#EA580C]">
                              <CheckIcon size={14} />
                            </span>
                            <span>{row.after}</span>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </V2Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
