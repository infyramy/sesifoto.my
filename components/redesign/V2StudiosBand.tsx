import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import { ArrowUpRightIcon } from './Icons';

export const V2StudiosBand: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].studios;

  return (
    <section id="v2-studios" className="bg-transparent py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-3 text-sm text-[#A1A1AA] sm:mt-4 sm:text-base">{copy.subtitle}</p>
          </div>
        </V2Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-5">
          {copy.cards.map((item, idx) => (
            <V2Reveal key={item.studio} delayMs={idx * 45}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                <div>
                  <div className={`mb-5 flex h-8 w-fit items-center ${item.studio === 'Visual Diaries' ? 'rounded bg-white px-2' : ''}`}>
                    <img
                      src={item.logo}
                      alt={`${item.studio} logo`}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        event.currentTarget.classList.add('hidden');
                        event.currentTarget.nextElementSibling?.classList.remove('hidden');
                      }}
                      className="h-8 max-w-[120px] object-contain object-left"
                    />
                    <span className="hidden text-xs font-semibold text-white">{item.studio}</span>
                  </div>
                  <blockquote className="text-sm leading-relaxed text-[#E4E4E7] sm:text-[15px]">
                    {item.quote}
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-start justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <div className="min-w-0">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-sm font-semibold text-white hover:text-[#FF8A5C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                    >
                      {item.owner.split(' · ')[0]}
                      <ArrowUpRightIcon size={13} className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                    <p className="mt-1 text-xs text-[#8E8E98]">{item.studio}</p>
                  </div>
                  {item.sourceUrl && (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 pt-0.5 text-xs text-[#8E8E98] underline decoration-white/20 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                    >
                      {language === 'bm' ? 'Sumber' : 'Source'}
                    </a>
                  )}
                </figcaption>
              </figure>
            </V2Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
