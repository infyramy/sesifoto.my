import React, { useId, useRef, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { ArrowUpRightIcon, CheckIcon } from './Icons';

const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const TOTAL_STEPS = 4;

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, y: dir * 20 }),
  center: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: MOTION_EASE },
  },
  exit: (dir: number) => ({
    opacity: 0,
    y: dir * -16,
    transition: { duration: 0.22, ease: MOTION_EASE },
  }),
};

const reducedSlideVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0 } },
  exit: { opacity: 0, transition: { duration: 0 } },
};

type StepMeta = {
  id: string;
  number: string;
  tabLabel: string;
  title: string;
  description: string;
  bullets: string[];
};

/* ---------------------------------------------------------------------------
   01: Minimalist Multi-Set Pairing Preview
   --------------------------------------------------------------------------- */
const PackagesViz: React.FC<{ bm: boolean; reducedMotion: boolean }> = ({
  bm,
  reducedMotion,
}) => {
  const pillId = useId();
  const [slotMode, setSlotMode] = useState<'sequential' | 'separate'>('sequential');
  const transition = reducedMotion ? { duration: 0 } : { duration: 0.32, ease: MOTION_EASE };

  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114] lg:min-h-[348px]">
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3.5 sm:px-6 sm:py-4">
        <span className="text-sm font-semibold text-[#F4F4F5]">
          {bm ? 'Pakej Keluarga Raya' : 'Family Raya Package'}
        </span>
        <span className="text-sm font-semibold text-white tabular-nums sm:text-base">
          RM 380.00
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center bg-[#0B0B0D] px-4 py-5 sm:px-7 sm:py-6">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#F4F4F5]">Set Halaman Kampung</p>
            <p className="mt-0.5 text-xs text-[#8E8E98]">30 minit</p>
          </div>
          <span className="shrink-0 font-mono-v2 text-xs text-[#D4D4D8]">10:00 AM</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-2">
          <div
            className={`h-4 w-px transition-colors duration-300 sm:h-5 ${
              slotMode === 'sequential' ? 'bg-[#EA580C]' : 'bg-white/[0.18]'
            }`}
          />
          <span className="text-xs text-[#8E8E98]">
            {slotMode === 'sequential'
              ? bm
                ? 'Bersambung terus'
                : 'Back to back'
              : bm
                ? 'Waktu berbeza'
                : 'Separate time slot'}
          </span>
        </div>

        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors duration-300 ${
            slotMode === 'sequential'
              ? 'border-[#EA580C]/40 bg-[#111114]'
              : 'border-white/[0.08] bg-[#111114]'
          }`}
        >
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#F4F4F5]">Set Studio Putih</p>
            <p className="mt-0.5 text-xs text-[#8E8E98]">30 minit</p>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={slotMode}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={transition}
              className="shrink-0 font-mono-v2 text-xs font-medium text-[#FF8A5C]"
            >
              {slotMode === 'sequential' ? '10:30 AM' : '02:30 PM'}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 border-t border-white/[0.08] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
        <span className="text-xs text-[#8E8E98]">
          {bm ? 'Susunan slot' : 'Slot mode'}
        </span>

        <LayoutGroup id={`ops-pkg-${pillId}`}>
          <div
            role="group"
            aria-label={bm ? 'Susunan slot pakej' : 'Package slot mode'}
            className="grid grid-cols-2 gap-1 rounded-full border border-white/[0.08] bg-[#0B0B0D] p-1 sm:inline-flex"
          >
            {(
              [
                { key: 'sequential', label: bm ? 'Berturutan' : 'Back to back' },
                { key: 'separate', label: bm ? 'Waktu berbeza' : 'Separate' },
              ] as const
            ).map((opt) => {
              const selected = slotMode === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSlotMode(opt.key)}
                  className={`relative isolate rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:py-1 ${
                    selected ? 'text-white' : 'text-[#8E8E98] hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : `ops-pkg-pill-${pillId}`}
                      aria-hidden="true"
                      transition={transition}
                      className="absolute inset-0 -z-10 rounded-full bg-[#C2410C]"
                    />
                  )}
                  {opt.label}
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------------------
   02: Minimalist Seasonal Pricing + Voucher Preview
   --------------------------------------------------------------------------- */
const PricingViz: React.FC<{ bm: boolean; reducedMotion: boolean }> = ({
  bm,
  reducedMotion,
}) => {
  const [voucherApplied, setVoucherApplied] = useState(true);
  const transition = reducedMotion ? { duration: 0 } : { duration: 0.3, ease: MOTION_EASE };

  const tiers = [
    {
      label: bm ? 'Hari biasa' : 'Weekdays',
      sub: bm ? 'Isn hingga Kha' : 'Mon to Thu',
      price: 'RM 180',
      promo: false,
    },
    {
      label: bm ? 'Hujung minggu' : 'Weekends',
      sub: bm ? 'Jum hingga Aha' : 'Fri to Sun',
      price: 'RM 240',
      promo: false,
    },
    {
      label: bm ? 'Musim puncak' : 'Peak season',
      sub: bm ? 'Tarikh pilihan' : 'Selected dates',
      price: voucherApplied ? 'RM 210' : 'RM 240',
      basePrice: 'RM 240',
      promo: true,
    },
  ];

  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114] lg:min-h-[348px]">
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3.5 sm:px-6 sm:py-4">
        <span className="text-sm font-semibold text-[#F4F4F5]">Set Halaman Kampung</span>
        <span className="text-xs font-medium text-[#22C55E]">
          {bm ? 'Kadar automatik' : 'Dynamic rates'}
        </span>
      </div>

      {/* Clean horizontal rows on narrow phones, 3-up grid on sm+ */}
      <div className="flex flex-1 flex-col justify-center bg-[#0B0B0D] px-4 py-5 sm:px-7 sm:py-7">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
          {tiers.map((tier) => (
            <div
              key={tier.label}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 transition-colors duration-300 sm:flex-col sm:items-stretch sm:justify-between sm:p-4 ${
                tier.promo && voucherApplied
                  ? 'border-[#EA580C]/45 bg-[#111114]'
                  : 'border-white/[0.08] bg-[#111114]'
              }`}
            >
              <div>
                <p className="text-sm font-medium text-[#D4D4D8] sm:text-xs">{tier.label}</p>
                <p className="mt-0.5 text-xs text-[#71717A] sm:mt-1 sm:text-[11px]">{tier.sub}</p>
              </div>

              <div className="sm:mt-5">
                {tier.promo ? (
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={voucherApplied ? 'discounted' : 'regular'}
                      initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={transition}
                      className="flex items-baseline gap-2 tabular-nums sm:flex-col sm:gap-0.5"
                    >
                      {voucherApplied && (
                        <span className="text-xs text-[#71717A] line-through">
                          {tier.basePrice}
                        </span>
                      )}
                      <span
                        className={`text-base font-semibold sm:text-xl ${
                          voucherApplied ? 'text-[#FF8A5C]' : 'text-[#F4F4F5]'
                        }`}
                      >
                        {tier.price}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <span className="text-base font-semibold text-[#F4F4F5] tabular-nums sm:text-xl">
                    {tier.price}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/[0.08] px-4 py-3.5 sm:px-6 sm:py-4">
        <button
          type="button"
          aria-pressed={voucherApplied}
          onClick={() => setVoucherApplied((prev) => !prev)}
          className="flex w-full items-center justify-between gap-3 text-left text-xs"
        >
          <span className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="shrink-0 font-mono-v2 font-semibold text-[#FF8A5C]">RAYA26</span>
            <span className="truncate text-[#A1A1AA]">
              {bm ? 'Potongan RM 30 musim puncak' : 'RM 30 off peak season'}
            </span>
          </span>
          <span
            className={`shrink-0 rounded-full border px-3 py-1 font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              voucherApplied
                ? 'border-[#EA580C]/45 bg-[#EA580C]/15 text-[#FF8A5C]'
                : 'border-white/[0.1] bg-[#0B0B0D] text-[#A1A1AA] hover:text-white'
            }`}
          >
            {voucherApplied ? (bm ? 'Aktif' : 'Applied') : bm ? 'Pasang' : 'Apply'}
          </span>
        </button>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------------------
   03: Minimalist External Photo Link Storage + Email Delivery Preview
   --------------------------------------------------------------------------- */
const DeliveryViz: React.FC<{ bm: boolean; reducedMotion: boolean }> = ({
  bm,
  reducedMotion,
}) => {
  const pillId = useId();
  const [provider, setProvider] = useState<'drive' | 'photos'>('drive');
  const [emailSent, setEmailSent] = useState(true);
  const transition = reducedMotion ? { duration: 0 } : { duration: 0.3, ease: MOTION_EASE };

  const externalUrl =
    provider === 'drive'
      ? 'https://drive.google.com/drive/folders/aina841'
      : 'https://photos.app.goo.gl/aina841';

  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114] lg:min-h-[348px]">
      <div className="flex flex-col gap-3 border-b border-white/[0.08] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
        <div>
          <p className="text-sm font-semibold text-[#F4F4F5]">
            {bm ? 'Aina dan Keluarga' : 'Aina and Family'}
          </p>
          <p className="mt-0.5 text-xs text-[#8E8E98]">Booking SF 2026 841</p>
        </div>

        <LayoutGroup id={`ops-link-${pillId}`}>
          <div
            role="group"
            aria-label={bm ? 'Sumber link gambar luar' : 'External link provider'}
            className="grid grid-cols-2 gap-1 rounded-full border border-white/[0.08] bg-[#0B0B0D] p-1 sm:inline-flex"
          >
            {(
              [
                { key: 'drive', label: 'Google Drive' },
                { key: 'photos', label: 'Google Photos' },
              ] as const
            ).map((opt) => {
              const selected = provider === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setProvider(opt.key)}
                  className={`relative isolate rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:py-1 ${
                    selected ? 'text-white' : 'text-[#8E8E98] hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : `ops-link-pill-${pillId}`}
                      aria-hidden="true"
                      transition={transition}
                      className="absolute inset-0 -z-10 rounded-full bg-[#C2410C]"
                    />
                  )}
                  {opt.label}
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      <div className="flex flex-1 flex-col justify-center space-y-3 bg-[#0B0B0D] px-4 py-5 sm:px-7 sm:py-7">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#A1A1AA]">
            {bm ? 'Link luar disimpan' : 'External link saved'}
          </span>
          <span className="font-medium text-[#22C55E]">
            {bm ? 'Tersimpan' : 'Saved'}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.1] bg-[#111114] px-3.5 py-3 sm:px-4 sm:py-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={provider}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={transition}
              className="truncate font-mono-v2 text-xs text-[#F4F4F5] sm:text-sm"
            >
              {externalUrl}
            </motion.span>
          </AnimatePresence>
          <ArrowUpRightIcon size={15} className="shrink-0 text-[#8E8E98]" />
        </div>

        <p className="text-xs leading-relaxed text-[#71717A]">
          {bm
            ? 'Kekal dalam rekod pelanggan supaya tidak mudah tercicir.'
            : 'Stored inside the client booking record so links never get lost.'}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] px-4 py-3.5 text-xs sm:px-6 sm:py-4">
        <span className="truncate text-[#8E8E98]">aina@email.my</span>
        <button
          type="button"
          onClick={() => setEmailSent((prev) => !prev)}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.1] bg-[#0B0B0D] px-3 py-1 font-medium text-[#D4D4D8] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.2] hover:text-white active:scale-[0.98]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={emailSent ? 'sent' : 'ready'}
              initial={reducedMotion ? false : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
              transition={transition}
              className="inline-flex items-center gap-2"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  emailSent ? 'bg-[#22C55E]' : 'bg-[#FF8A5C]'
                }`}
              />
              {emailSent ? (bm ? 'Emel dihantar' : 'Email sent') : bm ? 'Hantar emel' : 'Send email'}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------------------
   04: Minimalist Account Credits, Referrals & Support Overview
   --------------------------------------------------------------------------- */
const SupportViz: React.FC<{ bm: boolean; reducedMotion: boolean }> = ({
  bm,
  reducedMotion,
}) => {
  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114] lg:min-h-[348px]">
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3.5 sm:px-6 sm:py-4">
        <span className="text-sm font-semibold text-[#F4F4F5]">
          {bm ? 'Ringkasan Office' : 'Office overview'}
        </span>
        <span className="text-xs font-medium text-[#22C55E]">
          {bm ? 'Aktif' : 'Active'}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center space-y-2.5 bg-[#0B0B0D] px-4 py-5 sm:space-y-3 sm:px-7 sm:py-6">
        <div className="rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-[#A1A1AA]">
              {bm ? 'Kredit WhatsApp' : 'WhatsApp credits'}
            </span>
            <span className="shrink-0 text-sm font-semibold text-[#F4F4F5] tabular-nums">
              {bm ? '420 kredit' : '420 credits'}
            </span>
          </div>
          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <motion.div
              initial={reducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 0.84 }}
              transition={
                reducedMotion ? { duration: 0 } : { duration: 0.6, delay: 0.1, ease: MOTION_EASE }
              }
              style={{ transformOrigin: 'left' }}
              className="h-full w-full rounded-full bg-[#EA580C]"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3">
          <span className="text-sm text-[#A1A1AA]">
            {bm ? 'Referral studio' : 'Studio referrals'}
          </span>
          <span className="shrink-0 text-sm font-semibold text-[#FF8A5C] tabular-nums">
            {bm ? '+30 hari percuma' : '+30 free days'}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3">
          <span className="text-sm text-[#A1A1AA]">Support ticket #SF104</span>
          <span className="shrink-0 text-sm font-medium text-[#22C55E]">
            {bm ? 'Dibalas team' : 'Replied'}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] px-4 py-3.5 text-xs sm:px-6 sm:py-4">
        <span className="text-[#8E8E98]">
          {bm ? 'Urus kredit & pertanyaan terus dari Office' : 'Manage credits and support in Office'}
        </span>
      </div>
    </div>
  );
};

export const V2OperationsGrid: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';
  const reducedMotion = Boolean(useReducedMotion());
  const stageId = useId();

  const trackRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 64px', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.min(0.9999, Math.max(0, latest));
    const nextIdx = Math.min(TOTAL_STEPS - 1, Math.floor(clamped * TOTAL_STEPS));
    setActiveIndex((prev) => {
      if (prev === nextIdx) return prev;
      setDirection(nextIdx > prev ? 1 : -1);
      return nextIdx;
    });
  });

  const handleSelectStep = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);

    const trackEl = trackRef.current;
    if (!trackEl || typeof window === 'undefined') {
      setActiveIndex(idx);
      return;
    }

    const stickyOffset = 64;
    const trackTop = window.scrollY + trackEl.getBoundingClientRect().top;
    const stickyHeight =
      stickyRef.current?.offsetHeight ?? Math.max(480, window.innerHeight - stickyOffset);
    const travel = Math.max(0, trackEl.offsetHeight - stickyHeight);
    const targetProgress =
      idx === 0 ? 0.04 : idx === TOTAL_STEPS - 1 ? 0.92 : (idx + 0.5) / TOTAL_STEPS;

    window.scrollTo({
      top: Math.max(0, trackTop - stickyOffset + travel * targetProgress),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const steps: StepMeta[] = [
    {
      id: 'packages',
      number: '01',
      tabLabel: bm ? 'Pakej' : 'Packages',
      title: bm
        ? 'Pakej ikut cara studio beroperasi.'
        : 'Packages for the way your studio works.',
      description: bm
        ? 'Tetapkan pilihan pakej untuk pelanggan yang menempah beberapa set atau durasi sesi dalam satu checkout.'
        : 'Set package options for clients booking multiple sets or session durations in one checkout.',
      bullets: bm
        ? [
            'Gabungkan beberapa set dalam satu pakej',
            'Pilih slot berturutan atau waktu berbeza',
            'Tetapkan durasi dan tempahan melalui pakej sahaja',
          ]
        : [
            'Combine multiple sets in one package',
            'Offer back to back or separate time slots',
            'Set durations and package only bookings',
          ],
    },
    {
      id: 'pricing',
      number: '02',
      tabLabel: bm ? 'Harga' : 'Pricing',
      title: bm ? 'Harga dan promosi ikut musim.' : 'Set prices and promotions by season.',
      description: bm
        ? 'Tetapkan kadar berbeza mengikut pakej, hari atau tarikh pilihan tanpa perlu ubah harga secara manual setiap minggu.'
        : 'Set different rates by package, day, or selected dates without manually editing prices every week.',
      bullets: bm
        ? [
            'Kadar hari biasa dan hujung minggu',
            'Harga musim puncak dan early bird',
            'Voucher diskaun serta referral ejen',
          ]
        : [
            'Weekday and weekend rate rules',
            'Special peak and early bird pricing',
            'Promo vouchers and agent referrals',
          ],
    },
    {
      id: 'delivery',
      number: '03',
      tabLabel: bm ? 'Hantar' : 'Delivery',
      title: bm ? 'Simpan & hantar link gambar.' : 'Save & share photo links.',
      description: bm
        ? 'Simpan link luar seperti Google Drive atau Google Photos terus pada booking pelanggan supaya tidak mudah tercicir.'
        : 'Save an external link such as Google Drive or Google Photos on the booking record so photos stay easy to find and send.',
      bullets: bm
        ? [
            'Simpan link Google Drive atau Photos pada rekod booking',
            'Tidak perlu cari semula link dalam chat lama',
            'Hantar terus ke emel pelanggan mengikut tetapan',
          ]
        : [
            'Store Google Drive or Photos links on the booking',
            'Keep client delivery links organized without searching old chats',
            'Send links directly to the client by email',
          ],
    },
    {
      id: 'support',
      number: '04',
      tabLabel: bm ? 'Bantuan' : 'Support',
      title: bm ? 'Urus akaun dan bantuan studio.' : 'Manage studio account and support.',
      description: bm
        ? 'Semak penggunaan kredit WhatsApp dan hantar pertanyaan terus kepada team melalui Office.'
        : 'Review WhatsApp credit usage and reach the team directly from your Office workspace.',
      bullets: bm
        ? [
            'Semak baki kredit peringatan WhatsApp',
            'Track ganjaran hari percuma referral studio',
            'Hantar support ticket dan semak maklum balas',
          ]
        : [
            'Check WhatsApp reminder credit balance',
            'Track studio referral reward days',
            'Send support tickets and view replies',
          ],
    },
  ];

  const activeStep = steps[activeIndex] ?? steps[0];

  const renderCardById = (id: string) => {
    if (id === 'packages') return <PackagesViz bm={bm} reducedMotion={reducedMotion} />;
    if (id === 'pricing') return <PricingViz bm={bm} reducedMotion={reducedMotion} />;
    if (id === 'delivery') return <DeliveryViz bm={bm} reducedMotion={reducedMotion} />;
    return <SupportViz bm={bm} reducedMotion={reducedMotion} />;
  };

  return (
    <section id="v2-features" className="bg-transparent py-16 md:py-24 lg:py-0">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Mobile / Tablet: centered header + simple clean vertical stack */}
        <div className="lg:hidden">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.55, ease: MOTION_EASE }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              {bm ? 'Setup ikut cara studio anda.' : 'Set up around your studio.'}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:mt-4 sm:text-base">
              {bm
                ? 'Tetapkan pakej, promosi, penghantaran gambar dan bantuan akaun mengikut keperluan studio.'
                : 'Set up packages, promotions, photo delivery, and account support for your studio.'}
            </p>
          </motion.div>

          <div className="mt-10 divide-y divide-white/[0.08]">
            {steps.map((step) => (
              <motion.div
                key={step.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={reducedMotion ? { duration: 0 } : { duration: 0.5, ease: MOTION_EASE }}
                className="space-y-5 py-8 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="text-xs font-semibold text-[#FF8A5C] tabular-nums">{step.number}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#F4F4F5] sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {step.description}
                  </p>
                </div>
                {renderCardById(step.id)}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Desktop: sticky scroll stage keeping heading and 1 active item centered together */}
        <div ref={trackRef} className="relative hidden h-[330vh] lg:block">
          <div
            ref={stickyRef}
            className="sticky top-16 flex min-h-[calc(100svh-4rem)] flex-col justify-center py-8"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.5, ease: MOTION_EASE }}
              className="mx-auto mb-7 max-w-3xl text-center"
            >
              <h2 className="text-3xl font-semibold tracking-tight text-[#F4F4F5] xl:text-4xl">
                {bm ? 'Setup ikut cara studio anda.' : 'Set up around your studio.'}
              </h2>
              <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] xl:text-base">
                {bm
                  ? 'Tetapkan pakej, promosi, penghantaran gambar dan bantuan akaun mengikut keperluan studio.'
                  : 'Set up packages, promotions, photo delivery, and account support for your studio.'}
              </p>
            </motion.div>

            <div className="mb-8">
              <div className="flex items-center justify-between gap-4">
                <LayoutGroup id={`ops-stage-${stageId}`}>
                  <div
                    role="tablist"
                    aria-label={bm ? 'Ciri operasi studio' : 'Studio setup features'}
                    className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#111114] p-1"
                  >
                    {steps.map((step, idx) => {
                      const selected = idx === activeIndex;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => handleSelectStep(idx)}
                          className={`relative isolate flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            selected ? 'text-white' : 'text-[#8E8E98] hover:text-white'
                          }`}
                        >
                          {selected && (
                            <motion.span
                              layoutId={reducedMotion ? undefined : `ops-stage-pill-${stageId}`}
                              aria-hidden="true"
                              transition={
                                reducedMotion
                                  ? { duration: 0 }
                                  : { duration: 0.35, ease: MOTION_EASE }
                              }
                              className="absolute inset-0 -z-10 rounded-full bg-[#C2410C]"
                            />
                          )}
                          <span
                            className={`tabular-nums ${
                              selected ? 'text-white/85' : 'text-[#71717A]'
                            }`}
                          >
                            {step.number}
                          </span>
                          <span>{step.tabLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </LayoutGroup>

                <span className="text-xs font-medium text-[#8E8E98] tabular-nums">
                  {activeStep.number} / 0{TOTAL_STEPS}
                </span>
              </div>

              <div aria-hidden="true" className="mt-4 h-px w-full overflow-hidden bg-white/[0.08]">
                <motion.div
                  style={{
                    scaleX: reducedMotion ? (activeIndex + 1) / TOTAL_STEPS : smoothProgress,
                    transformOrigin: 'left',
                  }}
                  className="h-full w-full bg-[#EA580C]"
                />
              </div>
            </div>

            <div role="tabpanel" className="relative flex items-center">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={activeStep.id}
                  custom={direction}
                  variants={reducedMotion ? reducedSlideVariants : slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="grid w-full grid-cols-12 items-center gap-12"
                >
                  <div className="col-span-5">
                    <p className="text-xs font-semibold text-[#FF8A5C] tabular-nums">
                      {activeStep.number}
                    </p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F4F5]">
                      {activeStep.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                      {activeStep.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {activeStep.bullets.map((bullet, idx) => (
                        <motion.li
                          key={bullet}
                          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : {
                                  duration: 0.36,
                                  delay: 0.06 + idx * 0.05,
                                  ease: MOTION_EASE,
                                }
                          }
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#D4D4D8]"
                        >
                          <CheckIcon size={16} className="mt-0.5 shrink-0 text-[#FF8A5C]" />
                          <span>{bullet}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: direction * 12, scale: 0.985 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: reducedMotion
                        ? { duration: 0 }
                        : { duration: 0.42, delay: 0.04, ease: MOTION_EASE },
                    }}
                    className="col-span-7"
                  >
                    {renderCardById(activeStep.id)}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
