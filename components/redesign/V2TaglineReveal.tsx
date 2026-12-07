import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V2Reveal } from './V2Reveal';

const rows = {
  bm: [
    ['Booking', 'Balas WhatsApp satu-satu.', 'Pelanggan pilih set dan booking sendiri.'],
    ['Jadual', 'Semak slot dalam chat dan fail.', 'Slot ikut jadual studio dan shared timing.'],
    ['Bayaran', 'Semak resit bank transfer satu-satu.', 'Bayaran FPX atau kad disahkan melalui CHIP.'],
    ['Check-in', 'Cari maklumat pelanggan di kaunter.', 'Scan QR pelanggan untuk check-in.'],
    ['Photographer', 'Kira sesi selesai secara manual.', 'Semak rekod sesi dan upah dalam sistem.'],
  ],
  en: [
    ['Booking', 'Reply to WhatsApp one message at a time.', 'Clients choose a set and book themselves.'],
    ['Schedule', 'Check slots across chats and spreadsheets.', 'Slots follow studio hours and shared timing.'],
    ['Payment', 'Review bank transfer receipts one by one.', 'FPX or card payments are verified through CHIP.'],
    ['Check-in', 'Search for client details at the counter.', 'Scan a client QR to check them in.'],
    ['Photographers', 'Count completed sessions manually.', 'Review session records and photographer pay.'],
  ],
};

export const V2TaglineReveal: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';
  const data = rows[bm ? 'bm' : 'en'];

  return (
    <section className="bg-transparent py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
            {bm ? 'Booking manual atau sesifoto?' : 'Manual booking or sesifoto?'}
          </h2>
        </V2Reveal>

        <V2Reveal delayMs={60}>
          <div className="mt-8 sm:mt-12">
            {/* Desktop column labels */}
            <div className="hidden grid-cols-12 gap-6 border-b border-white/[0.1] pb-3.5 text-xs font-medium sm:grid">
              <div className="col-span-3 text-[#71717A]">{bm ? 'Urusan' : 'Task'}</div>
              <div className="col-span-4 text-[#71717A]">Manual</div>
              <div className="col-span-5 text-[#FF8A5C]">sesifoto</div>
            </div>

            <div className="border-t border-white/[0.1] divide-y divide-white/[0.08] sm:border-t-0">
              {data.map(([topic, manual, withSesifoto]) => (
                <div key={topic}>
                  {/* Mobile: minimal Swiss typographic rows */}
                  <div className="py-5 sm:hidden">
                    <p className="text-sm font-medium text-[#F4F4F5]">{topic}</p>
                    <div className="mt-2.5 space-y-1.5 text-[13px] leading-relaxed">
                      <div className="flex items-baseline gap-4">
                        <span className="w-[62px] shrink-0 text-xs text-[#52525B]">Manual</span>
                        <span className="text-[#71717A]">{manual}</span>
                      </div>
                      <div className="flex items-baseline gap-4">
                        <span className="w-[62px] shrink-0 text-xs font-medium text-[#FF8A5C]">
                          sesifoto
                        </span>
                        <span className="text-[#E4E4E7]">{withSesifoto}</span>
                      </div>
                    </div>
                  </div>

                  {/* Tablet / Desktop: minimal 3-column hairline grid */}
                  <div className="hidden grid-cols-12 items-baseline gap-6 py-6 sm:grid">
                    <div className="col-span-3 text-sm font-medium text-[#F4F4F5]">{topic}</div>
                    <div className="col-span-4 text-sm leading-relaxed text-[#71717A]">
                      {manual}
                    </div>
                    <div className="col-span-5 text-sm leading-relaxed text-[#E4E4E7]">
                      {withSesifoto}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </V2Reveal>
      </div>
    </section>
  );
};
