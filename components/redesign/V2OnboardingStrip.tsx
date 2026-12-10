import React from 'react';
import { Landmark, Link2, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V2Reveal } from './V2Reveal';
import { QrCodeIcon } from './Icons';

const GoogleCalendarMark: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path d="M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H1.895A1.894 1.894 0 0 0 0 1.895v16.421h5.684V5.684h12.632zm-7.207 6.25v-.065c.272-.144.5-.349.687-.617s.279-.595.279-.982c0-.379-.099-.72-.3-1.025a2.05 2.05 0 0 0-.832-.714 2.703 2.703 0 0 0-1.197-.257c-.6 0-1.094.156-1.481.467-.386.311-.65.671-.793 1.078l1.085.452c.086-.249.224-.461.413-.633.189-.172.445-.257.767-.257.33 0 .602.088.816.264a.86.86 0 0 1 .322.703c0 .33-.12.589-.36.778-.24.19-.535.284-.886.284h-.567v1.085h.633c.407 0 .748.109 1.02.327.272.218.407.499.407.843 0 .336-.129.614-.387.832s-.565.327-.924.327c-.351 0-.651-.103-.897-.311-.248-.208-.422-.502-.521-.881l-1.096.452c.178.616.505 1.082.977 1.401.472.319.984.478 1.538.477a2.84 2.84 0 0 0 1.293-.291c.382-.193.684-.458.902-.794.218-.336.327-.72.327-1.149 0-.429-.115-.797-.344-1.105a2.067 2.067 0 0 0-.881-.689zm2.093-1.931l.602.913L15 10.045v5.744h1.187V8.446h-.827l-2.158 1.557zM22.105 0h-3.289v5.184H24V1.895A1.894 1.894 0 0 0 22.105 0zm-3.289 23.5l4.684-4.684h-4.684V23.5zM0 22.105C0 23.152.848 24 1.895 24h3.289v-5.184H0v3.289z" />
  </svg>
);

const WhatsAppMark: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const TelegramMark: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0Zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.14-.26.26-.534.26l.195-3.053 5.562-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.654-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941Z" />
  </svg>
);

/** Faint geometric meridian globe backdrop matching the architectural wireframe treatment. */
const WireframeGlobeBackdrop: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -top-12 left-1/2 -z-0 h-[440px] w-[440px] -translate-x-1/2 select-none sm:-top-16 sm:h-[520px] sm:w-[520px]"
    style={{
      maskImage: 'radial-gradient(circle at 50% 48%, black 18%, transparent 70%)',
      WebkitMaskImage: 'radial-gradient(circle at 50% 48%, black 18%, transparent 70%)',
    }}
  >
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full text-white/[0.08]"
    >
      <circle cx="200" cy="200" r="176" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="200" cy="200" rx="130" ry="176" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="200" cy="200" rx="76" ry="176" stroke="currentColor" strokeWidth="1" />
      <line x1="200" y1="24" x2="200" y2="376" stroke="currentColor" strokeWidth="1" />
      <line x1="24" y1="200" x2="376" y2="200" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="200" cy="200" rx="176" ry="118" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="200" cy="200" rx="176" ry="56" stroke="currentColor" strokeWidth="1" />
    </svg>
  </div>
);

export const V2OnboardingStrip: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';

  const pillars = bm
    ? [
        {
          id: 'sets',
          icon: <SlidersHorizontal size={18} strokeWidth={1.65} aria-hidden="true" />,
          title: 'Tambah set & jadual',
          detail: 'Tetapkan tema studio, durasi sesi, harga, dan waktu rehat mengikut cawangan.',
        },
        {
          id: 'chip',
          icon: <Landmark size={18} strokeWidth={1.65} aria-hidden="true" />,
          title: 'Sambung akaun CHIP',
          detail: 'Pautkan akaun CHIP anda supaya bayaran FPX dan kad terus masuk ke akaun bank studio.',
        },
        {
          id: 'link',
          icon: <Link2 size={18} strokeWidth={1.65} aria-hidden="true" />,
          title: 'Kongsi link booking',
          detail: 'Letakkan pautan studio di bio Instagram atau auto-reply WhatsApp dan mula terima tempahan.',
        },
        {
          id: 'qr',
          icon: <QrCodeIcon size={18} />,
          title: 'Pengesahan & pas QR',
          detail: 'Slot dikunci secara automatik selepas bayaran dan pelanggan terus terima pas QR.',
        },
      ]
    : [
        {
          id: 'sets',
          icon: <SlidersHorizontal size={18} strokeWidth={1.65} aria-hidden="true" />,
          title: 'Add sets & hours',
          detail: 'Set up your studio themes, session durations, pricing rules, and break windows.',
        },
        {
          id: 'chip',
          icon: <Landmark size={18} strokeWidth={1.65} aria-hidden="true" />,
          title: 'Connect CHIP account',
          detail: 'Link your verified CHIP account so FPX and card payouts settle straight to your bank.',
        },
        {
          id: 'link',
          icon: <Link2 size={18} strokeWidth={1.65} aria-hidden="true" />,
          title: 'Share booking link',
          detail: 'Put your studio link in your Instagram bio or WhatsApp auto-reply and accept bookings 24/7.',
        },
        {
          id: 'qr',
          icon: <QrCodeIcon size={18} />,
          title: 'Auto-confirm & QR',
          detail: 'Slots lock automatically upon payment and clients receive their check-in QR pass.',
        },
      ];

  return (
    <section
      id="v2-onboarding"
      aria-labelledby="v2-onboarding-heading"
      className="relative overflow-hidden bg-transparent py-16 md:py-24"
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <WireframeGlobeBackdrop />

        <V2Reveal>
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <h2
              id="v2-onboarding-heading"
              className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl lg:text-[2.75rem]"
            >
              {bm ? 'Sedia terima tempahan hari ini.' : 'Ready to launch in 15 minutes.'}
            </h2>
            <p className="mt-3.5 text-sm text-[#A1A1AA] sm:text-base">
              {bm
                ? 'Setup sendiri tanpa proses teknikal yang rumit.'
                : 'Start accepting self-service bookings without technical setup.'}{' '}
              <a
                href="https://office.sesifoto.my/register"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#E4E4E7] underline decoration-white/40 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
              >
                {bm ? 'Daftar sekarang.' : 'Get started.'}
              </a>
            </p>
          </div>
        </V2Reveal>

        <V2Reveal delayMs={60}>
          <div className="relative z-10 mt-10 overflow-hidden rounded-lg border border-white/[0.09] bg-[#111114]/70 md:mt-12">
            {/* 4-column hairline grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((item, idx) => {
                const cellBorders = [
                  'border-b border-white/[0.08] sm:border-r lg:border-b-0',
                  'border-b border-white/[0.08] lg:border-b-0 lg:border-r',
                  'border-b border-white/[0.08] sm:border-b-0 sm:border-r',
                  '',
                ][idx];

                return (
                  <div key={item.id} className={`p-6 sm:p-7 ${cellBorders}`}>
                    <div className="text-[#A1A1AA]">{item.icon}</div>
                    <h3 className="mt-5 text-base font-semibold tracking-tight text-[#F4F4F5]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#8E8E98]">{item.detail}</p>
                  </div>
                );
              })}
            </div>

            {/* Attached connected integrations bar */}
            <div className="flex flex-col gap-5 border-t border-white/[0.08] bg-[#111114]/85 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6">
              <p className="text-xs font-medium text-[#A1A1AA] sm:text-sm">
                {bm ? 'Terus disambung bersama' : 'Works out of the box with'}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-[#E4E4E7]/75 sm:gap-9">
                <img
                  src="/img/chip.svg"
                  alt="CHIP"
                  width={94}
                  height={18}
                  decoding="async"
                  className="h-[17px] w-auto object-contain brightness-0 invert"
                />

                <span className="inline-flex items-center gap-2 text-xs font-medium tracking-tight sm:text-[13px]">
                  <GoogleCalendarMark className="h-[17px] w-[17px] shrink-0" />
                  <span>Google Calendar</span>
                </span>

                <span className="inline-flex items-center gap-2 text-xs font-medium tracking-tight sm:text-[13px]">
                  <WhatsAppMark className="h-[17px] w-[17px] shrink-0" />
                  <span>WhatsApp</span>
                </span>

                <span className="inline-flex items-center gap-2 text-xs font-medium tracking-tight sm:text-[13px]">
                  <TelegramMark className="h-[17px] w-[17px] shrink-0" />
                  <span>Telegram</span>
                </span>
              </div>
            </div>
          </div>
        </V2Reveal>
      </div>
    </section>
  );
};
