import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V2Reveal } from './V2Reveal';

interface HorizontalBlurImageProps {
  src: string;
  alt: string;
}

const BentoBlurImageHorizontal: React.FC<HorizontalBlurImageProps> = ({ src, alt }) => (
  <div className="relative h-36 w-full shrink-0 overflow-hidden bg-[#111114] sm:h-full sm:min-h-[240px] sm:w-[44%]">
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-center"
    />
    {/* Mobile bottom progressive blur-fade */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#111114] via-[#111114]/85 to-transparent backdrop-blur-[3px] sm:hidden"
      style={{
        maskImage: 'linear-gradient(to top, black 35%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to top, black 35%, transparent 100%)',
      }}
    />
    {/* Desktop/tablet left progressive blur-fade */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-[#111114] via-[#111114]/85 to-transparent backdrop-blur-[3px] sm:block"
      style={{
        maskImage: 'linear-gradient(to right, black 35%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, black 35%, transparent 100%)',
      }}
    />
  </div>
);

const BentoBlurImageTop: React.FC<HorizontalBlurImageProps> = ({ src, alt }) => (
  <div className="relative h-36 w-full overflow-hidden bg-[#111114] sm:h-40">
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-center"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#111114] via-[#111114]/85 to-transparent backdrop-blur-[3px]"
      style={{
        maskImage: 'linear-gradient(to top, black 35%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to top, black 35%, transparent 100%)',
      }}
    />
  </div>
);

export const V2NotificationsPreview: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';

  const copy = bm
    ? {
        heading: 'Pelanggan dan team sentiasa dimaklumkan.',
        subtitle:
          'Setiap tempahan menghantar resit e-mel berserta pas QR, WhatsApp reminder 24 jam, notifikasi Telegram, dan sync ke Google Calendar.',
        email: {
          image: '/media/features/cards/automatic-receipt.webp',
          imageAlt: 'Ilustrasi resit automatik dan pas QR check-in',
          channel: 'E-mel · Serta-merta',
          title: 'Resit & pas QR check-in',
          heading: 'Tempahan Disahkan · SF-2026-841',
          body: 'Set Halaman Kampung · Sabtu, 10:00 AM. Bayaran RM 280.00 melalui FPX diterima berserta pas QR untuk imbasan di kaunter.',
          tag: 'FPX Disahkan',
        },
        whatsapp: {
          image: '/media/features/cards/whatsapp-automation.webp',
          imageAlt: 'Ilustrasi peringatan WhatsApp automatik 24 jam sebelum sesi',
          channel: 'WhatsApp · 24 jam sebelum',
          title: 'WhatsApp reminder pelanggan',
          heading: 'Hai Aina, sesi foto anda esok jam 10:00 AM',
          body: 'Sila tiba 10 minit awal dan tunjukkan pas QR anda di kaunter studio untuk check-in pantas.',
        },
        telegram: {
          image: '/media/features/cards/telegram-notification.webp',
          imageAlt: 'Ilustrasi notifikasi Telegram terus kepada pemilik studio',
          channel: 'Telegram · Masa nyata',
          title: 'Makluman terus ke team studio',
          heading: 'Tempahan Baharu · RM 280.00',
          body: 'Aina dan Keluarga telah mengesahkan slot Set Halaman Kampung (10:00 AM) melalui CHIP. Tak perlu semak resit manual.',
        },
        calendar: {
          image: '/media/features/cards/google-calendar.webp',
          imageAlt: 'Ilustrasi sync dua hala ke Google Calendar studio',
          channel: 'Kalendar · Dua hala',
          title: 'Sync Google Calendar',
          body: 'Slot yang disahkan terus masuk jadual kalendar pasukan supaya photographer dan admin sentiasa nampak jadual terkini.',
          rows: [
            { label: 'Tempahan sah', state: 'Terus masuk jadual' },
            { label: 'Perubahan tarikh', state: 'Kemas kini masa nyata' },
            { label: 'Notifikasi pasukan', state: 'Percuma di Telegram' },
          ],
        },
      }
    : {
        heading: 'Clients and team stay updated automatically.',
        subtitle:
          'Every confirmed booking sends an email receipt with QR pass, a 24 hour WhatsApp reminder, Telegram studio alerts, and Google Calendar sync.',
        email: {
          image: '/media/features/cards/automatic-receipt.webp',
          imageAlt: 'Automated email receipt and QR check-in diagram',
          channel: 'Email · Instant',
          title: 'Receipt & QR arrival pass',
          heading: 'Booking Confirmed · SF-2026-841',
          body: 'Set Halaman Kampung · Sat, 10:00 AM. RM 280.00 paid via FPX with a scannable QR reception pass attached.',
          tag: 'FPX Verified',
        },
        whatsapp: {
          image: '/media/features/cards/whatsapp-automation.webp',
          imageAlt: 'Automated 24 hour WhatsApp reminder flow diagram',
          channel: 'WhatsApp · 24h before',
          title: 'Automated client reminder',
          heading: 'Hi Aina, your shoot is tomorrow at 10:00 AM',
          body: 'Please arrive 10 minutes early and show your QR pass at the studio counter for quick check-in.',
        },
        telegram: {
          image: '/media/features/cards/telegram-notification.webp',
          imageAlt: 'Real time Telegram studio booking notification diagram',
          channel: 'Telegram · Real time',
          title: 'Instant studio owner alert',
          heading: 'New Paid Booking · RM 280.00',
          body: 'Aina and Family locked Set Halaman Kampung (10:00 AM) via CHIP. No manual receipt checking needed.',
        },
        calendar: {
          image: '/media/features/cards/google-calendar.webp',
          imageAlt: 'Two way Google Calendar studio sync diagram',
          channel: 'Calendar · Two-way',
          title: 'Google Calendar live sync',
          body: 'Confirmed sessions push straight into your studio calendar so photographers and counter staff work off the same schedule.',
          rows: [
            { label: 'Confirmed bookings', state: 'Added automatically' },
            { label: 'Rescheduled slots', state: 'Synced in real time' },
            { label: 'Owner & crew alerts', state: 'Free via Telegram' },
          ],
        },
      };

  return (
    <section
      id="v2-notifications"
      aria-labelledby="v2-notifications-heading"
      className="bg-transparent py-14 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="v2-notifications-heading"
              className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl"
            >
              {copy.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:mt-4 sm:text-base">
              {copy.subtitle}
            </p>
          </div>
        </V2Reveal>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {/* Card 1 (Row 1 Left · 7 cols): Email Receipt & QR Pass */}
          <V2Reveal delayMs={40} className="h-full md:col-span-2 lg:col-span-7">
            <article className="flex h-full flex-col-reverse overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114] sm:flex-row">
              <div className="relative z-10 -mt-3 flex flex-1 flex-col justify-between p-5 pt-0 sm:mt-0 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono-v2 text-[11px] font-medium text-[#FF8A5C]">
                      {copy.email.channel}
                    </p>
                    <span className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
                      {copy.email.tag}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#F4F4F5] sm:text-xl">
                    {copy.email.title}
                  </h3>
                </div>

                <div className="mt-5 border-t border-white/[0.08] pt-4">
                  <p className="text-[13px] font-medium text-white">{copy.email.heading}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#A1A1AA]">{copy.email.body}</p>
                </div>
              </div>

              <BentoBlurImageHorizontal src={copy.email.image} alt={copy.email.imageAlt} />
            </article>
          </V2Reveal>

          {/* Card 2 (Row 1 Right · 5 cols): 24h WhatsApp Reminder */}
          <V2Reveal delayMs={90} className="h-full md:col-span-1 lg:col-span-5">
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114]">
              <BentoBlurImageTop src={copy.whatsapp.image} alt={copy.whatsapp.imageAlt} />

              <div className="relative z-10 -mt-3 flex flex-1 flex-col justify-between p-5 pt-0">
                <div>
                  <p className="font-mono-v2 text-[11px] font-medium text-[#FF8A5C]">
                    {copy.whatsapp.channel}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold tracking-tight text-[#F4F4F5] sm:text-lg">
                    {copy.whatsapp.title}
                  </h3>
                </div>

                <div className="mt-4 border-t border-white/[0.08] pt-3.5">
                  <p className="text-[13px] font-medium text-white">{copy.whatsapp.heading}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {copy.whatsapp.body}
                  </p>
                </div>
              </div>
            </article>
          </V2Reveal>

          {/* Card 3 (Row 2 Left · 5 cols): Instant Telegram Studio Alert */}
          <V2Reveal delayMs={120} className="h-full md:col-span-1 lg:col-span-5">
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114]">
              <BentoBlurImageTop src={copy.telegram.image} alt={copy.telegram.imageAlt} />

              <div className="relative z-10 -mt-3 flex flex-1 flex-col justify-between p-5 pt-0">
                <div>
                  <p className="font-mono-v2 text-[11px] font-medium text-[#FF8A5C]">
                    {copy.telegram.channel}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold tracking-tight text-[#F4F4F5] sm:text-lg">
                    {copy.telegram.title}
                  </h3>
                </div>

                <div className="mt-4 border-t border-white/[0.08] pt-3.5">
                  <p className="text-[13px] font-medium text-white">{copy.telegram.heading}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {copy.telegram.body}
                  </p>
                </div>
              </div>
            </article>
          </V2Reveal>

          {/* Card 4 (Row 2 Right · 7 cols): Google Calendar Two-Way Sync */}
          <V2Reveal delayMs={160} className="h-full md:col-span-2 lg:col-span-7">
            <article className="flex h-full flex-col-reverse overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114] sm:flex-row">
              <div className="relative z-10 -mt-3 flex flex-1 flex-col justify-between p-5 pt-0 sm:mt-0 sm:p-6">
                <div>
                  <p className="font-mono-v2 text-[11px] font-medium text-[#22C55E]">
                    {copy.calendar.channel}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[#F4F4F5] sm:text-xl">
                    {copy.calendar.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {copy.calendar.body}
                  </p>
                </div>

                <dl className="mt-5 divide-y divide-white/[0.07] border-t border-white/[0.08] text-xs">
                  {copy.calendar.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-3 py-2.5 last:pb-0"
                    >
                      <dt className="text-[#D4D4D8]">{row.label}</dt>
                      <dd className="font-mono-v2 text-[#22C55E]">{row.state}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <BentoBlurImageHorizontal src={copy.calendar.image} alt={copy.calendar.imageAlt} />
            </article>
          </V2Reveal>
        </div>
      </div>
    </section>
  );
};
