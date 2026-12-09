import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V2Reveal } from './V2Reveal';

export const V2NotificationsPreview: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';

  const cards = bm
    ? [
        {
          image: '/media/features/cards/automatic-receipt.webp',
          imageAlt: 'Ilustrasi resit automatik dan pas QR check-in',
          channel: 'Emel · Serta-merta',
          title: 'Resit & pas QR check-in',
          heading: 'Tempahan Disahkan · SF 2026 841',
          body: 'Set Halaman Kampung · Sabtu, 10:00 AM. Bayaran RM 280.00 melalui FPX diterima berserta pas QR.',
          meta: 'Dihantar ke emel pelanggan',
        },
        {
          image: '/media/features/cards/whatsapp-automation.webp',
          imageAlt: 'Ilustrasi peringatan WhatsApp automatik 24 jam sebelum sesi',
          channel: 'WhatsApp · 24 jam sebelum',
          title: 'Peringatan automatik pelanggan',
          heading: 'Hai Aina, sesi foto anda esok jam 10:00 AM',
          body: 'Sila tiba 10 minit awal dan tunjukkan pas QR anda di kaunter studio untuk check-in pantas.',
          meta: 'Kurangkan risiko pelanggan lupa atau lambat',
        },
        {
          image: '/media/features/cards/telegram-notification.webp',
          imageAlt: 'Ilustrasi notifikasi Telegram terus kepada pemilik studio',
          channel: 'Telegram · Masa nyata',
          title: 'Makluman terus ke team studio',
          heading: 'Tempahan Baharu · RM 280.00',
          body: 'Aina dan Keluarga telah mengesahkan slot Set Halaman Kampung (10:00 AM) melalui CHIP.',
          meta: 'Tak perlu semak resit manual',
        },
      ]
    : [
        {
          image: '/media/features/cards/automatic-receipt.webp',
          imageAlt: 'Automated email receipt and QR check-in diagram',
          channel: 'Email · Instant',
          title: 'Receipt & QR arrival pass',
          heading: 'Booking Confirmed · SF 2026 841',
          body: 'Set Halaman Kampung · Sat, 10:00 AM. Paid RM 280.00 via FPX with scannable QR pass attached.',
          meta: 'Sent automatically to client email',
        },
        {
          image: '/media/features/cards/whatsapp-automation.webp',
          imageAlt: 'Automated 24 hour WhatsApp reminder flow diagram',
          channel: 'WhatsApp · 24h before',
          title: 'Automated client reminder',
          heading: 'Hi Aina, your shoot is tomorrow at 10:00 AM',
          body: 'Please arrive 10 minutes early and show your QR pass at the studio counter for quick check-in.',
          meta: 'Cuts down missed or late sessions',
        },
        {
          image: '/media/features/cards/telegram-notification.webp',
          imageAlt: 'Real time Telegram studio booking notification diagram',
          channel: 'Telegram · Real time',
          title: 'Instant studio owner alert',
          heading: 'New Paid Booking · RM 280.00',
          body: 'Aina and Family locked Set Halaman Kampung (10:00 AM). Payment verified via CHIP.',
          meta: 'No manual receipt checking needed',
        },
      ];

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
              {bm
                ? 'Pelanggan dan team sentiasa dimaklumkan.'
                : 'Clients and team stay updated automatically.'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:mt-4 sm:text-base">
              {bm
                ? 'Setiap tempahan menghantar resit emel berserta pas QR, peringatan WhatsApp 24 jam, dan notifikasi Telegram.'
                : 'Every confirmed booking sends an email receipt with a QR pass, a 24 hour WhatsApp reminder, and a Telegram alert.'}
            </p>
          </div>
        </V2Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
          {cards.map((card, idx) => (
            <V2Reveal key={card.title} delayMs={idx * 50}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114]">
                <div className="relative h-36 w-full overflow-hidden bg-[#111114] sm:h-40">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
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

                <div className="relative z-10 -mt-3 flex flex-1 flex-col p-4 pt-0 sm:p-5 sm:pt-0">
                  <p className="font-mono-v2 text-[11px] font-medium text-[#FF8A5C]">
                    {card.channel}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold tracking-tight text-[#F4F4F5] sm:text-lg">
                    {card.title}
                  </h3>

                  <div className="mt-3.5 border-t border-white/[0.08] pt-3">
                    <p className="text-[13px] font-medium text-white">{card.heading}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#A1A1AA]">{card.body}</p>
                  </div>
                </div>
              </article>
            </V2Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
