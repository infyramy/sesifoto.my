import React, { Suspense, lazy, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useSeoMeta } from '../../utils/seo';
import { redesignCopy } from './redesignCopy';
import { V2Navbar } from './V2Navbar';
import { V2Hero } from './V2Hero';

const V2StickyShowcase = lazy(() =>
  import('./V2StickyShowcase').then((m) => ({ default: m.V2StickyShowcase }))
);
const V2OperationsGrid = lazy(() =>
  import('./V2OperationsGrid').then((m) => ({ default: m.V2OperationsGrid }))
);
const V2StudiosBand = lazy(() =>
  import('./V2StudiosBand').then((m) => ({ default: m.V2StudiosBand }))
);
const V2TaglineReveal = lazy(() =>
  import('./V2TaglineReveal').then((m) => ({ default: m.V2TaglineReveal }))
);
const V2Pricing = lazy(() =>
  import('./V2Pricing').then((m) => ({ default: m.V2Pricing }))
);
const V2FAQ = lazy(() =>
  import('./V2FAQ').then((m) => ({ default: m.V2FAQ }))
);
const V2Footer = lazy(() =>
  import('./V2Footer').then((m) => ({ default: m.V2Footer }))
);

const SectionPlaceholder = () => <div className="w-full" aria-hidden="true" />;

const SectionDivider = () => (
  <div className="mx-auto max-w-6xl px-5 sm:px-6" aria-hidden="true">
    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
  </div>
);

const RedesignLandingPage: React.FC = () => {
  const { language } = useLanguage();
  const faqItems = redesignCopy[language].faq.items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  }));

  useSeoMeta({
    title:
      language === 'bm'
        ? 'Sesifoto · Sistem Tempahan & Pengurusan Studio Fotografi Malaysia'
        : 'Sesifoto · Booking & Studio Management System for Photography Studios',
    description:
      language === 'bm'
        ? 'Urus tempahan studio fotografi 24/7, bayaran FPX terus melalui CHIP, jadual jurugambar, dan check-in QR dalam satu sistem.'
        : 'Booking system built for photography studios with 24/7 online booking, direct FPX payouts via CHIP, QR check in, and automated crew pay.',
    canonicalPath: '/',
    robots: 'index, follow, max-image-preview:large',
    language,
    jsonLd: [
      {
        '@type': 'SoftwareApplication',
        name: 'Sesifoto',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: 'https://sesifoto.my/',
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'MYR',
          lowPrice: '99',
          highPrice: '149',
          offerCount: '3',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqItems,
      },
    ],
  });

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.clearInterval(timer);
      } else if (attempts >= 20) {
        window.clearInterval(timer);
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="sf-redesign min-h-screen overflow-x-clip bg-[#09090B] text-[#F4F4F5]">
      <V2Navbar />

      <main id="main-content" className="bg-transparent">
        <V2Hero />
        <SectionDivider />

        <Suspense fallback={<SectionPlaceholder />}>
          <V2StickyShowcase />
        </Suspense>
        <SectionDivider />

        <Suspense fallback={<SectionPlaceholder />}>
          <V2OperationsGrid />
        </Suspense>
        <SectionDivider />

        <Suspense fallback={<SectionPlaceholder />}>
          <V2StudiosBand />
        </Suspense>
        <SectionDivider />

        <Suspense fallback={<SectionPlaceholder />}>
          <V2TaglineReveal />
        </Suspense>
        <SectionDivider />

        <Suspense fallback={<SectionPlaceholder />}>
          <V2Pricing />
        </Suspense>
        <SectionDivider />

        <Suspense fallback={<SectionPlaceholder />}>
          <V2FAQ />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <V2Footer />
      </Suspense>
    </div>
  );
};

export default RedesignLandingPage;
