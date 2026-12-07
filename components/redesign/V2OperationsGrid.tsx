import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Landmark } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V2Reveal } from './V2Reveal';
import {
  ArrowRightIcon,
  CameraIcon,
  CheckIcon,
  CreditCardIcon,
  UsersIcon,
} from './Icons';
import chipLogoBadge from '../../assets/CHIP.svg';

type FeatureGroup = {
  number: string;
  icon: React.ReactNode;
  heading: string;
  description: string;
  bullets: string[];
  image?: string;
  imageAlt?: string;
};

const paymentSteps = [
  { label: 'Bayaran', en: 'Payment', bmDescription: 'Pelanggan buat bayaran', enDescription: 'Customer makes a payment', Icon: CreditCardIcon, delay: 0 },
  { label: 'CHIP', en: 'CHIP', bmDescription: 'CHIP sahkan transaksi', enDescription: 'CHIP verifies the transaction', delay: 0.65 },
  { label: 'Bank studio', en: 'Studio bank', bmDescription: 'CHIP salurkan bayaran ke akaun bank studio', enDescription: 'CHIP settles the payment to the studio bank account', Icon: Landmark, delay: 1.3 },
];

const ChipPaymentFlow: React.FC<{ bm: boolean }> = ({ bm }) => {
  const reducedMotion = useReducedMotion();

  return (
    <div className="lg:col-span-7">
      <div className="rounded-2xl border border-white/[0.1] bg-[#111114] px-3 py-7 sm:px-6 sm:py-9">
        <motion.div
          initial={reducedMotion ? false : 'ready'}
          animate={reducedMotion ? 'played' : undefined}
          whileInView="played"
          viewport={{ once: true, amount: 0.65 }}
          className="relative"
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-[16.667%] top-6 h-px bg-white/[0.14] sm:top-7">
            <motion.span
              variants={{
                ready: { scaleX: 0 },
                played: { scaleX: 1, transition: { duration: reducedMotion ? 0 : 1.3, ease: 'linear' } },
              }}
              className="block h-full origin-left bg-[#FF8A5C]"
            />
          </span>
          <ol className="grid grid-cols-3 text-center">
            {paymentSteps.map(({ label, en, bmDescription, enDescription, Icon, delay }) => (
              <li key={en} className="relative flex min-w-0 flex-col items-center px-1 sm:px-2">
                <span aria-hidden="true" className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#EA580C]/45 bg-[#181215] text-[#FF8A5C] sm:h-14 sm:w-14">
                  <motion.span
                    variants={{
                      ready: { opacity: 0, scale: 0.9 },
                      played: {
                        opacity: reducedMotion ? 0 : [0, 0.85, 0],
                        scale: reducedMotion ? 1 : [0.9, 1.3, 1.5],
                        transition: { duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : delay },
                      },
                    }}
                    className="absolute inset-0 rounded-xl border border-[#FF8A5C]"
                  />
                  {Icon ? <Icon size={21} /> : (
                    <img src={chipLogoBadge} alt="" width={38} height={14} className="w-[38px] sm:w-11" />
                  )}
                </span>
                <span aria-hidden="true" className="mt-3 text-xs font-medium text-[#E4E4E7] sm:text-sm">{bm ? label : en}</span>
                <span className="sr-only">{bm ? bmDescription : enDescription}</span>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </div>
  );
};

export const V2OperationsGrid: React.FC = () => {
  const { language } = useLanguage();
  const bm = language === 'bm';
  const groups: FeatureGroup[] = bm
    ? [
        {
          number: '01', icon: <CameraIcon />, heading: 'Pakej ikut cara studio beroperasi.',
          description: 'Tetapkan pilihan pakej untuk pelanggan yang menempah beberapa set atau durasi sesi.',
          bullets: ['Gabungkan beberapa set dalam satu pakej', 'Pilih slot berturut-turut atau waktu berbeza', 'Tetapkan durasi dan booking melalui pakej sahaja'],
          image: '/media/features/cards/multi-set-packages.webp', imageAlt: 'Ilustrasi pakej booking studio dengan pilihan beberapa set dan durasi',
        },
        {
          number: '02', icon: <CreditCardIcon />, heading: 'Harga dan promosi ikut musim.',
          description: 'Tetapkan kadar berbeza mengikut pakej, hari atau tarikh pilihan.',
          bullets: ['Harga weekday dan weekend', 'Special pricing dan early bird', 'Voucher serta referral ejen'],
          image: '/media/features/cards/voucher-management.webp', imageAlt: 'Paparan pengurusan voucher studio',
        },
        {
          number: '03', icon: <CameraIcon />, heading: 'Hantar gambar selepas sesi.',
          description: 'Masukkan link gambar pada booking atau job pelanggan untuk penghantaran melalui e-mel.',
          bullets: ['Simpan link pada rekod pelanggan', 'Hantar e-mel mengikut tetapan penghantaran', 'Maklumat gambar kekal bersama rekod booking'],
          image: '/media/features/cards/photo-delivery.webp', imageAlt: 'Ilustrasi penghantaran link galeri gambar kepada pelanggan selepas sesi',
        },
        {
          number: '04', icon: <UsersIcon />, heading: 'Urus akaun dan bantuan studio.',
          description: 'Semak penggunaan kredit WhatsApp dan hantar pertanyaan kepada team melalui Office.',
          bullets: ['Semak baki kredit WhatsApp', 'Track ganjaran referral studio', 'Hantar support ticket dan semak maklum balas'],
          image: '/media/features/cards/lead-management.webp', imageAlt: 'Paparan referral studio',
        },
      ]
    : [
        {
          number: '01', icon: <CameraIcon />, heading: 'Packages for the way your studio works.',
          description: 'Set package options for clients booking multiple sets or session durations.',
          bullets: ['Combine multiple sets in one package', 'Book back-to-back or separate slots', 'Set durations and package-only bookings'],
          image: '/media/features/cards/multi-set-packages.webp', imageAlt: 'Studio booking package with multiple set and duration choices',
        },
        {
          number: '02', icon: <CreditCardIcon />, heading: 'Set prices and promotions by season.',
          description: 'Set different rates by package, day, or selected date.',
          bullets: ['Weekday and weekend rates', 'Special and early-bird pricing', 'Vouchers and agent referrals'],
          image: '/media/features/cards/voucher-management.webp', imageAlt: 'Studio voucher management',
        },
        {
          number: '03', icon: <CameraIcon />, heading: 'Send photos after a session.',
          description: 'Add a photo link to a booking or customer job for delivery by email.',
          bullets: ['Keep the link with the client record', 'Send email based on delivery settings', 'Keep photo details with the booking record'],
          image: '/media/features/cards/photo-delivery.webp', imageAlt: 'Photo gallery link sent to a client after a session',
        },
        {
          number: '04', icon: <UsersIcon />, heading: 'Manage studio account and support.',
          description: 'Review WhatsApp credit usage and contact the team through Office.',
          bullets: ['Check WhatsApp credit balance', 'Track studio referral rewards', 'Send a support ticket and review replies'],
          image: '/media/features/cards/lead-management.webp', imageAlt: 'Studio referral overview',
        },
      ];

  return (
    <section id="v2-features" className="bg-transparent py-12 md:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono-v2 text-xs uppercase tracking-[0.2em] text-[#FF8A5C]">
              {bm ? 'Fungsi tambahan' : 'More studio tools'}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              {bm ? 'Setup ikut cara studio anda.' : 'Set up around your studio.'}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {bm
                ? 'Tetapkan pakej, promosi, penghantaran gambar dan bantuan akaun mengikut keperluan studio.'
                : 'Set up packages, promotions, photo delivery, and account support for your studio.'}
            </p>
          </div>
        </V2Reveal>

        <div className="mt-12 space-y-16 md:mt-20 md:space-y-20">
          {groups.map((group, idx) => {
            const imageFirst = idx % 2 === 1;
            return (
              <V2Reveal key={group.number} delayMs={25}>
                <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  <div className={`${imageFirst ? 'lg:order-2' : ''} ${group.image ? 'lg:col-span-5' : 'lg:col-span-12'}`}>
                    <div className="mb-5 flex items-center gap-3 text-[#FF8A5C]">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EA580C]/30 bg-[#EA580C]/[0.08]">{group.icon}</span>
                      <span className="font-mono-v2 text-xs tracking-[0.16em]">{group.number}</span>
                    </div>
                    <h3 className="max-w-lg text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl">{group.heading}</h3>
                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#A1A1AA] sm:text-base">{group.description}</p>
                    <ul className="mt-6 space-y-3">
                      {group.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3 text-sm leading-relaxed text-[#D4D4D8]">
                          <CheckIcon size={16} className="mt-0.5 shrink-0 text-[#FF8A5C]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {group.image && (
                    <figure className={`${imageFirst ? 'lg:order-1' : ''} lg:col-span-7`}>
                      <img
                        src={group.image}
                        alt={group.imageAlt || ''}
                        width={1448}
                        height={1086}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full rounded-xl"
                      />
                    </figure>
                  )}
                </article>
              </V2Reveal>
            );
          })}
        </div>

        <V2Reveal>
          <section className="mt-24 border-y border-white/[0.1] py-12 md:mt-32 md:py-16" aria-labelledby="chip-payment-heading">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <h3 id="chip-payment-heading" className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {bm ? 'Bayaran terus ke akaun studio.' : 'Payments go to your studio account.'}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {bm
                    ? 'Bayaran disahkan melalui CHIP dan disalurkan ke akaun bank studio mengikut terma CHIP. sesifoto tidak memegang dana pelanggan.'
                    : 'CHIP verifies customer payments and settles them to the studio bank account under CHIP terms. sesifoto does not hold customer funds.'}
                </p>
                <a href="https://www.chip-in.asia/?ref=a9232883" target="_blank" rel="noopener noreferrer" className="sf-btn-primary mt-6 inline-flex items-center gap-2 rounded-full bg-[#C2410C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A93709]">
                  {bm ? 'Daftar akaun CHIP' : 'Register CHIP account'} <ArrowRightIcon size={15} />
                </a>
              </div>
              <ChipPaymentFlow bm={bm} />
            </div>
          </section>
        </V2Reveal>
      </div>
    </section>
  );
};
