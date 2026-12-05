import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import { ArrowUpRightIcon } from './Icons';

export const V2StudiosBand: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].studios;
  const marqueeCards = [...copy.cards, ...copy.cards];

  return (
    <section id="v2-studios" className="overflow-x-clip bg-transparent py-14 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-3 text-sm text-[#A1A1AA] sm:mt-4 sm:text-base">{copy.subtitle}</p>
          </div>
        </V2Reveal>
      </div>

      {/* Single-Row Continuous Moving Marquee */}
      <div
        data-nosnippet
        className="mx-auto mt-10 max-w-[1440px] touch-pan-y overflow-hidden md:mt-14"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
        }}
      >
        <div className="v2-studios-marquee flex w-max items-stretch gap-6">
          {marqueeCards.map((item, idx) => {
            const isDuplicate = idx >= copy.cards.length;
            return (
              <article
                key={`${item.studio}-${idx}`}
                aria-hidden={isDuplicate}
                className="flex w-[280px] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.16] sm:w-[360px]"
              >
                <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#18181B]">
                  <img
                    src={item.image}
                    alt={isDuplicate ? '' : item.studio}
                    loading="lazy"
                    decoding="async"
                    width={640}
                    height={480}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <p className="text-sm leading-relaxed text-[#D4D4D8]">“{item.quote}”</p>

                  <div className="mt-6 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-[#F4F4F5]">
                        {item.studio}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-[#94949E]">{item.owner}</p>
                    </div>

                    {item.sourceUrl && (
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isDuplicate ? -1 : undefined}
                        className="group inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#FF8A5C] transition-colors hover:text-[#EA580C]"
                      >
                        <span>Threads</span>
                        <ArrowUpRightIcon size={12} className="sf-arrow-diag" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
