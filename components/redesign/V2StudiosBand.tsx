import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy } from './redesignCopy';
import { redesignHeroCopy } from './redesignHeroCopy';
import { V2Reveal } from './V2Reveal';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

export const V2StudiosBand: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].studios;
  const directoryCta = redesignHeroCopy[language].directoryCta;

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

        <V2Reveal delayMs={60}>
          <div
            className="mt-10 touch-pan-y overflow-hidden md:mt-14"
            style={{
              maskImage:
                'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
            }}
          >
            <div className="v2-studios-marquee flex w-max items-stretch gap-4 py-1 sm:gap-6">
              {[...copy.cards, ...copy.cards].map((item, idx) => {
                const isDuplicate = idx >= copy.cards.length;
                const invertLogo =
                  item.studio === 'Visual Diaries' || item.studio === 'Stitch & Shutter Studio';
                return (
                  <figure
                    key={`${item.studio}-${idx}`}
                    aria-hidden={isDuplicate}
                    className="flex w-[260px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114] sm:w-[295px]"
                  >
                    <div>
                      <div className="relative h-32 w-full overflow-hidden bg-[#111114] sm:h-36">
                        <img
                          src={item.image}
                          alt={isDuplicate ? '' : `${item.studio} booking preview`}
                          decoding="async"
                          className={`h-full w-full object-cover ${
                            item.studio === 'Visual Diaries' ? 'object-[50%_58%]' : 'object-top'
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111114] via-[#111114]/80 to-transparent backdrop-blur-[3px]"
                          style={{
                            maskImage: 'linear-gradient(to top, black 35%, transparent 100%)',
                            WebkitMaskImage: 'linear-gradient(to top, black 35%, transparent 100%)',
                          }}
                        />
                      </div>

                      <div className="relative z-10 -mt-3 p-4 pt-0 pb-0 sm:p-5 sm:pt-0 sm:pb-0">
                        <div className="mb-2.5 flex h-6 w-fit items-center">
                          <img
                            src={item.logo}
                            alt={isDuplicate ? '' : `${item.studio} logo`}
                            decoding="async"
                            onError={(event) => {
                              event.currentTarget.classList.add('hidden');
                              event.currentTarget.nextElementSibling?.classList.remove('hidden');
                            }}
                            className={`h-5 max-w-[96px] object-contain object-left ${
                              invertLogo ? 'brightness-0 invert opacity-90' : ''
                            }`}
                          />
                          <span className="hidden text-xs font-semibold text-white">{item.studio}</span>
                        </div>
                        <blockquote className="line-clamp-4 text-[13px] leading-relaxed text-[#E4E4E7] sm:text-sm">
                          {item.quote}
                        </blockquote>
                      </div>
                    </div>

                    <figcaption className="mt-4 flex items-start justify-between gap-3 border-t border-white/[0.07] px-4 py-3 sm:px-5 sm:py-3.5">
                      <div className="min-w-0">
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isDuplicate ? -1 : undefined}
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
                          tabIndex={isDuplicate ? -1 : undefined}
                          className="shrink-0 pt-0.5 text-xs text-[#8E8E98] underline decoration-white/20 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                        >
                          {language === 'bm' ? 'Sumber' : 'Source'}
                        </a>
                      )}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </V2Reveal>

        <div className="mt-7 flex justify-center sm:mt-9">
          <Link
            to="/directory"
            className="group inline-flex min-h-[40px] items-center gap-1.5 px-3 text-xs font-medium text-[#FF8A5C] transition-colors hover:text-[#FDBA74]"
          >
            <span>{directoryCta}</span>
            <ArrowRightIcon size={13} className="sf-arrow-right" />
          </Link>
        </div>
      </div>
    </section>
  );
};
