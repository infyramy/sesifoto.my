import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V2Reveal } from './V2Reveal';

export const V2OnboardingStrip: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';

  const steps = bm
    ? [
        {
          number: '01',
          title: 'Tambah set & jadual',
          detail: 'Tetapkan tema studio, durasi sesi, harga, dan waktu rehat mengikut cawangan.',
        },
        {
          number: '02',
          title: 'Sambung akaun CHIP',
          detail: 'Pautkan akaun CHIP anda supaya bayaran FPX dan kad terus masuk ke akaun bank studio.',
        },
        {
          number: '03',
          title: 'Kongsi link booking',
          detail: 'Letakkan pautan studio anda di bio Instagram atau auto-reply WhatsApp dan mula terima tempahan.',
        },
      ]
    : [
        {
          number: '01',
          title: 'Add sets and hours',
          detail: 'Set up your studio themes, session durations, pricing rules, and break windows.',
        },
        {
          number: '02',
          title: 'Connect CHIP account',
          detail: 'Link your verified CHIP account so FPX and card payouts settle straight to your bank.',
        },
        {
          number: '03',
          title: 'Share your booking link',
          detail: 'Put your studio link in your Instagram bio or WhatsApp auto-reply and accept bookings 24/7.',
        },
      ];

  return (
    <section
      id="v2-onboarding"
      aria-labelledby="v2-onboarding-heading"
      className="bg-transparent py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="v2-onboarding-heading"
              className="text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl"
            >
              {bm ? 'Sedia terima tempahan hari ini.' : 'Ready to launch in 15 minutes.'}
            </h2>
            <p className="mt-2.5 text-sm text-[#A1A1AA] sm:text-base">
              {bm
                ? 'Setup sendiri tanpa proses teknikal yang rumit.'
                : 'Start accepting self service bookings without technical setup.'}
            </p>
          </div>
        </V2Reveal>

        <V2Reveal delayMs={60}>
          <div className="mt-8 grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114] md:mt-10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {steps.map((step) => (
              <div key={step.number} className="p-5 sm:p-7">
                <p className="font-mono-v2 text-xs font-semibold text-[#FF8A5C] tabular-nums">
                  {step.number}
                </p>
                <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[#F4F4F5]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{step.detail}</p>
              </div>
            ))}
          </div>
        </V2Reveal>
      </div>
    </section>
  );
};
