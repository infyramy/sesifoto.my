import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import { ChevronDownIcon } from './Icons';

export const V2FAQ: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="v2-faq" className="bg-transparent py-14 md:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <V2Reveal>
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              {copy.heading}
            </h2>
            {copy.subtitle && (
              <p className="mt-3 text-sm text-[#A1A1AA] sm:mt-4 sm:text-base">{copy.subtitle}</p>
            )}
          </div>
        </V2Reveal>

        <V2Reveal delayMs={80}>
          <div className="mt-9 divide-y divide-white/[0.08] md:mt-12">
            {copy.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    id={`v2-faq-trigger-${idx}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`v2-faq-panel-${idx}`}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-white"
                  >
                    <span className="text-base font-medium text-[#F4F4F5]">{item.q}</span>
                    <span
                      className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'rotate-180 text-[#EA580C]' : 'rotate-0 text-[#71717A]'
                      }`}
                    >
                      <ChevronDownIcon size={18} />
                    </span>
                  </button>

                  <div
                    id={`v2-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`v2-faq-trigger-${idx}`}
                    aria-hidden={!isOpen}
                    inert={!isOpen ? true : undefined}
                    className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`pb-5 text-sm leading-relaxed text-[#A1A1AA] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'
                        }`}
                      >
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </V2Reveal>
      </div>
    </section>
  );
};
