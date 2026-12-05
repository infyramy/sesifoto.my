import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Reveal from './ui/Reveal';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../translations';
import { sanitizeRichHtml } from '../utils/sanitizeHtml';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { isChanging } = useLanguage();
  const t = useTranslations();

  return (
    <section id="faq" className="relative overflow-hidden bg-transparent py-16 md:py-20">
      <div className={`relative z-10 mx-auto max-w-5xl px-6 transition-all duration-500 ${isChanging ? 'opacity-0 blur-sm' : 'opacity-100 blur-0'}`}>
        <Reveal width="100%">
          <div className="mx-auto mb-10 flex max-w-3xl flex-col items-center text-center md:mb-14">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#c2410c] dark:text-orange-400">
              FAQ
            </p>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight leading-tight text-slate-950 dark:text-white sm:text-4xl md:text-5xl">
              {t.faq.title}
            </h2>
          </div>
        </Reveal>

        <Reveal width="100%">
          <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white/70 dark:border-white/10 dark:bg-[#141416]">
            {t.faq.items.map((faq, index) => {
              const isOpen = openIndex === index;
              const answerId = `faq-answer-${index}`;

              return (
                <div
                  key={index}
                  className="border-b border-slate-200/80 last:border-b-0 dark:border-white/10"
                >
                  <button
                    className="flex w-full items-start justify-between gap-5 px-5 py-5 text-left transition-colors duration-200 hover:bg-slate-50/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-orange-500 dark:hover:bg-white/[0.04] md:px-6 md:py-6"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                  >
                    <span className={`text-base font-semibold leading-snug transition-colors duration-200 md:text-lg ${
                      isOpen ? 'text-slate-950 dark:text-white' : 'text-slate-800 dark:text-zinc-200'
                    }`}>
                      {faq.question}
                    </span>

                    <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? 'border-[#C2410C] bg-[#C2410C] text-white'
                        : 'border-slate-300 bg-white/60 text-slate-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-zinc-400'
                    }`}>
                      <Plus className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? 'rotate-45' : ''}`} />
                    </span>
                  </button>

                  <div
                    id={answerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 pr-12 md:px-6 md:pb-6 md:pr-16">
                        <div
                          className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-zinc-300 md:text-base [&>strong]:font-semibold [&>strong]:text-slate-950 dark:[&>strong]:text-white"
                          dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(faq.answer) }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default FAQ;
