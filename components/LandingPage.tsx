import React, { Suspense, lazy } from 'react';
import Hero from './Hero';
import StudioBackground from './StudioBackground';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeoMeta } from '../utils/seo';

// Lazy load below-the-fold components
const UserBenefits = lazy(() => import('./UserBenefits'));
const TaglineReveal = lazy(() => import('./TaglineReveal'));
const Features = lazy(() => import('./Features'));
const Integrations = lazy(() => import('./Integrations'));
const Pricing = lazy(() => import('./Pricing'));
const FAQ = lazy(() => import('./FAQ'));
const Footer = lazy(() => import('./Footer'));
const Testimonials = lazy(() => import('./Testimonials'));

// Minimal section placeholder — invisible, reserves no space, causes no CLS
const SectionFallback = () => (
    <div className="w-full" aria-hidden="true" />
);

// Contexts are provided in App.tsx now, so we don't need providers here

const LandingPage: React.FC = () => {
    const { language, t } = useLanguage();
    const faqSchemaItems = t.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer.replace(/<[^>]+>/g, ''),
        },
    }));

    useSeoMeta({
        title:
            language === 'bm'
                ? 'Sesifoto — Sistem Tempahan & Pengurusan Studio Fotografi Malaysia'
                : 'Sesifoto — Booking & Studio Management System for Photography Studios',
        description:
            language === 'bm'
                ? 'Urus tempahan studio fotografi 24/7, bayaran FPX terus melalui CHIP, jadual jurugambar, dan check-in QR dalam satu sistem.'
                : 'Manage 24/7 photography studio bookings, direct FPX payouts via CHIP, photographer schedules, and QR check-in in one system.',
        canonicalPath: '/classic',
        robots: 'noindex, follow',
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
                mainEntity: faqSchemaItems,
            },
        ],
    });

    return (
        <div className="min-h-screen overflow-x-hidden font-sans">
            {/* Scroll Driven Technical Background */}
            <StudioBackground />

            <div className="relative z-10 flex flex-col gap-0">
                <main id="main-content">
                    <Hero />
                    {/* Each section gets its own Suspense boundary to prevent waterfall loading.
                        Earlier sections render immediately while later ones still download. */}
                    <Suspense fallback={<SectionFallback />}>
                        <UserBenefits />
                    </Suspense>
                    <Suspense fallback={<SectionFallback />}>
                        <TaglineReveal />
                    </Suspense>
                    <Suspense fallback={<SectionFallback />}>
                        <Features />
                    </Suspense>
                    <Suspense fallback={<SectionFallback />}>
                        <Testimonials />
                    </Suspense>
                    <Suspense fallback={<SectionFallback />}>
                        <Integrations />
                    </Suspense>
                    <Suspense fallback={<SectionFallback />}>
                        <Pricing />
                    </Suspense>
                    <Suspense fallback={<SectionFallback />}>
                        <FAQ />
                    </Suspense>
                </main>
                <Suspense fallback={null}>
                    <Footer />
                </Suspense>
            </div>
        </div>
    );
};

export default LandingPage;
