import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V2Reveal } from './V2Reveal';
import { ArrowUpRightIcon } from './Icons';

// Set your public Uptime Kuma status page URL here when ready to expose a direct link
const UPTIME_STATUS_URL: string | null = null;

type ItemPhase = 'idle' | 'loading' | 'success';

interface UptimePillar {
  id: string;
  windowLabel: string;
  title: string;
  detail: string;
  hours: number[];
}

interface TrafficStepConfig {
  id: string;
  initialDelayMs: number;
  loadingMs: number;
  successMs: number;
  idleMs: number;
}

const HOURS_24 = Array.from({ length: 24 }, (_, i) => i);

const TRAFFIC_CONFIG: TrafficStepConfig[] = [
  {
    id: 'hold',
    initialDelayMs: 200,
    loadingMs: 1100,
    successMs: 2600,
    idleMs: 1300,
  },
  {
    id: 'route',
    initialDelayMs: 750,
    loadingMs: 1300,
    successMs: 2500,
    idleMs: 1450,
  },
  {
    id: 'verify',
    initialDelayMs: 1300,
    loadingMs: 1550,
    successMs: 2800,
    idleMs: 1200,
  },
  {
    id: 'issue',
    initialDelayMs: 1850,
    loadingMs: 1200,
    successMs: 2600,
    idleMs: 1400,
  },
];

export const V2ReliabilitySection: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';
  const reducedMotion = Boolean(useReducedMotion());

  // Left panel: 24/7 Studio Availability Timeline state
  const [hoveredPillarIdx, setHoveredPillarIdx] = useState<number | null>(null);
  const [scanHour, setScanHour] = useState<number>(21);
  const lockTapTimerRef = useRef<number | null>(null);

  // Right panel: Lock Slot heading hover state + staggered repeating item loops
  const [lockHovered, setLockHovered] = useState(false);
  const [lockTapped, setLockTapped] = useState(false);
  const [inspectedStep, setInspectedStep] = useState<number | null>(null);
  const [cycleSeed, setCycleSeed] = useState(0);
  const [itemPhases, setItemPhases] = useState<ItemPhase[]>(() =>
    reducedMotion ? ['success', 'success', 'success', 'success'] : ['idle', 'idle', 'idle', 'idle']
  );

  // Cleanup one-shot timers on unmount
  useEffect(() => {
    return () => {
      if (lockTapTimerRef.current !== null) {
        window.clearTimeout(lockTapTimerRef.current);
      }
    };
  }, []);

  // Subtle continuous 24h availability scan indicator (pauses cleanly when hovering a pillar or reduced motion)
  useEffect(() => {
    if (reducedMotion || hoveredPillarIdx !== null) return;
    const interval = window.setInterval(() => {
      setScanHour((prev) => (prev + 1) % 24);
    }, 650);
    return () => window.clearInterval(interval);
  }, [reducedMotion, hoveredPillarIdx]);

  // Independent continuous sequence per item: idle -> loading -> success -> hold -> idle cooldown -> repeat
  useEffect(() => {
    if (reducedMotion) {
      setItemPhases(['success', 'success', 'success', 'success']);
      return;
    }

    let cancelled = false;
    const timers: number[] = [];

    setItemPhases(['idle', 'idle', 'idle', 'idle']);

    const scheduleItem = (idx: number, delayBeforeLoading: number) => {
      const cfg = TRAFFIC_CONFIG[idx];

      const t1 = window.setTimeout(() => {
        if (cancelled) return;
        setItemPhases((prev) => {
          const next = [...prev];
          next[idx] = 'loading';
          return next;
        });

        const t2 = window.setTimeout(() => {
          if (cancelled) return;
          setItemPhases((prev) => {
            const next = [...prev];
            next[idx] = 'success';
            return next;
          });

          const t3 = window.setTimeout(() => {
            if (cancelled) return;
            setItemPhases((prev) => {
              const next = [...prev];
              next[idx] = 'idle';
              return next;
            });

            scheduleItem(idx, cfg.idleMs);
          }, cfg.successMs);

          timers.push(t3);
        }, cfg.loadingMs);

        timers.push(t2);
      }, delayBeforeLoading);

      timers.push(t1);
    };

    TRAFFIC_CONFIG.forEach((cfg, idx) => {
      scheduleItem(idx, cfg.initialDelayMs);
    });

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [reducedMotion, cycleSeed]);

  const uptimePillars: UptimePillar[] = bm
    ? [
        {
          id: 'daytime',
          windowLabel: '9 AM – 6 PM',
          title: 'Laman tempahan sentiasa laju',
          detail: 'Pelanggan siang & walk-in tempah tanpa gangguan.',
          hours: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
        },
        {
          id: 'rush',
          windowLabel: '8 PM – 12 AM',
          title: 'Kekal stabil semasa lonjakan Raya',
          detail: '100+ pelanggan layari slot serentak tanpa ralat.',
          hours: [19, 20, 21, 22, 23, 0],
        },
        {
          id: 'overnight',
          windowLabel: '1 AM – 8 AM',
          title: 'Bayaran & resit jalan 24 jam',
          detail: 'Tempahan & FPX terus disahkan walau studio tutup.',
          hours: [1, 2, 3, 4, 5, 6, 7, 8],
        },
      ]
    : [
        {
          id: 'daytime',
          windowLabel: '9 AM – 6 PM',
          title: 'Booking links stay fast all day',
          detail: 'Clients pick sets & check out without slowdowns.',
          hours: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
        },
        {
          id: 'rush',
          windowLabel: '8 PM – 12 AM',
          title: 'Zero crashes on Raya launch drops',
          detail: 'Handles 100+ clients browsing open slots together.',
          hours: [19, 20, 21, 22, 23, 0],
        },
        {
          id: 'overnight',
          windowLabel: '1 AM – 8 AM',
          title: 'Checkout & FPX stay live overnight',
          detail: 'Bookings confirm automatically while your team rests.',
          hours: [1, 2, 3, 4, 5, 6, 7, 8],
        },
      ];

  const trafficCopy = bm
    ? [
        {
          step: 'Pegang Slot',
          outcome: 'Slot 10:00 AM dipegang serta-merta',
          liveLine: 'Checkout aktif · Slot 10:00 AM dipegang untuk pelanggan pertama',
        },
        {
          step: 'Agih Trafik',
          outcome: 'Pelawat lain ditunjuk slot 10:30 AM',
          liveLine: 'Trafik serentak · Pelawat lain diarahkan ke slot kosong (0 pertindihan)',
        },
        {
          step: 'Sahkan CHIP',
          outcome: 'Bayaran disahkan & slot dikunci kekal',
          liveLine: 'Webhook CHIP #9421 · Slot 10:00 AM dikunci automatik',
        },
        {
          step: 'Pas QR',
          outcome: 'Resit & pas check-in dihantar terus',
          liveLine: 'Selesai · Resit PDF & pas masuk QR dihantar dalam <2s',
        },
      ]
    : [
        {
          step: 'Hold Slot',
          outcome: 'Client starts checkout — 10:00 AM held',
          liveLine: 'Active checkout · 10:00 AM held immediately for first client',
        },
        {
          step: 'Route Traffic',
          outcome: 'Other visitors guided to 10:30 AM open slots',
          liveLine: 'Concurrent load · Other visitors guided cleanly to open slots',
        },
        {
          step: 'Verify CHIP',
          outcome: 'Payment verified & slot locked permanently',
          liveLine: 'CHIP webhook #9421 · Slot locked automatically with 0 conflicts',
        },
        {
          step: 'Issue Pass',
          outcome: 'Receipt & QR pass dispatched automatically',
          liveLine: 'Complete · Receipt & QR check-in pass sent instantly',
        },
      ];

  const handleLockClick = () => {
    setLockTapped(true);
    setCycleSeed((s) => s + 1);
    if (lockTapTimerRef.current !== null) window.clearTimeout(lockTapTimerRef.current);
    lockTapTimerRef.current = window.setTimeout(() => setLockTapped(false), 900);
  };

  const activePillar = hoveredPillarIdx !== null ? uptimePillars[hoveredPillarIdx] : null;

  // Pick bottom status readout cleanly (hovered step takes priority, otherwise latest active/completed step)
  const latestSuccessIdx = itemPhases.lastIndexOf('success');
  const activeLoadingIdx = itemPhases.indexOf('loading');
  const readoutIdx =
    inspectedStep !== null
      ? inspectedStep
      : latestSuccessIdx !== -1
      ? latestSuccessIdx
      : activeLoadingIdx !== -1
      ? activeLoadingIdx
      : 0;
  const readoutCopy = trafficCopy[readoutIdx] ?? trafficCopy[0];
  const isLockEngaged = lockHovered || lockTapped;

  return (
    <section
      id="v2-reliability"
      aria-labelledby="v2-reliability-heading"
      className="bg-transparent py-14 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="v2-reliability-heading"
              className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl md:text-[42px]"
            >
              {bm ? 'Dibina untuk waktu puncak.' : 'Built for peak season rush.'}
            </h2>
          </div>
        </V2Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:mt-11 lg:grid-cols-2">
          {/* Left Panel: At-a-glance 24/7 Booking Availability Visualization */}
          <V2Reveal delayMs={40}>
            <div className="relative flex h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141416] sm:h-[430px]">
              <div className="relative z-10 flex items-start justify-between gap-4 px-6 pt-6 sm:px-8 sm:pt-7">
                <p className="text-base font-normal leading-snug tracking-tight text-[#A1A1AA] sm:text-lg">
                  {bm
                    ? 'Pelanggan boleh tempah bila-bila masa — siang, malam, atau waktu puncak.'
                    : 'Clients can book anytime — morning, midnight, or peak rush.'}
                </p>
                {UPTIME_STATUS_URL && (
                  <a
                    href={UPTIME_STATUS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-white"
                  >
                    <span>{bm ? 'Status' : 'Live status'}</span>
                    <ArrowUpRightIcon size={12} className="sf-arrow-diag" />
                  </a>
                )}
              </div>

              {/* Bottom-Anchored Live Availability Window */}
              <div className="relative z-10 mx-auto mt-auto w-[88%] max-w-[440px] overflow-hidden rounded-t-xl border border-b-0 border-white/[0.1] bg-[#0B0C10] shadow-[0_-14px_38px_rgba(0,0,0,0.48)]">
                {/* Availability Top Bar */}
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#121318] px-4 py-2.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#D4D4D8]">
                    <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
                      {!reducedMotion && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-60" />
                      )}
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
                    </span>
                    <span>{bm ? 'Aktif 24/7 · Tanpa henti' : '24/7 Booking Availability'}</span>
                  </div>
                  <span className="font-mono-v2 text-[10.5px] font-semibold text-[#4ADE80] tabular-nums">
                    {bm ? '99.98% aktif' : '99.98% uptime'}
                  </span>
                </div>

                <div className="px-4 py-3.5 sm:px-5 sm:py-4">
                  {/* Continuous 24-Hour Availability Strip */}
                  <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2.5">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-medium text-[#D4D4D8]">
                        {bm ? 'Rekod operasi 24 jam penuh' : 'Continuous 24-hour booking access'}
                      </span>
                      <span className="font-mono-v2 text-[#4ADE80]">
                        {bm ? '0 minit gangguan' : '0 downtime gaps'}
                      </span>
                    </div>

                    <div className="mt-2 flex items-center gap-[3px]" aria-label="24-hour continuous availability">
                      {HOURS_24.map((hour) => {
                        const isHighlighted = activePillar
                          ? activePillar.hours.includes(hour)
                          : hour === scanHour || hour === (scanHour + 1) % 24;
                        return (
                          <span
                            key={hour}
                            className={`flex-1 rounded-[2px] transition-all duration-200 ${
                              isHighlighted
                                ? 'h-4 bg-[#4ADE80]'
                                : 'h-3 bg-[#22C55E]/55'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <div className="mt-1.5 flex items-center justify-between font-mono-v2 text-[9px] text-[#71717A]">
                      <span>12 AM</span>
                      <span>6 AM</span>
                      <span>12 PM</span>
                      <span>6 PM</span>
                      <span>11 PM</span>
                    </div>
                  </div>

                  {/* Simultaneous Plain-Language Booking Guarantees */}
                  <div className="mt-2.5 space-y-1">
                    {uptimePillars.map((pillar, pIdx) => {
                      const isHovered = hoveredPillarIdx === pIdx;
                      return (
                        <button
                          key={pillar.id}
                          type="button"
                          onPointerEnter={(e) => {
                            if (e.pointerType !== 'touch') setHoveredPillarIdx(pIdx);
                          }}
                          onPointerLeave={() =>
                            setHoveredPillarIdx((curr) => (curr === pIdx ? null : curr))
                          }
                          onClick={() =>
                            setHoveredPillarIdx((curr) => (curr === pIdx ? null : pIdx))
                          }
                          className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-md px-2.5 py-1.5 text-left transition-colors ${
                            isHovered ? 'bg-white/[0.05]' : 'hover:bg-white/[0.025]'
                          }`}
                        >
                          <div className="flex min-w-0 items-start gap-2">
                            <span
                              aria-hidden="true"
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                                isHovered ? 'bg-[#4ADE80]' : 'bg-[#22C55E]'
                              }`}
                            />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium text-[#F4F4F5]">
                                {pillar.title}
                              </p>
                              <p className="truncate text-[10.5px] text-[#8E8E98]">
                                {pillar.detail}
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 font-mono-v2 text-[9.5px] text-[#71717A] tabular-nums">
                            {pillar.windowLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </V2Reveal>

          {/* Right Panel: Live Checkout Processing & Lock Slot Hover Interaction */}
          <V2Reveal delayMs={90}>
            <div
              className="relative flex h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] sm:h-[430px]"
              style={{
                background:
                  'linear-gradient(155deg, #2B130B 0%, #6D260C 38%, #1B1210 76%, #111114 100%)',
              }}
            >
              {/* Lock Slot Heading with Purposeful Shackle-Snap Hover Animation */}
              <div className="relative z-10 flex flex-wrap items-center gap-2 px-6 pt-6 text-base font-normal tracking-tight text-white/90 sm:px-8 sm:pt-7 sm:text-lg">
                <span>Sesifoto</span>
                <button
                  type="button"
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'touch') setLockHovered(true);
                  }}
                  onPointerLeave={() => setLockHovered(false)}
                  onFocus={() => setLockHovered(true)}
                  onBlur={() => setLockHovered(false)}
                  onClick={handleLockClick}
                  className={`relative inline-flex cursor-pointer items-center gap-1.5 overflow-hidden rounded-full border px-3 py-0.5 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                    isLockEngaged
                      ? 'border-[#4ADE80]/55 bg-[#0B0C10]/85 text-white shadow-[0_0_0_1px_rgba(74,222,128,0.2)]'
                      : 'border-white/25 bg-black/35 text-white/95 backdrop-blur-sm hover:border-white/40'
                  }`}
                >
                  {/* Custom SVG Padlock whose shackle cleanly locks shut on hover */}
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 overflow-visible"
                  >
                    <motion.path
                      d="M5 7V4.75a3 3 0 0 1 6 0V7"
                      stroke={isLockEngaged ? '#4ADE80' : '#FF8A5C'}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      style={{ transformOrigin: '11px 7px' }}
                      animate={{
                        y: reducedMotion ? 0 : isLockEngaged ? 0 : -1.5,
                        rotate: reducedMotion ? 0 : isLockEngaged ? 0 : -11,
                      }}
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 460, damping: 30, mass: 0.55 }
                      }
                    />
                    <rect
                      x="3"
                      y="7"
                      width="10"
                      height="6.75"
                      rx="1.8"
                      stroke={isLockEngaged ? '#4ADE80' : '#FF8A5C'}
                      strokeWidth="1.5"
                      fill={isLockEngaged ? 'rgba(74,222,128,0.16)' : 'rgba(255,138,92,0.12)'}
                    />
                    <circle
                      cx="8"
                      cy="10.35"
                      r="0.95"
                      fill={isLockEngaged ? '#4ADE80' : '#FF8A5C'}
                    />
                  </svg>
                  <span>{bm ? 'kunci slot' : 'locks slots'}</span>
                </button>
                <span>{bm ? 'secara automatik.' : 'automatically.'}</span>
              </div>

              {/* Floating Dark Guard Window */}
              <div className="relative z-10 mx-auto mt-auto w-[88%] max-w-[440px] overflow-hidden rounded-t-xl border border-b-0 border-white/[0.12] bg-[#0B0C10] shadow-[0_-14px_40px_rgba(0,0,0,0.6)]">
                {/* Quiet Window Bar */}
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#121318] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white p-[2px]">
                      <img
                        src="/img/Asset 2.png"
                        alt="Sesifoto"
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <span className="text-xs font-medium text-[#D4D4D8]">
                      {bm ? 'Trafik Puncak Raya' : 'Peak Traffic Guard'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCycleSeed((s) => s + 1)}
                    aria-label={bm ? 'Ulang aliran' : 'Restart flow'}
                    className="inline-flex cursor-pointer items-center gap-1 text-[10.5px] text-[#71717A] transition-colors hover:text-[#D4D4D8]"
                  >
                    <RotateCcw className="h-2.5 w-2.5" />
                    <span>{bm ? 'Ulang' : 'Replay'}</span>
                  </button>
                </div>

                {/* Task Rows with Idle -> Spinner -> Green Dot Repeating Loop */}
                <div className="px-5 py-4 sm:py-5">
                  <div className="space-y-1.5">
                    {trafficCopy.map((row, idx) => {
                      const phase = itemPhases[idx] ?? 'idle';
                      const isInspected = inspectedStep === idx;
                      return (
                        <button
                          key={TRAFFIC_CONFIG[idx].id}
                          type="button"
                          onPointerEnter={(e) => {
                            if (e.pointerType !== 'touch') setInspectedStep(idx);
                          }}
                          onPointerLeave={() =>
                            setInspectedStep((curr) => (curr === idx ? null : curr))
                          }
                          onClick={() =>
                            setInspectedStep((curr) => (curr === idx ? null : idx))
                          }
                          className={`flex w-full cursor-pointer items-center gap-2.5 rounded-md px-2 py-1 text-left transition-colors duration-150 ${
                            isInspected ? 'bg-white/[0.05]' : 'hover:bg-white/[0.025]'
                          }`}
                        >
                          {/* Fixed-footprint status slot: idle dot <-> loading spinner <-> green success dot */}
                          <span className="flex h-3 w-3 shrink-0 items-center justify-center">
                            <AnimatePresence mode="wait" initial={false}>
                              {phase === 'loading' ? (
                                <motion.span
                                  key="loading"
                                  aria-label="Processing"
                                  initial={reducedMotion ? false : { opacity: 0, scale: 0.7 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.7 }}
                                  transition={{ duration: reducedMotion ? 0 : 0.14 }}
                                  className="h-2.5 w-2.5 animate-spin rounded-full border-[1.5px] border-white/20 border-t-[#FF8A5C]"
                                />
                              ) : phase === 'success' ? (
                                <motion.span
                                  key="success"
                                  aria-label="Completed"
                                  initial={reducedMotion ? false : { opacity: 0, scale: 0.65 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.65 }}
                                  transition={{ duration: reducedMotion ? 0 : 0.16 }}
                                  className="h-1.5 w-1.5 rounded-full bg-[#22C55E]"
                                />
                              ) : (
                                <motion.span
                                  key="idle"
                                  aria-label="Waiting"
                                  initial={reducedMotion ? false : { opacity: 0, scale: 0.85 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                                  transition={{ duration: reducedMotion ? 0 : 0.14 }}
                                  className="h-1.5 w-1.5 rounded-full bg-[#52525B]"
                                />
                              )}
                            </AnimatePresence>
                          </span>

                          <span
                            className={`shrink-0 text-xs font-medium transition-colors duration-200 ${
                              phase === 'idle' ? 'text-[#A1A1AA]' : 'text-[#F4F4F5]'
                            }`}
                          >
                            {row.step}
                          </span>
                          <span
                            className={`min-w-0 truncate text-xs transition-colors duration-200 ${
                              phase === 'success'
                                ? 'text-[#D4D4D8]'
                                : phase === 'loading'
                                ? 'text-[#A1A1AA]'
                                : 'text-[#71717A]'
                            }`}
                          >
                            {row.outcome}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Calm Bottom Readout */}
                  <div className="mt-3.5 border-t border-white/[0.07] pt-3">
                    <p className="font-mono-v2 truncate text-[10.5px] text-[#FF8A5C]">
                      {readoutCopy.liveLine}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                      {bm
                        ? 'Apabila ramai pelanggan menekan bayar pada masa yang sama, setiap slot dipegang serta-merta supaya tiada double booking.'
                        : 'When Raya slots open and many clients check out together, every chosen slot is held immediately so two clients never book the same time.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </V2Reveal>
        </div>
      </div>
    </section>
  );
};
