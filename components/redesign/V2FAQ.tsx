import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { getWhatsAppSupportUrl } from '../../utils/whatsapp';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import { ArrowRightIcon, ArrowUpRightIcon, ChevronDownIcon } from './Icons';

export const V2FAQ: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="v2-faq" className="bg-transparent py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <V2Reveal className="lg:col-span-4">
            <div className="text-center lg:sticky lg:top-24 lg:text-left">
              <h2 className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                {copy.heading}
              </h2>
              {copy.subtitle && (
                <p className="mt-3 text-sm text-[#A1A1AA] sm:mt-4 sm:text-base">{copy.subtitle}</p>
              )}
              <div className="mt-6 hidden flex-col items-start gap-2.5 lg:flex">
                <a
                  href={getWhatsAppSupportUrl(language, 'support')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#FF8A5C] transition-colors hover:text-[#FDBA74]"
                >
                  <span>{language === 'bm' ? 'Tanya kami di WhatsApp' : 'Ask us on WhatsApp'}</span>
                  <ArrowUpRightIcon size={14} className="sf-arrow-diag" />
                </a>
                <Link
                  to="/news"
                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-white"
                >
                  <span>
                    {language === 'bm' ? 'Berita & kemas kini produk' : 'Latest updates & guides'}
                  </span>
                  <ArrowRightIcon size={13} className="sf-arrow-right" />
                </Link>
              </div>
            </div>
          </V2Reveal>

          <V2Reveal delayMs={80} className="lg:col-span-8">
            <div className="divide-y divide-white/[0.08] border-t border-white/[0.08] lg:border-t-0">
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
                      className={`flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-white ${
                        idx === 0 ? 'lg:pt-0' : ''
                      }`}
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
      </div>
    </section>
  );
};
