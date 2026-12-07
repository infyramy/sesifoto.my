import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { bookingGallery } from '../../data/bookingGallery';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import { ArrowUpRightIcon } from './Icons';

const rows = Array.from({ length: 4 }, (_, rowIndex) => {
  const items = bookingGallery.filter((_, index) => index % 4 === rowIndex);
  return rowIndex % 2 === 0 ? items : items.reverse();
});

type GalleryRowProps = {
  items: typeof bookingGallery;
  index: number;
  autoplay: boolean;
  reducedMotion: boolean;
  bm: boolean;
};

const GalleryRow: React.FC<GalleryRowProps> = ({ items, index, autoplay, reducedMotion, bm }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const direction = useRef(index % 2 === 0 ? 1 : -1);
  const lastInteraction = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (track && !reducedMotion && index % 2 !== 0) {
      track.scrollLeft = track.scrollWidth - track.clientWidth;
    }
  }, [index, reducedMotion]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !autoplay) return;

    const timer = window.setInterval(() => {
      if (track.matches(':hover, :focus-within') || Date.now() - lastInteraction.current < 5000) return;

      const maxScroll = track.scrollWidth - track.clientWidth;
      const [first, second] = track.children;
      if (maxScroll <= 0 || !first || !second) return;

      if (track.scrollLeft >= maxScroll - 2) direction.current = -1;
      if (track.scrollLeft <= 2) direction.current = 1;
      const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
      track.scrollBy({ left: step * direction.current, behavior: 'smooth' });
    }, 3800 + index * 550);

    return () => window.clearInterval(timer);
  }, [autoplay, index]);

  return (
    <div
      ref={trackRef}
      className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 py-1 sm:gap-4 sm:scroll-px-8 sm:px-8"
      onPointerDown={() => { lastInteraction.current = Date.now(); }}
    >
      {items.map((item) => (
        <a
          key={item.image}
          href={item.bookingUrl ?? item.image}
          aria-label={item.bookingUrl
            ? `${bm ? 'Buka website booking' : 'Open booking website for'} ${item.studio}`
            : `${bm ? 'Lihat screenshot' : 'View screenshot of'} ${item.studio}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block w-[68vw] max-w-[260px] shrink-0 snap-start overflow-hidden rounded-xl border border-white/[0.1] bg-[#111114] hover:border-[#EA580C]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF8A5C] sm:w-[28vw] md:max-w-[320px]"
        >
          <img
            src={item.image}
            alt=""
            loading="lazy"
            decoding="async"
            width={800}
            height={500}
            className="block aspect-[16/10] w-full object-cover object-top"
          />
          <span className="absolute bottom-3 right-3 rounded-full bg-[#111114]/90 p-2 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
            <ArrowUpRightIcon aria-hidden="true" size={14} />
          </span>
        </a>
      ))}
    </div>
  );
};

export const V2GallerySection: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';
  const copy = redesignCopy[language].gallery;
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef);
  const reducedMotion = Boolean(useReducedMotion());
  const [paused, setPaused] = useState(false);
  const pauseLabel = paused ? (bm ? 'Mainkan galeri' : 'Play gallery') : (bm ? 'Jeda galeri' : 'Pause gallery');

  return (
    <section id="v2-gallery" aria-labelledby="v2-gallery-title" className="bg-transparent py-16 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal className="flex items-center justify-between gap-5">
          <h2 id="v2-gallery-title" className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
            {copy.heading}
          </h2>
          {!reducedMotion && (
            <button
              type="button"
              aria-label={pauseLabel}
              title={pauseLabel}
              onClick={() => setPaused((value) => !value)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-[#111114] text-[#E4E4E7] hover:border-[#EA580C]/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8A5C]"
            >
              {paused ? <Play aria-hidden="true" size={17} /> : <Pause aria-hidden="true" size={17} />}
            </button>
          )}
        </V2Reveal>
      </div>

      <div ref={stageRef} className="mx-auto mt-7 max-w-[96rem] space-y-2 sm:mt-9 sm:space-y-3">
        {rows.map((items, index) => (
          <GalleryRow
            key={items[0].image}
            items={items}
            index={index}
            autoplay={inView && !paused && !reducedMotion}
            reducedMotion={reducedMotion}
            bm={bm}
          />
        ))}
      </div>
    </section>
  );
};
