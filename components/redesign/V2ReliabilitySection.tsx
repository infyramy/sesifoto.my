import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V2Reveal } from './V2Reveal';
import { ArrowUpRightIcon } from './Icons';

// Set your public Uptime Kuma status page URL here when ready to expose a direct link
const UPTIME_STATUS_URL: string | null = null;

export const V2ReliabilitySection: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';

  const uptimeRows = bm
    ? [
        { label: 'Website booking studio', state: 'Aktif 24 jam' },
        { label: 'Pengesahan bayaran CHIP', state: 'Masa nyata' },
        { label: 'Resit emel & pas QR', state: 'Automatik' },
      ]
    : [
        { label: 'Studio booking pages', state: 'Online 24/7' },
        { label: 'CHIP payment callbacks', state: 'Real time' },
        { label: 'Receipts & QR passes', state: 'Automated' },
      ];

  const concurrencyRows = bm
    ? [
        { step: 'Pelanggan mula checkout', outcome: 'Slot dipegang sementara' },
        { step: 'Pelanggan lain pilih masa sama', outcome: 'Ditunjuk slot kosong lain' },
        { step: 'Bayaran disahkan', outcome: 'Slot dikunci automatik' },
      ]
    : [
        { step: 'Client starts checkout', outcome: 'Slot held immediately' },
        { step: 'Other visitors on same time', outcome: 'Guided to open slots' },
        { step: 'Payment verified', outcome: 'Slot locked automatically' },
      ];

  return (
    <section
      id="v2-reliability"
      aria-labelledby="v2-reliability-heading"
      className="bg-transparent py-14 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="v2-reliability-heading"
              className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl"
            >
              {bm ? 'Dibina untuk waktu puncak.' : 'Built for peak season rush.'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:mt-4 sm:text-base">
              {bm
                ? 'Laman tempahan kekal stabil 24 jam dan mengunci slot secara automatik apabila ramai pelanggan menempah serentak.'
                : 'Booking pages stay online 24/7 and lock slots automatically when many clients check out at the same time.'}
            </p>
          </div>
        </V2Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:gap-6 lg:grid-cols-2">
          {/* Uptime Monitoring */}
          <V2Reveal delayMs={40}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                  <div className="flex items-center gap-2 text-[#22C55E]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                    <span>
                      {bm ? 'Dipantau dengan Uptime Kuma' : 'Monitored with Uptime Kuma'}
                    </span>
                  </div>
                  {UPTIME_STATUS_URL && (
                    <a
                      href={UPTIME_STATUS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-[#A1A1AA] transition-colors hover:text-white"
                    >
                      <span>{bm ? 'Lihat status' : 'Live status'}</span>
                      <ArrowUpRightIcon size={12} className="sf-arrow-diag" />
                    </a>
                  )}
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#F4F4F5] sm:text-2xl">
                  {bm ? 'Laman tempahan sentiasa aktif.' : 'Always ready for bookings.'}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {bm
                    ? 'Perkhidmatan tempahan, pengesahan bayaran, dan notifikasi dipantau berterusan supaya studio tidak terlepas tempahan waktu malam atau hujung minggu.'
                    : 'Booking pages, payment webhooks, and notifications are checked continuously so your studio never misses late night or weekend orders.'}
                </p>
              </div>

              <dl className="mt-7 divide-y divide-white/[0.07] border-t border-white/[0.08] text-sm">
                {uptimeRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5 last:pb-0"
                  >
                    <dt className="text-[#D4D4D8]">{row.label}</dt>
                    <dd className="font-mono-v2 text-xs font-medium text-[#22C55E]">
                      {row.state}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </V2Reveal>

          {/* Peak Concurrency */}
          <V2Reveal delayMs={90}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-8">
              <div>
                <p className="text-xs font-medium text-[#FF8A5C]">
                  {bm ? 'Perlindungan waktu puncak' : 'Peak traffic protection'}
                </p>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#F4F4F5] sm:text-2xl">
                  {bm
                    ? 'Ramai pelanggan serentak? Tiada isu.'
                    : 'Many clients at once? Covered.'}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {bm
                    ? 'Apabila slot Raya dibuka dan ramai pelanggan menekan bayar pada masa yang sama, sesifoto pegang slot tersebut serta-merta supaya tiada double booking.'
                    : 'When Raya slots open and many clients check out together, sesifoto holds each chosen slot immediately so two clients never book the same time.'}
                </p>
              </div>

              <dl className="mt-7 divide-y divide-white/[0.07] border-t border-white/[0.08] text-sm">
                {concurrencyRows.map((row) => (
                  <div
                    key={row.step}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5 last:pb-0"
                  >
                    <dt className="text-[#D4D4D8]">{row.step}</dt>
                    <dd className="text-xs font-medium text-[#FF8A5C]">
                      {row.outcome}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </V2Reveal>
        </div>
      </div>
    </section>
  );
};
