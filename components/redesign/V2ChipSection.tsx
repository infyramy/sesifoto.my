import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V2Reveal } from './V2Reveal';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

export const V2ChipSection: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';

  return (
    <section id="v2-chip" aria-labelledby="v2-chip-heading" className="bg-transparent py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <V2Reveal className="lg:col-span-5">
            <div>
              <img
                src="/img/chip.svg"
                alt="CHIP"
                width={126}
                height={24}
                className="h-6 w-auto"
              />

              <h2
                id="v2-chip-heading"
                className="mt-6 text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl"
              >
                {bm ? 'Bayaran terus ke akaun bank studio.' : 'Payments go straight to your studio bank.'}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {bm
                  ? 'Pelanggan bayar deposit atau full payment melalui FPX, kad dan dompet digital. CHIP sahkan transaksi dan salurkan ke akaun bank studio anda mengikut terma CHIP. sesifoto tidak pegang duit pelanggan.'
                  : 'Clients pay a deposit or full payment via FPX, card, or digital wallet. CHIP verifies each transaction and settles funds to your verified studio bank account under CHIP terms. sesifoto never holds client funds.'}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="https://www.chip-in.asia/?ref=a9232883"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group sf-btn-primary inline-flex items-center gap-2 rounded-full bg-[#C2410C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A93709] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                >
                  <span>{bm ? 'Daftar akaun CHIP' : 'Register CHIP account'}</span>
                  <ArrowRightIcon size={15} className="sf-arrow-right" />
                </a>

                <a
                  href="https://chip-in.asia/features"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-sm font-medium text-[#D4D4D8] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                >
                  <span>{bm ? 'Semak ciri CHIP' : 'Explore CHIP'}</span>
                  <ArrowUpRightIcon size={14} className="sf-arrow-diag" />
                </a>
              </div>
            </div>
          </V2Reveal>

          <V2Reveal delayMs={70} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-4 sm:px-6">
                <img
                  src="/img/chip.svg"
                  alt=""
                  aria-hidden="true"
                  width={84}
                  height={16}
                  className="h-4 w-auto opacity-90"
                />
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#D4D4D8]">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#22C55E]" />
                  <span>{bm ? 'Disahkan CHIP' : 'CHIP verified'}</span>
                </div>
              </div>

              <div className="space-y-6 px-4 py-6 sm:px-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-[#F4F4F5]">Set Halaman Kampung</p>
                    <p className="mt-1 text-xs text-[#8E8E98]">
                      {bm ? 'Aina dan Keluarga · SF 2026 841' : 'Aina and Family · SF 2026 841'}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-xl font-semibold text-white tabular-nums">
                      RM 280.00
                    </p>
                    <p className="mt-1 text-xs text-[#8E8E98]">
                      {bm ? 'Bayaran melalui FPX' : 'Paid via FPX'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-white/[0.08] pt-4 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#A1A1AA]">
                      {bm ? 'Komisen sesifoto' : 'sesifoto commission'}
                    </span>
                    <span className="font-medium text-[#E4E4E7] tabular-nums">
                      RM 0.00 (0%)
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#A1A1AA]">
                      {bm ? 'Disalurkan ke akaun bank studio' : 'Settled to studio bank'}
                    </span>
                    <span className="text-xs font-medium text-[#FF8A5C]">
                      {bm ? 'Melalui CHIP' : 'Via CHIP'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0B0B0D] px-4 py-4 text-xs text-[#8E8E98] sm:px-6">
                <span>
                  {bm
                    ? 'Slot dikunci automatik · Resit dan pas QR dihantar'
                    : 'Slot locked automatically · Receipt and QR pass sent'}
                </span>
                <span>
                  {bm ? 'FPX · Kad · Dompet digital' : 'FPX · Card · Wallet'}
                </span>
              </div>
            </div>
          </V2Reveal>
        </div>
      </div>
    </section>
  );
};
