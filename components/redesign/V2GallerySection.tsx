import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy, type RedesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import { ArrowRightIcon } from './Icons';

type GalleryItem = RedesignCopy['gallery']['items'][number];
type GalleryFilterId = RedesignCopy['gallery']['filters'][number]['id'];

interface GalleryFrameProps {
  item: GalleryItem;
  isDimmed: boolean;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
  className?: string;
  reduceMotion: boolean;
}

const GalleryFrame: React.FC<GalleryFrameProps> = ({
  item,
  isDimmed,
  isHovered,
  onHoverStart,
  onHoverEnd,
  onSelect,
  className = '',
  reduceMotion,
}) => {
  const cardRef = useRef<HTMLButtonElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const smoothRotateX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 260, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${glowX}% ${glowY}%, rgba(251, 146, 60, 0.16), transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 7);
    rotateY.set((px - 0.5) * 7);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const resetPointer = () => {
    rotateX.set(0);
    rotateY.set(0);
    onHoverEnd();
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={onSelect}
      onPointerEnter={() => onHoverStart()}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      animate={{
        opacity: isDimmed ? 0.52 : 1,
        scale: isDimmed ? 0.985 : 1,
        y: isHovered && !reduceMotion ? -4 : 0,
      }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      style={
        reduceMotion
          ? undefined
          : {
              transformPerspective: 900,
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
            }
      }
      className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-[#111114] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] ${
        isHovered ? 'border-[#EA580C]/50 shadow-[0_20px_50px_-18px_rgba(234,88,12,0.35)]' : 'border-white/[0.08]'
      } ${className}`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#18181B]">
        <img
          src={item.image}
          alt={`${item.studio} — ${item.tag}`}
          width={960}
          height={600}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${
            item.imagePosition || 'object-center'
          } transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]`}
        />

        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/25 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
        />

        <div className="absolute right-3.5 top-3.5">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.14] bg-[#09090B]/70 text-[#E4E4E7] opacity-0 backdrop-blur-md transition-all duration-200 group-hover:border-white/[0.28] group-hover:bg-[#09090B]/90 group-hover:text-white group-hover:opacity-100"
          >
            <Maximize2 size={12} />
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{item.studio}</p>
            <p className="mt-0.5 truncate text-xs text-[#A1A1AA]">{item.location}</p>
          </div>
        </div>
      </div>
    </motion.button>
  );
};

export const V2GallerySection: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].gallery;
  const reduceMotion = Boolean(useReducedMotion());

  const [activeFilter, setActiveFilter] = useState<GalleryFilterId>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const filterTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const rawTopX = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [36, -44]);
  const rawBottomX = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-44, 36]);
  const topX = useSpring(rawTopX, { stiffness: 120, damping: 24, mass: 0.4 });
  const bottomX = useSpring(rawBottomX, { stiffness: 120, damping: 24, mass: 0.4 });

  const filteredItems =
    activeFilter === 'all'
      ? copy.items
      : copy.items.filter((item) => item.category === activeFilter);

  const topRow = copy.items.slice(0, 4);
  const bottomRow = copy.items.slice(4, 8);
  const activeModalItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeFilter]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, filteredItems.length]);

  const handleFilterClick = (filterId: GalleryFilterId, idx: number) => {
    setActiveFilter(filterId);
    filterTabRefs.current[idx]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  const openLightboxById = (id: string) => {
    const idx = filteredItems.findIndex((item) => item.id === id);
    if (idx !== -1) setSelectedIndex(idx);
  };

  return (
    <section id="v2-gallery" className="overflow-x-clip bg-transparent py-14 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                {copy.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:mt-4 sm:text-base">
                {copy.subtitle}
              </p>
            </div>

            {/* Category Filter Pills with Sliding Pill Motion */}
            <div
              role="tablist"
              aria-label={copy.heading}
              className="no-scrollbar flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-white/[0.03] p-1"
            >
              {copy.filters.map((filter, idx) => {
                const selected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    ref={(el) => {
                      filterTabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleFilterClick(filter.id, idx)}
                    className={`relative isolate shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] sm:px-4 ${
                      selected ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId={reduceMotion ? undefined : 'v2-gallery-filter-pill'}
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 36 }
                        }
                        className="absolute inset-0 -z-10 rounded-full bg-[#C2410C]"
                      />
                    )}
                    <span>{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </V2Reveal>
      </div>

      {/* Interactive Motion Stage */}
      <div ref={stageRef} data-nosnippet className="mt-10 md:mt-14">
        <AnimatePresence mode="wait">
          {activeFilter === 'all' ? (
            <motion.div
              key="gallery-parallax"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Mobile Swipeable Snap Strip */}
              <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:hidden">
                {copy.items.map((item) => (
                  <GalleryFrame
                    key={item.id}
                    item={item}
                    isDimmed={false}
                    isHovered={false}
                    onHoverStart={() => {}}
                    onHoverEnd={() => {}}
                    onSelect={() => openLightboxById(item.id)}
                    reduceMotion={reduceMotion}
                    className="w-[82vw] max-w-[330px] shrink-0 snap-center"
                  />
                ))}
              </div>

              {/* Desktop Counter-Parallax Dual Filmstrip */}
              <div
                className="mx-auto hidden max-w-[1440px] flex-col gap-5 overflow-hidden px-4 md:flex"
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
                }}
              >
                <motion.div
                  style={{ x: topX }}
                  className="flex items-stretch justify-center gap-5 will-change-transform"
                >
                  {topRow.map((item) => (
                    <GalleryFrame
                      key={item.id}
                      item={item}
                      isDimmed={hoveredId !== null && hoveredId !== item.id}
                      isHovered={hoveredId === item.id}
                      onHoverStart={() => setHoveredId(item.id)}
                      onHoverEnd={() => setHoveredId(null)}
                      onSelect={() => openLightboxById(item.id)}
                      reduceMotion={reduceMotion}
                      className="w-[310px] shrink-0 lg:w-[345px]"
                    />
                  ))}
                </motion.div>

                <motion.div
                  style={{ x: bottomX }}
                  className="flex items-stretch justify-center gap-5 will-change-transform"
                >
                  {bottomRow.map((item) => (
                    <GalleryFrame
                      key={item.id}
                      item={item}
                      isDimmed={hoveredId !== null && hoveredId !== item.id}
                      isHovered={hoveredId === item.id}
                      onHoverStart={() => setHoveredId(item.id)}
                      onHoverEnd={() => setHoveredId(null)}
                      onSelect={() => openLightboxById(item.id)}
                      reduceMotion={reduceMotion}
                      className="w-[310px] shrink-0 lg:w-[345px]"
                    />
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`gallery-grid-${activeFilter}`}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-3"
            >
              {filteredItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: reduceMotion ? 0 : idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <GalleryFrame
                    item={item}
                    isDimmed={hoveredId !== null && hoveredId !== item.id}
                    isHovered={hoveredId === item.id}
                    onHoverStart={() => setHoveredId(item.id)}
                    onHoverEnd={() => setHoveredId(null)}
                    onSelect={() => openLightboxById(item.id)}
                    reduceMotion={reduceMotion}
                    className="w-full"
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle Hint + Directory CTA */}
      <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center sm:mt-10 sm:flex-row sm:px-6 sm:text-left">
        <p className="font-mono-v2 text-xs text-[#8E8E98]">{copy.inspectHint}</p>
        <Link
          to="/directory"
          className="group sf-btn-secondary inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#141417] px-4 py-2 text-xs font-medium text-[#E4E4E7] hover:border-white/[0.2] hover:text-white"
        >
          <span>{copy.directoryCta}</span>
          <ArrowRightIcon size={13} className="sf-arrow-right" />
        </Link>
      </div>

      {/* Exclusive Minimalist Fullscreen Viewer */}
      <AnimatePresence>
        {activeModalItem && selectedIndex !== null && (
          <motion.div
            key="v2-gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeModalItem.studio} gallery preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#050507]/96 backdrop-blur-2xl"
          >
            {/* Minimal Top Chrome */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 pt-5 pb-3 sm:px-8 sm:pt-7"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="shrink-0 font-mono-v2 text-xs tracking-wider text-[#71717A] tabular-nums">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                </span>
                <span className="h-3 w-px shrink-0 bg-white/[0.12]" aria-hidden="true" />
                <div className="min-w-0 truncate">
                  <span className="text-sm font-medium text-[#F4F4F5]">
                    {activeModalItem.studio}
                  </span>
                  <span className="hidden text-xs text-[#71717A] sm:inline">
                    {' · '}
                    {activeModalItem.location}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label={copy.closeLabel}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-white/[0.24] hover:bg-white/[0.08] hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {/* Pure Centered Exhibition Image */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-2 sm:px-16">
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex(
                      (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                    );
                  }}
                  className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] backdrop-blur-md transition-all duration-200 hover:border-white/[0.22] hover:bg-white/[0.08] hover:text-white md:absolute md:left-7 md:flex"
                >
                  <ChevronLeft size={18} />
                </button>
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModalItem.id}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                  animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-full max-w-full items-center justify-center"
                >
                  <img
                    src={activeModalItem.image}
                    alt={activeModalItem.studio}
                    className="max-h-[70vh] w-auto max-w-[92vw] rounded-xl object-contain shadow-[0_32px_90px_rgba(0,0,0,0.85)] ring-1 ring-white/[0.08] sm:max-h-[74vh] sm:max-w-[78vw]"
                  />
                </motion.div>
              </AnimatePresence>

              {filteredItems.length > 1 && (
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex((selectedIndex + 1) % filteredItems.length);
                  }}
                  className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] backdrop-blur-md transition-all duration-200 hover:border-white/[0.22] hover:bg-white/[0.08] hover:text-white md:absolute md:right-7 md:flex"
                >
                  <ChevronRight size={18} />
                </button>
              )}
            </div>

            {/* Quiet Bottom Editorial Strip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-5 pt-2 pb-6 text-center sm:px-8 sm:pb-8"
            >
              <p className="text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                {activeModalItem.caption}
              </p>

              <div className="flex items-center gap-4">
                {filteredItems.length > 1 && (
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#D4D4D8] transition-colors hover:text-white md:hidden"
                  >
                    <ChevronLeft size={14} />
                  </button>
                )}

                {filteredItems.length > 1 && (
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Gallery slides">
                    {filteredItems.map((item, idx) => {
                      const active = idx === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`View ${item.studio}`}
                          onClick={() => setSelectedIndex(idx)}
                          className={`h-1.5 rounded-full transition-all duration-200 ${
                            active
                              ? 'w-5 bg-[#EA580C]'
                              : 'w-1.5 bg-white/[0.2] hover:bg-white/[0.45]'
                          }`}
                        />
                      );
                    })}
                  </div>
                )}

                {filteredItems.length > 1 && (
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#D4D4D8] transition-colors hover:text-white md:hidden"
                  >
                    <ChevronRight size={14} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
