import React, { Component, ErrorInfo, ReactNode, Suspense, lazy, startTransition, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useSeoMeta } from '../../utils/seo';
import { HOME_SEO_COPY, SITE_URL } from '../../utils/seoRoutes';
import { redesignCopy } from './redesignCopy';
import { V2Navbar } from './V2Navbar';
import { V2Hero } from './V2Hero';

const V2StickyShowcase = lazy(() =>
  import('./V2StickyShowcase').then((m) => ({ default: m.V2StickyShowcase }))
);
const V2OperationsGrid = lazy(() =>
  import('./V2OperationsGrid').then((m) => ({ default: m.V2OperationsGrid }))
);
const V2NotificationsPreview = lazy(() =>
  import('./V2NotificationsPreview').then((m) => ({ default: m.V2NotificationsPreview }))
);
const V2ChipSection = lazy(() =>
  import('./V2ChipSection').then((m) => ({ default: m.V2ChipSection }))
);
const V2ReliabilitySection = lazy(() =>
  import('./V2ReliabilitySection').then((m) => ({ default: m.V2ReliabilitySection }))
);
const V2EditorialQuote = lazy(() =>
  import('./V2EditorialQuote').then((m) => ({ default: m.V2EditorialQuote }))
);
const V2StudiosBand = lazy(() =>
  import('./V2StudiosBand').then((m) => ({ default: m.V2StudiosBand }))
);
const V2OnboardingStrip = lazy(() =>
  import('./V2OnboardingStrip').then((m) => ({ default: m.V2OnboardingStrip }))
);
const V2GallerySection = lazy(() =>
  import('./V2GallerySection').then((m) => ({ default: m.V2GallerySection }))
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
// Toggle to true once real studio moment photos are added to studioMoments.ts
const SHOW_STUDIO_MOMENTS = false;

class SectionErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  declare readonly props: Readonly<{ children: ReactNode }>;
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {}

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const DeferredGallerySection: React.FC = () => {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const [shouldRender, setShouldRender] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.location.hash === '#v2-gallery'
  );

  useEffect(() => {
    if (shouldRender) return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startTransition(() => setShouldRender(true));
          observer.disconnect();
        }
      },
      { rootMargin: '700px 0px', threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldRender]);

  if (!shouldRender) {
    return <div id="v2-gallery" ref={sentinelRef} className="min-h-[640px] w-full" aria-hidden="true" />;
  }

  return (
    <SectionErrorBoundary>
      <Suspense fallback={<div className="min-h-[640px] w-full" aria-hidden="true" />}>
        <V2GallerySection />
      </Suspense>
    </SectionErrorBoundary>
  );
};

const SectionDivider = () => (
  <div className="mx-auto max-w-6xl px-5 sm:px-6" aria-hidden="true">
    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
  </div>
);

const RedesignLandingPage: React.FC = () => {
  const { language } = useLanguage();
  const { hash } = useLocation();
  const [mountBelowFold, setMountBelowFold] = useState<boolean>(() =>
    Boolean(hash) || (typeof window !== 'undefined' && Boolean(window.location.hash))
  );
  const seoCopy = HOME_SEO_COPY[language];
  const faqItems = redesignCopy[language].faq.items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  }));

  useSeoMeta({
    title: seoCopy.title,
    description: seoCopy.description,
    ogImageAlt: seoCopy.imageAlt,
    canonicalPath: '/',
    robots: 'index, follow, max-image-preview:large',
    language,
    jsonLd: [
      {
        '@type': 'SoftwareApplication',
        name: 'Sesifoto',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: `${SITE_URL}/`,
        description: seoCopy.description,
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
    if (mountBelowFold) return;
    let cancelled = false;
    const trigger = () => {
      if (!cancelled) {
        startTransition(() => setMountBelowFold(true));
      }
    };
    const rafId = window.requestAnimationFrame(() => {
      window.setTimeout(trigger, 60);
    });
    const onScroll = () => trigger();
    window.addEventListener('scroll', onScroll, { passive: true, once: true });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [mountBelowFold]);

  useEffect(() => {
    const rawHash = hash || (typeof window !== 'undefined' ? window.location.hash : '');
    const targetId = rawHash.replace(/^#/, '');
    if (!targetId) return;

    if (!mountBelowFold) {
      setMountBelowFold(true);
    }

    let cancelled = false;
    let observer: ResizeObserver | null = null;
    let settleTimer: number | null = null;
    let findTimer: number | null = null;

    const cleanup = () => {
      if (cancelled) return;
      cancelled = true;
      if (findTimer !== null) window.clearInterval(findTimer);
      if (settleTimer !== null) window.clearTimeout(settleTimer);
      observer?.disconnect();
      window.removeEventListener('wheel', cleanup);
      window.removeEventListener('touchstart', cleanup);
      window.removeEventListener('keydown', onUserKey);
    };

    const onUserKey = (e: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' ', 'Home', 'End'].includes(e.key)) {
        cleanup();
      }
    };

    window.addEventListener('wheel', cleanup, { passive: true, once: true });
    window.addEventListener('touchstart', cleanup, { passive: true, once: true });
    window.addEventListener('keydown', onUserKey);

    const alignTarget = () => {
      if (cancelled) return false;
      const target = document.getElementById(targetId);
      if (!target) return false;
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
      return true;
    };

    const startStabilizing = () => {
      if (cancelled) return;
      alignTarget();
      const mainEl = document.getElementById('main-content');
      if (mainEl && typeof ResizeObserver !== 'undefined') {
        observer = new ResizeObserver(() => {
          alignTarget();
        });
        observer.observe(mainEl);
      }
      // Keep target aligned while lazy Suspense chunks finish loading above it
      settleTimer = window.setTimeout(cleanup, 1800);
    };

    if (alignTarget()) {
      startStabilizing();
    } else {
      let attempts = 0;
      findTimer = window.setInterval(() => {
        attempts += 1;
        if (alignTarget()) {
          if (findTimer !== null) window.clearInterval(findTimer);
          findTimer = null;
          startStabilizing();
        } else if (attempts >= 50) {
          cleanup();
        }
      }, 50);
    }

    return cleanup;
  }, [hash, mountBelowFold]);

  return (
    <div className="sf-redesign min-h-screen overflow-x-clip bg-[#09090B] text-[#F4F4F5]">
      <V2Navbar transparentAtTop />

      <main id="main-content" className="bg-transparent">
        <V2Hero />
        {mountBelowFold && (
          <>
            <SectionDivider />

            <Suspense fallback={<SectionPlaceholder />}>
              <V2ReliabilitySection />
            </Suspense>

            <Suspense fallback={<SectionPlaceholder />}>
              <V2StickyShowcase />
            </Suspense>

            <Suspense fallback={<SectionPlaceholder />}>
              <V2OperationsGrid />
            </Suspense>

            <Suspense fallback={<SectionPlaceholder />}>
              <V2NotificationsPreview />
            </Suspense>

            <Suspense fallback={<SectionPlaceholder />}>
              <V2ChipSection />
            </Suspense>

            <Suspense fallback={<SectionPlaceholder />}>
              <V2EditorialQuote />
            </Suspense>

            <Suspense fallback={<SectionPlaceholder />}>
              <V2TaglineReveal />
            </Suspense>

            <Suspense fallback={<SectionPlaceholder />}>
              <V2StudiosBand />
            </Suspense>

            {SHOW_STUDIO_MOMENTS && (
              <DeferredGallerySection />
            )}

            <Suspense fallback={<SectionPlaceholder />}>
              <V2OnboardingStrip />
            </Suspense>

            <SectionDivider />

            <Suspense fallback={<SectionPlaceholder />}>
              <V2Pricing />
            </Suspense>

            <Suspense fallback={<SectionPlaceholder />}>
              <V2FAQ />
            </Suspense>
          </>
        )}
      </main>

      {mountBelowFold && (
        <Suspense fallback={null}>
          <V2Footer />
        </Suspense>
      )}
    </div>
  );
};

export default RedesignLandingPage;
