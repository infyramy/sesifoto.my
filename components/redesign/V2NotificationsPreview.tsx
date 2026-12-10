import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import {
  Bell,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Info,
  Mail,
  MessageCircle,
  Send,
  Unlink,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V2Reveal } from './V2Reveal';
import receiptQrPassImg from '../../assets/receipt-qr-pass.jpg';

type ChannelKey = 'email' | 'whatsapp' | 'telegram' | 'calendar';

const AUTO_ADVANCE_MS = 5000;

interface NotificationChannel {
  key: ChannelKey;
  title: string;
  channelMeta: string;
  accordionDesc: string;
  badge: string;
}

export const V2NotificationsPreview: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';
  const reducedMotion = Boolean(useReducedMotion());

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [reminderEnabled, setReminderEnabled] = useState<boolean>(true);
  const [testSentToast, setTestSentToast] = useState<boolean>(false);

  const elapsedRef = useRef<number>(0);
  const lastFrameRef = useRef<number | null>(null);
  const testTimerRef = useRef<number | null>(null);
  const progress = useMotionValue<number>(reducedMotion ? 1 : 0);

  useEffect(() => {
    return () => {
      if (testTimerRef.current !== null) window.clearTimeout(testTimerRef.current);
    };
  }, []);

  const sectionCopy = bm
    ? {
        heading: 'Pelanggan dan team sentiasa dimaklumkan.',
        subtitle:
          'Setiap tempahan menghantar resit e-mel berserta pas QR, WhatsApp reminder 24 jam, notifikasi Telegram, dan sync ke Google Calendar.',
      }
    : {
        heading: 'Clients and team stay updated automatically.',
        subtitle:
          'Every confirmed booking sends an email receipt with QR pass, a 24 hour WhatsApp reminder, Telegram studio alerts, and Google Calendar sync.',
      };

  const channels: NotificationChannel[] = bm
    ? [
        {
          key: 'email',
          title: 'Resit & pas QR check-in',
          channelMeta: 'E-mel · Serta-merta',
          accordionDesc:
            'Sebaik bayaran disahkan, pelanggan terima resit lengkap berserta kod QR check-in untuk imbasan di kaunter studio.',
          badge: 'Deposit Disahkan',
        },
        {
          key: 'whatsapp',
          title: 'WhatsApp reminder pelanggan',
          channelMeta: 'WhatsApp · Automatik 24 jam',
          accordionDesc:
            'Aktifkan 24-Hour Reminder sekali sahaja dan pelanggan akan diingatkan sehari sebelum sesi fotografi mereka.',
          badge: '24-Hour Reminder',
        },
        {
          key: 'telegram',
          title: 'Makluman terus ke team studio',
          channelMeta: 'Telegram · Masa nyata',
          accordionDesc:
            'Pautkan akaun Telegram pasukan untuk menerima notifikasi serta-merta setiap kali tempahan baharu disahkan.',
          badge: 'Disambungkan',
        },
        {
          key: 'calendar',
          title: 'Sync Google Calendar',
          channelMeta: 'Kalendar · Segerak langsung',
          accordionDesc:
            'Pautkan Google Calendar studio supaya semua tempahan baharu terus muncul dalam jadual pasukan secara automatik.',
          badge: 'Sync Aktif',
        },
      ]
    : [
        {
          key: 'email',
          title: 'Receipt & QR arrival pass',
          channelMeta: 'Email · Instant',
          accordionDesc:
            'Once payment clears, clients receive their itemized receipt, balance details, and a check-in QR pass ready for arrival.',
          badge: 'Deposit Paid',
        },
        {
          key: 'whatsapp',
          title: 'Automated client reminder',
          channelMeta: 'WhatsApp · 24h before',
          accordionDesc:
            'Turn on 24-Hour Reminder once and every customer gets reminded a day before their scheduled session.',
          badge: '24-Hour Reminder',
        },
        {
          key: 'telegram',
          title: 'Instant studio owner alert',
          channelMeta: 'Telegram · Real time',
          accordionDesc:
            'Link your Telegram account to receive real-time alerts across owner and staff devices whenever bookings are made.',
          badge: 'Connected',
        },
        {
          key: 'calendar',
          title: 'Google Calendar live sync',
          channelMeta: 'Calendar · Auto sync',
          accordionDesc:
            'Connect Google Calendar once so every new confirmed booking appears automatically on your studio schedule.',
          badge: 'Synced',
        },
      ];

  // Single-loop 5s rAF timer starting cleanly at item 0 without waiting for scroll
  useEffect(() => {
    if (reducedMotion) {
      progress.set(1);
      return;
    }

    let rafId = 0;
    lastFrameRef.current = performance.now();

    const tick = (now: number) => {
      const prev = lastFrameRef.current ?? now;
      lastFrameRef.current = now;
      const delta = Math.min(100, Math.max(0, now - prev));

      if (!isPaused) {
        elapsedRef.current += delta;
        if (elapsedRef.current >= AUTO_ADVANCE_MS) {
          elapsedRef.current = 0;
          progress.set(0);
          setActiveIndex((idx) => (idx + 1) % channels.length);
        } else {
          progress.set(Math.min(1, Math.max(0, elapsedRef.current / AUTO_ADVANCE_MS)));
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [isPaused, reducedMotion, channels.length, progress]);

  const handleSelectChannel = (idx: number) => {
    elapsedRef.current = 0;
    progress.set(reducedMotion ? 1 : 0);
    setActiveIndex(idx);
  };

  const handleSendTestAlert = () => {
    setTestSentToast(true);
    if (testTimerRef.current !== null) window.clearTimeout(testTimerRef.current);
    testTimerRef.current = window.setTimeout(() => setTestSentToast(false), 1800);
  };

  const activeChannel = channels[activeIndex] ?? channels[0];

  const renderHeaderIcon = (key: ChannelKey) => {
    const cls = 'h-3.5 w-3.5 text-[#FF8A5C]';
    if (key === 'email') return <Mail className={cls} />;
    if (key === 'whatsapp') return <MessageCircle className={cls} />;
    if (key === 'telegram') return <Send className={cls} />;
    return <Calendar className="h-3.5 w-3.5 text-[#22C55E]" />;
  };

  return (
    <section
      id="v2-notifications"
      aria-labelledby="v2-notifications-heading"
      className="bg-transparent py-14 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Left-Aligned Header matching Reference */}
        <V2Reveal>
          <div className="max-w-2xl text-left">
            <h2
              id="v2-notifications-heading"
              className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl"
            >
              {sectionCopy.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {sectionCopy.subtitle}
            </p>
          </div>
        </V2Reveal>

        {/* Split Layout: Left Item Selector with Per-Item Timing Bar + Right Authentic Product Showcase */}
        <div className="mt-9 grid grid-cols-1 items-center gap-8 md:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Accordion Selector with Timing Indicator Directly Under Each Active Item Title */}
          <V2Reveal delayMs={40} className="lg:col-span-5">
            <div
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch') setIsPaused(true);
              }}
              onPointerLeave={() => setIsPaused(false)}
              className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]"
            >
              {channels.map((channel, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <div key={channel.key} className="py-4 sm:py-5">
                    <button
                      type="button"
                      aria-expanded={isSelected}
                      onClick={() => handleSelectChannel(idx)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580B]"
                    >
                      <span
                        className={`text-base tracking-tight transition-colors duration-200 sm:text-[17px] ${
                          isSelected
                            ? 'font-semibold text-white'
                            : 'font-medium text-[#D4D4D8] group-hover:text-white'
                        }`}
                      >
                        {channel.title}
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isSelected
                            ? 'rotate-90 text-[#FF8A5C]'
                            : 'text-[#71717A] group-hover:translate-x-0.5 group-hover:text-[#D4D4D8]'
                        }`}
                      />
                    </button>

                    {/* Thin horizontal timing indicator directly underneath the active item title */}
                    {isSelected && (
                      <div
                        aria-hidden="true"
                        className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.1]"
                      >
                        <motion.div
                          key={activeIndex}
                          className="h-full w-full bg-[#EA580B]"
                          style={{
                            scaleX: progress,
                            originX: 0,
                            transformOrigin: 'left center',
                          }}
                        />
                      </div>
                    )}

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          key="desc"
                          initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: reducedMotion ? 0 : 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-2.5 pr-4 text-sm leading-relaxed text-[#A1A1AA]">
                            {channel.accordionDesc}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </V2Reveal>

          {/* Right Panel: Real Sesifoto Product Screens Framed Inside Clean Warm Backdrop */}
          <V2Reveal delayMs={90} className="lg:col-span-7">
            <div
              className="rounded-2xl border border-white/[0.09] p-5 sm:p-7"
              style={{
                background:
                  'linear-gradient(145deg, #9A3412 0%, #C2410C 34%, #431407 78%, #16100E 100%)',
              }}
            >
              <div className="overflow-hidden rounded-xl border border-white/[0.12] bg-[#0B0C10] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                {/* Clean Top Context Strip */}
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#121318] px-4 py-2.5 sm:px-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#F4F4F5]">
                    {renderHeaderIcon(activeChannel.key)}
                    <span>{activeChannel.channelMeta}</span>
                  </div>
                  <span className="rounded-full border border-white/[0.12] bg-white/[0.04] px-2.5 py-0.5 font-mono-v2 text-[10px] font-medium text-[#D4D4D8]">
                    {activeChannel.badge}
                  </span>
                </div>

                {/* Focused Visual Surface Matching Uploaded Reference Screenshots 1–4 */}
                <div className="flex min-h-[360px] flex-col justify-center p-4 sm:min-h-[385px] sm:p-6">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeChannel.key}
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: reducedMotion ? 0 : 0.2 }}
                    >
                      {/* IMAGE 1: Actual Real Booking Receipt & Check-in QR Code Image */}
                      {activeChannel.key === 'email' && (
                        <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
                          <div className="flex justify-center sm:col-span-6">
                            <img
                              src={receiptQrPassImg}
                              alt={
                                bm
                                  ? 'Resit tempahan Sesifoto berserta kod QR check-in'
                                  : 'Sesifoto booking confirmation receipt with Check-in QR Code'
                              }
                              width={492}
                              height={878}
                              loading="lazy"
                              decoding="async"
                              className="h-[310px] w-auto rounded-xl border border-white/[0.1] object-contain shadow-[0_14px_38px_rgba(0,0,0,0.55)] sm:h-[340px]"
                            />
                          </div>

                          <div className="space-y-3.5 text-left sm:col-span-6">
                            <div>
                              <span className="font-mono-v2 text-[10.5px] uppercase tracking-wider text-[#FF8A5C]">
                                {bm ? 'Resit & Pas QR Automatik' : 'Automated Receipt & QR'}
                              </span>
                              <h3 className="mt-1 text-base font-semibold tracking-tight text-white">
                                {bm
                                  ? 'Dihantar terus selepas bayaran'
                                  : 'Issued instantly after payment'}
                              </h3>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                                {bm
                                  ? 'Pelanggan terima pautan resit penuh dengan jumlah deposit, baki di studio, dan kod QR untuk diimbas di kaunter.'
                                  : 'Clients receive their itemized booking receipt, balance summary, and a unique QR pass to check in at arrival.'}
                              </p>
                            </div>

                            <ul className="space-y-2 border-t border-white/[0.08] pt-3 text-xs text-[#D4D4D8]">
                              <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                                <span>{bm ? 'Ringkasan deposit & baki' : 'Deposit & balance summary'}</span>
                              </li>
                              <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                                <span>{bm ? 'Kod QR check-in pantas' : 'Scannable studio check-in QR'}</span>
                              </li>
                              <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                                <span>{bm ? 'Butiran sesi & lokasi studio' : 'Session time & studio details'}</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      )}

                      {/* IMAGE 2: Real 24-Hour Reminder Toggle Setting + Automated Outcome */}
                      {activeChannel.key === 'whatsapp' && (
                        <div className="space-y-4 py-2">
                          {/* Exact 24-Hour Reminder row from Image 2 */}
                          <div className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.09] bg-[#070709] px-5 py-4">
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold tracking-tight text-white sm:text-base">
                                {bm ? 'Peringatan 24 Jam' : '24-Hour Reminder'}
                              </h3>
                              <p className="mt-1 text-xs text-[#8E8E98] sm:text-sm">
                                {bm
                                  ? 'Ingatkan pelanggan 1 hari sebelum sesi mereka dijadualkan.'
                                  : 'Remind customers 1 day before their scheduled session.'}
                              </p>
                            </div>

                            <button
                              type="button"
                              role="switch"
                              aria-checked={reminderEnabled}
                              aria-label="Toggle 24-Hour Reminder"
                              onClick={() => setReminderEnabled((v) => !v)}
                              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580B] ${
                                reminderEnabled ? 'bg-[#EA580B]' : 'bg-zinc-700'
                              }`}
                            >
                              <span
                                className={`inline-block h-5 w-5 transform rounded-full bg-[#09090B] shadow-sm transition-transform duration-200 ${
                                  reminderEnabled ? 'translate-x-6' : 'translate-x-1'
                                }`}
                              />
                            </button>
                          </div>

                          {/* Connected Automated Message Dispatched when Toggle is Enabled */}
                          <div
                            className={`rounded-xl border px-4 py-3.5 transition-opacity duration-200 ${
                              reminderEnabled
                                ? 'border-emerald-500/25 bg-[#0F1B16] opacity-100'
                                : 'border-white/[0.07] bg-white/[0.02] opacity-55'
                            }`}
                          >
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-medium text-emerald-300">
                                {reminderEnabled
                                  ? bm
                                    ? 'Dijadualkan automatik 24 jam sebelum sesi'
                                    : 'Scheduled automatically 24h before session'
                                  : bm
                                  ? 'Peringatan automatik dimatikan'
                                  : 'Automated reminder paused'}
                              </span>
                              <span className="font-mono-v2 text-[10px] text-[#8E8E98]">
                                SF-000048
                              </span>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-[#D4D4D8]">
                              {bm
                                ? '“Hai Haqeem, sesi The Grand Heritage anda di Visual Diaries adalah esok jam 12:20 PM – 12:35 PM (8 pax).”'
                                : '“Hi Haqeem, reminder for The Grand Heritage at Visual Diaries tomorrow, 12:20 PM – 12:35 PM (8 pax).”'}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* IMAGE 3: Real Telegram Connection Status Screen */}
                      {activeChannel.key === 'telegram' && (
                        <div className="space-y-3">
                          <div>
                            <div className="flex items-center gap-2 text-sm font-semibold text-white">
                              <Send className="h-4 w-4 text-[#D4D4D8]" aria-hidden="true" />
                              <span>{bm ? 'Status Sambungan' : 'Connection Status'}</span>
                            </div>
                            <p className="mt-1 text-xs text-[#8E8E98]">
                              {bm
                                ? 'Pautkan akaun Telegram anda untuk terima notifikasi masa nyata apabila tempahan dibuat.'
                                : 'Link your Telegram account to receive real-time alerts when bookings are made.'}
                            </p>
                          </div>

                          {/* Emerald Connected Card matching Image 3 */}
                          <div className="flex items-center gap-3 rounded-xl border border-emerald-500/40 bg-[#071F12] px-4 py-3.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
                              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-emerald-400 sm:text-sm">
                                {bm ? 'Disambungkan' : 'Connected'}
                              </p>
                              <p className="text-[11.5px] text-emerald-400/90">
                                {bm
                                  ? 'Notifikasi akan dihantar ke peranti Telegram yang dipautkan.'
                                  : 'Notifications will be sent to your linked Telegram devices.'}
                              </p>
                            </div>
                          </div>

                          {/* Linked Devices Card matching Image 3 */}
                          <div className="rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                              <span>{bm ? 'Peranti dipautkan' : 'Linked devices'}</span>
                              <Info className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
                            </div>
                            <p className="mt-1.5 flex items-center gap-2 font-mono-v2 text-xs text-[#A1A1AA]">
                              <span aria-hidden="true">•</span>
                              <span>Chat ID: 3321594</span>
                            </p>
                          </div>

                          {/* Bottom Action Buttons matching Image 3 */}
                          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                            {testSentToast && (
                              <span className="mr-auto font-mono-v2 text-[11px] text-[#4ADE80]">
                                {bm ? 'Notifikasi ujian dihantar!' : 'Test alert sent to 3321594'}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#141417] px-3 py-1.5 text-xs font-medium text-[#E4E4E7]">
                              <Send className="h-3 w-3" />
                              <span>{bm ? 'Paut Peranti Lain' : 'Link Another Device'}</span>
                            </span>
                            <button
                              type="button"
                              onClick={handleSendTestAlert}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#141417] px-3 py-1.5 text-xs font-medium text-[#E4E4E7] transition-colors hover:border-white/[0.22] hover:text-white"
                            >
                              <Bell className="h-3 w-3" />
                              <span>{bm ? 'Hantar Ujian' : 'Send Test'}</span>
                            </button>
                            <span className="inline-flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium text-red-400">
                              <Unlink className="h-3 w-3" />
                              <span>{bm ? 'Putuskan' : 'Unlink'}</span>
                            </span>
                          </div>
                        </div>
                      )}

                      {/* IMAGE 4: Real Google Calendar Sync Settings Cards */}
                      {activeChannel.key === 'calendar' && (
                        <div className="space-y-3">
                          <div>
                            <h3 className="text-sm font-semibold text-white">
                              {bm ? 'Segerak Kalendar' : 'Calendar Sync'}
                            </h3>
                            <p className="mt-0.5 text-xs text-[#8E8E98]">
                              {bm
                                ? 'Sambungkan Google Calendar anda untuk menyegerakkan tempahan secara automatik'
                                : 'Connect your Google Calendar to automatically sync bookings'}
                            </p>
                          </div>

                          {/* Google Calendar Account Card matching Image 4 */}
                          <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06]">
                              <Calendar className="h-4 w-4 text-[#D4D4D8]" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-white sm:text-sm">
                                Google Calendar
                              </p>
                              <p className="truncate text-xs text-[#8E8E98]">
                                {bm
                                  ? 'Disambungkan ke infyraventures@gmail.com'
                                  : 'Connected to infyraventures@gmail.com'}
                              </p>
                            </div>
                          </div>

                          {/* Sync Information Card matching Image 4 */}
                          <div className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3">
                            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A1A1AA]" />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-white">
                                {bm ? 'Maklumat segerak' : 'Sync information'}
                              </p>
                              <p className="mt-0.5 text-[11.5px] leading-relaxed text-[#8E8E98]">
                                {bm
                                  ? 'Hanya tempahan yang dibuat selepas Google Calendar disambungkan akan disegerakkan secara automatik tanpa pertindihan.'
                                  : 'Only bookings made after Google Calendar is connected will sync. This prevents duplicates or accidental edits.'}
                              </p>
                            </div>
                          </div>

                          {/* Emerald Connected Card matching Image 4 */}
                          <div className="flex items-center gap-3 rounded-xl border border-emerald-500/40 bg-[#071F12] px-4 py-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
                              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-emerald-400">
                                {bm ? 'Disambungkan' : 'Connected'}
                              </p>
                              <p className="text-[11.5px] text-emerald-400/90">
                                {bm
                                  ? 'Google Calendar anda telah disegerakkan. Tempahan baharu muncul automatik.'
                                  : 'Your Google Calendar is synced. New bookings appear automatically.'}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </V2Reveal>
        </div>
      </div>
    </section>
  );
};
