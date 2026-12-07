import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V2Reveal } from './V2Reveal';
import { CheckIcon } from './Icons';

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
          <div className="max-w-2xl">
            <p className="font-mono-v2 text-xs uppercase tracking-[0.18em] text-[#FF8A5C]">
              {bm ? 'Cara kerja studio' : 'Studio workflow'}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {bm ? 'Booking manual atau sesifoto?' : 'Manual booking or sesifoto?'}
            </h2>
          </div>
        </V2Reveal>

        <V2Reveal delayMs={70}>
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0D0D0F]/90 shadow-[0_24px_80px_rgba(0,0,0,0.18)]">
            <table className="w-full table-fixed border-collapse text-left">
              <thead className="bg-white/[0.025]">
                <tr className="border-b border-white/[0.12]">
                  <th scope="col" className="w-[22%] py-3 pl-4 pr-2 font-mono-v2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#71717A] sm:w-[20%] sm:py-4 sm:pl-6 sm:text-xs">{bm ? 'Urusan' : 'Task'}</th>
                  <th scope="col" className="w-[39%] px-2 py-3 font-mono-v2 text-[10px] font-medium uppercase tracking-[0.1em] text-[#8E8E98] sm:w-[40%] sm:px-5 sm:py-4 sm:text-xs">{bm ? 'Manual' : 'Manual'}</th>
                  <th scope="col" className="w-[39%] py-3 pl-2 font-mono-v2 text-[10px] font-medium uppercase tracking-[0.1em] text-[#FF8A5C] sm:w-[40%] sm:py-4 sm:pl-5 sm:text-xs">{bm ? 'Dengan sesifoto' : 'With sesifoto'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08]">
                {data.map(([topic, manual, withSesifoto]) => (
                  <tr key={topic}>
                  <th scope="row" className="py-4 pl-4 pr-2 align-top text-xs font-semibold text-[#D4D4D8] sm:py-5 sm:pl-6 sm:text-sm">{topic}</th>
                    <td className="px-2 py-4 align-top text-[11px] leading-relaxed text-[#8E8E98] sm:px-5 sm:py-5 sm:text-sm">{manual}</td>
                    <td className="py-4 pl-2 align-top text-[11px] leading-relaxed text-[#E4E4E7] sm:py-5 sm:pl-5 sm:text-sm">
                      <span className="flex items-start gap-2">
                        <CheckIcon size={15} className="mt-0.5 shrink-0 text-[#FF8A5C]" />
                        <span>{withSesifoto}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </V2Reveal>
      </div>
    </section>
  );
};
