import React, { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignHeroCopy } from './redesignHeroCopy';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';
import heroBg from '../../assets/hero.PNG';

const V2DashboardPreview = lazy(() =>
  import('./V2DashboardPreview').then((m) => ({ default: m.V2DashboardPreview }))
);

const DESKTOP_INITIAL_SCALE = 0.7;
const MOBILE_INITIAL_SCALE = 0.82;
const DESKTOP_HEADING_FINAL_SCALE = 0.68;
const MOBILE_HEADING_FINAL_SCALE = 0.86;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

// Smooth, immediate S-curve interpolation with no sluggish spring lag
const smoothEase = (t: number) => t * t * (3 - 2 * t);
const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

interface ScrollMetrics {
  startScrollY: number;
  endScrollY: number;
  runwayHeight: number | null;
  headingTargetX: number;
  headingTargetY: number;
  line0TargetX: number;
  line1TargetX: number;
  marqueeTargetX: number;
  marqueeTargetY: number;
  marqueeFinalScale: number;
  dashboardTargetY: number;
  finalScale: number;
}

const STUDIO_LOGOS = [
  {
    name: 'Stitch & Shutter',
    src: '/img/stitch shutter.svg',
    link: 'https://stitchshutter.sesifoto.my',
    invert: true,
    width: 140,
    height: 89,
    sizeClass: 'max-h-7 sm:max-h-9 max-w-[120px] sm:max-w-[140px]',
  },
  {
    name: 'Sedetik Studio',
    src: '/img/sedetik.webp',
    link: 'https://www.instagram.com/sedetik.studio/',
    invert: false,
    width: 146,
    height: 80,
    sizeClass: 'max-h-8 sm:max-h-10 max-w-[125px] sm:max-w-[145px]',
  },
  {
    name: 'Rangka Studio',
    src: '/img/rangka.webp',
    link: 'https://www.instagram.com/rangkastudio',
    invert: true,
    width: 124,
    height: 88,
    sizeClass: 'max-h-7 sm:max-h-8 max-w-[112px] sm:max-w-[130px]',
  },
  {
    name: 'Visual Diaries',
    src: '/img/vd.svg',
    link: 'https://www.instagram.com/the_visualdiaries/',
    invert: true,
    width: 136,
    height: 83,
    sizeClass: 'max-h-7 sm:max-h-9 max-w-[116px] sm:max-w-[136px]',
  },
  {
    name: 'Golden Ring',
    src: '/img/gr.webp',
    link: 'https://www.instagram.com/goldenring.studios/',
    invert: true,
    width: 95,
    height: 92,
    sizeClass: 'max-h-7 sm:max-h-9 max-w-[112px] sm:max-w-[130px]',
  },
  {
    name: 'Studio Deru',
    src: '/img/studio deru.svg',
    link: 'https://studioderu.sesifoto.my',
    invert: true,
    width: 132,
    height: 29,
    sizeClass: 'max-h-6 sm:max-h-8 max-w-[112px] sm:max-w-[132px]',
  },
  {
    name: 'Picxel Studio',
    src: '/img/picxel.svg',
    link: 'https://picxelstudio.sesifoto.my',
    invert: true,
    width: 132,
    height: 51,
    sizeClass: 'max-h-7 sm:max-h-9 max-w-[112px] sm:max-w-[132px]',
  },
];

export const V2Hero: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignHeroCopy[language];
  const headlineLines = copy.headline.split('\n');
  const reducedMotion = Boolean(useReducedMotion());

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const disableScrollStage = reducedMotion || !isDesktop;

  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const headingAnchorRef = useRef<HTMLDivElement | null>(null);
  const line0Ref = useRef<HTMLSpanElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const marqueeAnchorRef = useRef<HTMLDivElement | null>(null);
  const dashboardAnchorRef = useRef<HTMLDivElement | null>(null);
  const dashboardBoxRef = useRef<HTMLDivElement | null>(null);
  const peakDashboardHeightRef = useRef<number>(0);

  const [metrics, setMetrics] = useState<ScrollMetrics>({
    startScrollY: 0,
    endScrollY: 380,
    runwayHeight: null,
    headingTargetX: 0,
    headingTargetY: 36,
    line0TargetX: 0,
    line1TargetX: 0,
    marqueeTargetX: 0,
    marqueeTargetY: -120,
    marqueeFinalScale: 0.9,
    dashboardTargetY: -310,
    finalScale: 1,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => {
      peakDashboardHeightRef.current = 0;
      setIsDesktop(mq.matches);
    };
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useLayoutEffect(() => {
    if (disableScrollStage) return;

    const runwayEl = runwayRef.current;
    const stageEl = stageRef.current;
    const headingEl = headingAnchorRef.current;
    const marqueeEl = marqueeAnchorRef.current;
    const dashboardAnchorEl = dashboardAnchorRef.current;
    const dashboardBoxEl = dashboardBoxRef.current;
    if (
      !runwayEl ||
      !stageEl ||
      !headingEl ||
      !marqueeEl ||
      !dashboardAnchorEl ||
      !dashboardBoxEl
    ) {
      return;
    }

    const measure = () => {
      const viewportH = window.innerHeight || 800;
      const desktop = window.matchMedia('(min-width: 768px)').matches;
      const stageHeight = stageEl.clientHeight || viewportH;

      const stageRect = stageEl.getBoundingClientRect();
      const headingRect = headingEl.getBoundingClientRect();
      const marqueeRect = marqueeEl.getBoundingClientRect();
      const headingOffsetTop = headingRect.top - stageRect.top;
      const marqueeOffsetTop = marqueeRect.top - stageRect.top;
      const dashboardOffsetTop = dashboardAnchorEl.getBoundingClientRect().top - stageRect.top;

      const headingWidth = headingEl.offsetWidth;
      const headingHeight = headingEl.offsetHeight;
      const marqueeWidth = marqueeEl.offsetWidth;
      const marqueeHeight = marqueeEl.offsetHeight;
      const dashboardLayoutWidth = dashboardBoxEl.offsetWidth;
      const measuredDashboardHeight = dashboardBoxEl.offsetHeight;
      if (measuredDashboardHeight > peakDashboardHeightRef.current) {
        peakDashboardHeightRef.current = measuredDashboardHeight;
      }
      const dashboardHeight = peakDashboardHeightRef.current || measuredDashboardHeight;

      const initialScale = desktop ? DESKTOP_INITIAL_SCALE : MOBILE_INITIAL_SCALE;
      const initialDashboardBottom = dashboardOffsetTop + dashboardHeight * initialScale;

      // Responsive scroll travel with a hold beat so the enlarged dashboard commands the viewport before unpinning
      const baseScrollTravel = desktop
        ? Math.round(clamp(viewportH * 0.56, 400, 540))
        : Math.round(clamp(viewportH * 0.34, 210, 280));
      const scrollTravel = Math.max(
        baseScrollTravel,
        Math.ceil(initialDashboardBottom + 20 - stageHeight)
      );

      const runwayHeight = stageHeight + scrollTravel;
      const runwayTopDoc = runwayEl.getBoundingClientRect().top + window.scrollY;
      const startScrollY = Math.max(0, Math.round(runwayTopDoc));
      const endScrollY = startScrollY + scrollTravel;

      const headingFinalScale = desktop
        ? DESKTOP_HEADING_FINAL_SCALE
        : MOBILE_HEADING_FINAL_SCALE;
      const scaledHeadingWidth = headingWidth * headingFinalScale;
      const scaledHeadingHeight = headingHeight * headingFinalScale;
      const gap = desktop ? Math.round(clamp(stageHeight * 0.024, 16, 24)) : 14;
      const bottomPadding = desktop ? 20 : 16;

      const minExpandedScale = desktop
        ? DESKTOP_INITIAL_SCALE + 0.2
        : MOBILE_INITIAL_SCALE + 0.1;
      const minDashboardHeight = dashboardHeight * minExpandedScale;
      const maxTargetHeadingTop = Math.max(
        headingOffsetTop,
        stageHeight - bottomPadding - minDashboardHeight - gap - scaledHeadingHeight
      );

      // Move the left-aligned heading visibly DOWN so heading and rising dashboard converge cleanly
      const desiredHeadingShiftDown = desktop
        ? Math.round(clamp(stageHeight * 0.045, 20, 40))
        : Math.round(clamp(stageHeight * 0.025, 10, 20));
      const targetHeadingTop = Math.round(
        Math.min(maxTargetHeadingTop, headingOffsetTop + desiredHeadingShiftDown)
      );

      const idealDashboardTop = targetHeadingTop + scaledHeadingHeight + gap;
      const availableForDashboard = Math.max(240, stageHeight - idealDashboardTop - bottomPadding);
      const finalScale =
        dashboardHeight > 0
          ? clamp(availableForDashboard / dashboardHeight, minExpandedScale, 1)
          : 1;

      const finalDashboardWidth = dashboardLayoutWidth * finalScale;
      const finalDashboardLeft = stageRect.left + (stageEl.clientWidth - finalDashboardWidth) / 2;
      const finalDashboardRight = finalDashboardLeft + finalDashboardWidth;

      const maxMarqueeWidth = Math.max(220, finalDashboardWidth - scaledHeadingWidth - 28);
      const marqueeFinalScale =
        desktop && marqueeWidth > 0 ? clamp(maxMarqueeWidth / marqueeWidth, 0.72, 1) : 1;
      const scaledMarqueeHeight = marqueeHeight * marqueeFinalScale;
      const targetMarqueeTop = Math.round(idealDashboardTop - scaledMarqueeHeight - 12);

      const headingTargetX = desktop ? Math.round(finalDashboardLeft - headingRect.left) : 0;
      const headingTargetY = Math.round(targetHeadingTop - headingOffsetTop);
      const line0Width = line0Ref.current?.offsetWidth ?? headingWidth;
      const line1Width = line1Ref.current?.offsetWidth ?? headingWidth;
      const line0TargetX = desktop ? -Math.round((headingWidth - line0Width) / 2) : 0;
      const line1TargetX = desktop ? -Math.round((headingWidth - line1Width) / 2) : 0;
      const marqueeTargetX = desktop ? Math.round(finalDashboardRight - marqueeRect.right) : 0;
      const marqueeTargetY = Math.round(targetMarqueeTop - marqueeOffsetTop);
      const dashboardTargetY = Math.round(idealDashboardTop - dashboardOffsetTop);

      setMetrics((prev) => {
        if (
          prev.startScrollY === startScrollY &&
          prev.endScrollY === endScrollY &&
          prev.runwayHeight === runwayHeight &&
          prev.headingTargetX === headingTargetX &&
          prev.headingTargetY === headingTargetY &&
          prev.line0TargetX === line0TargetX &&
          prev.line1TargetX === line1TargetX &&
          prev.marqueeTargetX === marqueeTargetX &&
          prev.marqueeTargetY === marqueeTargetY &&
          Math.abs(prev.marqueeFinalScale - marqueeFinalScale) < 0.002 &&
          prev.dashboardTargetY === dashboardTargetY &&
          Math.abs(prev.finalScale - finalScale) < 0.002
        ) {
          return prev;
        }
        return {
          startScrollY,
          endScrollY,
          runwayHeight,
          headingTargetX,
          headingTargetY,
          line0TargetX,
          line1TargetX,
          marqueeTargetX,
          marqueeTargetY,
          marqueeFinalScale,
          dashboardTargetY,
          finalScale,
        };
      });
    };

    measure();

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure);
      observer.observe(stageEl);
      observer.observe(headingEl);
      observer.observe(marqueeEl);
      observer.observe(dashboardBoxEl);
    }

    const handleWindowResize = () => {
      peakDashboardHeightRef.current = 0;
      measure();
    };

    window.addEventListener('resize', handleWindowResize, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', handleWindowResize);
    };
  }, [language, disableScrollStage]);

  // Gently settle to the heading-above-dashboard focal point (or back to top) after a small initial scroll
  useEffect(() => {
    if (disableScrollStage || typeof window === 'undefined') return;

    const startY = metrics.startScrollY;
    const travel = Math.max(1, metrics.endScrollY - startY);
    const settleY = Math.round(startY + travel * 0.76);
    const minTriggerY = startY + 20;
    const maxTriggerY = settleY - 20;

    if (maxTriggerY <= minTriggerY) return;

    let lastY = window.scrollY;
    let direction: 'down' | 'up' = 'down';
    let settleTimer: number | null = null;
    let glideRaf: number | null = null;
    let isAutoScrolling = false;

    const cancelGlide = () => {
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
      if (glideRaf !== null) {
        window.cancelAnimationFrame(glideRaf);
        glideRaf = null;
      }
      isAutoScrolling = false;
    };

    const glideTo = (targetY: number) => {
      cancelGlide();
      const fromY = window.scrollY;
      const distance = targetY - fromY;
      if (Math.abs(distance) < 4) return;

      isAutoScrolling = true;
      const durationMs = Math.round(clamp(Math.abs(distance) * 2.2, 520, 860));
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = clamp(elapsed / durationMs, 0, 1);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const nextY = fromY + distance * eased;
        window.scrollTo({ top: nextY, left: 0, behavior: 'instant' as ScrollBehavior });

        if (t < 1 && isAutoScrolling) {
          glideRaf = window.requestAnimationFrame(step);
        } else {
          glideRaf = null;
          isAutoScrolling = false;
          lastY = window.scrollY;
        }
      };

      glideRaf = window.requestAnimationFrame(step);
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      if (isAutoScrolling) {
        lastY = currentY;
        return;
      }

      const delta = currentY - lastY;
      if (Math.abs(delta) > 0) {
        direction = delta > 0 ? 'down' : 'up';
      }
      lastY = currentY;

      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }

      if (currentY >= minTriggerY && currentY <= maxTriggerY) {
        settleTimer = window.setTimeout(() => {
          settleTimer = null;
          const y = window.scrollY;
          if (y < minTriggerY || y > maxTriggerY) return;
          glideTo(direction === 'down' ? settleY : startY);
        }, 150);
      }
    };

    const onUserInterrupt = () => {
      if (isAutoScrolling) cancelGlide();
    };

    const onKeyInterrupt = (e: KeyboardEvent) => {
      if (
        ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Space'].includes(e.key)
      ) {
        onUserInterrupt();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onUserInterrupt, { passive: true });
    window.addEventListener('touchstart', onUserInterrupt, { passive: true });
    window.addEventListener('keydown', onKeyInterrupt);

    return () => {
      cancelGlide();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onUserInterrupt);
      window.removeEventListener('touchstart', onUserInterrupt);
      window.removeEventListener('keydown', onKeyInterrupt);
    };
  }, [disableScrollStage, metrics.startScrollY, metrics.endScrollY]);

  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, [metrics.startScrollY, metrics.endScrollY], [0, 1]);

  const initialDashboardScale = isDesktop ? DESKTOP_INITIAL_SCALE : MOBILE_INITIAL_SCALE;
  const headingFinalScale = isDesktop
    ? DESKTOP_HEADING_FINAL_SCALE
    : MOBILE_HEADING_FINAL_SCALE;

  // Centered hero heading smoothly glides down and left-aligns above the expanded dashboard
  const headingX = useTransform(progress, [0, 0.72], [0, metrics.headingTargetX], {
    ease: smoothEase,
  });
  const headingY = useTransform(progress, [0, 0.72], [0, metrics.headingTargetY], {
    ease: smoothEase,
  });
  const headingScale = useTransform(progress, [0, 0.72], [1, headingFinalScale], {
    ease: smoothEase,
  });
  const line0X = useTransform(progress, [0, 0.72], [0, metrics.line0TargetX], {
    ease: smoothEase,
  });
  const line1X = useTransform(progress, [0, 0.72], [0, metrics.line1TargetX], {
    ease: smoothEase,
  });

  // Subheading and CTAs fade out smoothly as the dashboard rises
  const supportingCopyOpacity = useTransform(progress, [0, 0.34], [1, 0], {
    ease: easeOutQuart,
  });
  const supportingCopyY = useTransform(progress, [0, 0.4], [0, -24], {
    ease: smoothEase,
  });
  const supportingCopyScale = useTransform(progress, [0, 0.4], [1, 0.97], {
    ease: smoothEase,
  });
  const supportingCopyPointerEvents = useTransform(progress, (v) => (v >= 0.25 ? 'none' : 'auto'));
  const supportingCopyVisibility = useTransform(progress, (v) =>
    v >= 0.4 ? 'hidden' : 'visible'
  );

  // Trusted Studio marquee glides smoothly to the upper-right above the expanded dashboard
  const marqueeX = useTransform(progress, [0, 0.74], [0, metrics.marqueeTargetX], {
    ease: smoothEase,
  });
  const marqueeY = useTransform(progress, [0, 0.74], [0, metrics.marqueeTargetY], {
    ease: smoothEase,
  });
  const marqueeScale = useTransform(progress, [0, 0.74], [1, metrics.marqueeFinalScale], {
    ease: smoothEase,
  });

  // Dashboard smoothly expands to full focal size by 0.74, then holds full viewport attention before unpinning
  const dashboardScale = useTransform(
    progress,
    [0, 0.74],
    [initialDashboardScale, metrics.finalScale],
    { ease: smoothEase }
  );
  const dashboardY = useTransform(progress, [0, 0.74], [0, metrics.dashboardTargetY], {
    ease: smoothEase,
  });

  return (
    <section
      id="v2-top"
      className="relative overflow-x-clip bg-transparent pb-12 sm:pb-16"
    >
      {/* Scroll runway + sticky hero stage on desktop; clean static flow on mobile & prefers-reduced-motion */}
      <div
        ref={runwayRef}
        style={
          !disableScrollStage && metrics.runwayHeight !== null
            ? { height: `${metrics.runwayHeight}px` }
            : undefined
        }
        className={
          disableScrollStage
            ? 'relative pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-32 md:pb-24'
            : 'relative md:h-[156svh]'
        }
      >
        {/* Hero Background Image easing smoothly with multi-stop falloff into page dark surface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#09090B]"
          style={{
            maskImage:
              'linear-gradient(to bottom, black 0%, black 52%, rgba(0, 0, 0, 0.88) 64%, rgba(0, 0, 0, 0.62) 76%, rgba(0, 0, 0, 0.3) 87%, rgba(0, 0, 0, 0.08) 95%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 0%, black 52%, rgba(0, 0, 0, 0.88) 64%, rgba(0, 0, 0, 0.62) 76%, rgba(0, 0, 0, 0.3) 87%, rgba(0, 0, 0, 0.08) 95%, transparent 100%)',
          }}
        >
          <img
            src={heroBg}
            alt=""
            width={1672}
            height={941}
            decoding="async"
            fetchPriority="high"
            className="h-full w-full select-none object-cover object-top"
          />
        </div>

        {/* Soft atmospheric seam blending lower hero backdrop into the next dark section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-44 z-[5] h-[420px] overflow-visible sm:-bottom-52 sm:h-[520px]"
        >
          <div
            className="mx-auto h-full w-[128%] -translate-x-[11%] rounded-[100%] opacity-75 blur-[72px] sm:blur-[96px]"
            style={{
              background:
                'radial-gradient(ellipse 68% 54% at 50% 34%, rgba(194, 65, 12, 0.16) 0%, rgba(9, 9, 11, 0.65) 48%, rgba(9, 9, 11, 0.25) 74%, transparent 100%)',
            }}
          />
        </div>

        {/* Bell-masked soft frosted-glass mist across the section seam (zero hard top or bottom edge) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-28 z-10 h-64 backdrop-blur-md sm:-bottom-36 sm:h-80"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.65) 35%, black 55%, rgba(0, 0, 0, 0.5) 80%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.65) 35%, black 55%, rgba(0, 0, 0, 0.5) 80%, transparent 100%)',
          }}
        />

        <div
          ref={stageRef}
          className={
            disableScrollStage
              ? 'relative z-20 flex flex-col items-center'
              : 'sticky top-0 z-20 flex h-[100svh] flex-col items-center pt-24 sm:pt-28 md:pt-32 lg:pt-36'
          }
        >
          {/* Centered Editorial Hero Copy */}
          <div className="pointer-events-none relative z-20 mx-auto flex w-full flex-col items-center px-5 text-center sm:px-6 md:w-[min(88vw,1180px)] md:px-0">
            <div ref={headingAnchorRef} className="w-fit max-w-full">
              <motion.div
                style={
                  disableScrollStage
                    ? undefined
                    : {
                        x: headingX,
                        y: headingY,
                        scale: headingScale,
                        transformOrigin: 'top left',
                        willChange: 'transform',
                      }
                }
              >
                <h1
                  className={`sf-hero-rise flex flex-col items-center text-center font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:tracking-[-0.04em] md:leading-[1.04] ${
                    language === 'bm'
                      ? 'text-[clamp(1.25rem,5.5vw,2.35rem)] sm:text-[38px] md:text-[44px] lg:text-[56px] xl:text-[64px]'
                      : 'text-[32px] sm:text-5xl md:text-6xl lg:text-[64px]'
                  }`}
                >
                  {headlineLines.map((line, idx) => (
                    <motion.span
                      key={idx}
                      ref={idx === 0 ? line0Ref : idx === 1 ? line1Ref : undefined}
                      style={
                        disableScrollStage
                          ? undefined
                          : {
                              x: idx === 0 ? line0X : line1X,
                              willChange: 'transform',
                            }
                      }
                      className="inline-block w-fit whitespace-nowrap"
                    >
                      {line}
                    </motion.span>
                  ))}
                </h1>
              </motion.div>
            </div>

            <motion.div
              style={
                disableScrollStage
                  ? undefined
                  : {
                      opacity: supportingCopyOpacity,
                      y: supportingCopyY,
                      scale: supportingCopyScale,
                      pointerEvents: supportingCopyPointerEvents,
                      visibility: supportingCopyVisibility,
                      transformOrigin: 'top center',
                      willChange: 'transform, opacity',
                    }
              }
              className="flex w-full flex-col items-center"
            >
              <p className="sf-hero-rise mx-auto mt-4 max-w-[540px] text-center text-[15px] leading-[1.6] text-white/80 sm:mt-5 sm:text-base">
                {copy.subtitle}
              </p>
            </motion.div>

            {/* Centered CTA Buttons + Trusted Studio Marquee */}
            <div className="mt-6 flex w-full flex-col items-center gap-6 sm:mt-7 sm:gap-7">
              <motion.div
                style={
                  disableScrollStage
                    ? undefined
                    : {
                        opacity: supportingCopyOpacity,
                        y: supportingCopyY,
                        scale: supportingCopyScale,
                        pointerEvents: supportingCopyPointerEvents,
                        visibility: supportingCopyVisibility,
                        transformOrigin: 'top center',
                        willChange: 'transform, opacity',
                      }
                }
                className="sf-hero-rise pointer-events-auto flex shrink-0 flex-wrap items-center justify-center gap-3"
              >
                <a
                  href="https://office.sesifoto.my/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group sf-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#A93709] sm:min-h-0 sm:py-2.5"
                >
                  <span>{copy.primaryCta}</span>
                  <ArrowRightIcon size={15} className="sf-arrow-right" />
                </a>

                <a
                  href="https://studio-demo.sesifoto.my"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group sf-btn-secondary inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/[0.16] bg-[#141417] px-6 py-3 text-sm font-medium text-[#E4E4E7] hover:border-white/[0.24] hover:bg-[#1C1C21] hover:text-white sm:min-h-0 sm:py-2.5"
                >
                  <span>{copy.secondaryCta}</span>
                  <ArrowUpRightIcon
                    size={14}
                    className="sf-arrow-diag text-[#A1A1AA] group-hover:text-white"
                  />
                </a>
              </motion.div>

              <div
                ref={marqueeAnchorRef}
                className="pointer-events-auto w-full max-w-[480px] min-w-0 md:w-[480px]"
              >
                <motion.div
                  style={
                    disableScrollStage
                      ? undefined
                      : {
                          x: marqueeX,
                          y: marqueeY,
                          scale: marqueeScale,
                          transformOrigin: 'top right',
                          willChange: 'transform',
                        }
                  }
                  className="flex w-full flex-col items-center gap-2 text-center"
                >
                  <p className="text-xs font-medium text-white/80">{copy.studiosLabel}</p>

                  <div
                    data-nosnippet
                    className="w-full touch-pan-y overflow-hidden"
                    style={{
                      maskImage:
                        'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
                      WebkitMaskImage:
                        'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
                    }}
                  >
                    <div className="v2-logo-marquee flex w-max items-center gap-8 py-0.5 sm:gap-10">
                      {[...STUDIO_LOGOS, ...STUDIO_LOGOS].map((studio, idx) => {
                        const isDuplicate = idx >= STUDIO_LOGOS.length;
                        return (
                          <a
                            key={`${studio.name}-${idx}`}
                            href={studio.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={studio.name}
                            aria-hidden={isDuplicate}
                            tabIndex={isDuplicate ? -1 : undefined}
                            className="flex h-8 shrink-0 items-center justify-center rounded-lg px-1.5 transition-transform duration-200 hover:-translate-y-0.5 sm:h-9"
                          >
                            <img
                              src={studio.src}
                              alt={isDuplicate ? '' : studio.name}
                              width={studio.width}
                              height={studio.height}
                              decoding="async"
                              className={`${studio.sizeClass} w-auto object-contain opacity-80 transition-opacity duration-300 hover:opacity-100 ${
                                studio.invert ? 'brightness-0 invert' : 'contrast-110'
                              }`}
                            />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Generous Hero Breathing Room + Scroll-driven Enlarged Dashboard Showcase */}
          <div className="relative z-30 mt-8 flex w-full flex-col items-center sm:mt-10 md:mt-14 lg:mt-16">
            <div
              ref={dashboardAnchorRef}
              data-nosnippet
              className={`pointer-events-auto relative z-30 w-full ${
                disableScrollStage
                  ? 'mx-auto max-w-[1180px] px-4 sm:px-6'
                  : 'flex justify-center'
              }`}
            >
              <motion.div
                ref={dashboardBoxRef}
                style={
                  disableScrollStage
                    ? undefined
                    : {
                        scale: dashboardScale,
                        y: dashboardY,
                        transformOrigin: 'top center',
                        willChange: 'transform',
                      }
                }
                className={
                  disableScrollStage
                    ? 'w-full'
                    : 'relative w-[min(92vw,540px)] md:w-[min(88vw,1180px)]'
                }
              >
                <Suspense
                  fallback={
                    <div className="h-[190px] w-full rounded-xl border border-white/[0.08] bg-[#0B0B0D] md:h-[520px] md:rounded-2xl" />
                  }
                >
                  <V2DashboardPreview />
                </Suspense>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Architectural Raya 2026 Proof Bar below Dashboard Preview */}
      <div className="relative z-20 mx-auto mt-14 max-w-6xl px-5 sm:mt-20 sm:px-6">
        <div className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#111114]/95">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Seasonal Milestone & Directory Link */}
            <div className="flex flex-col justify-between gap-4 p-5 sm:p-7 lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#EA580C]"
                  />
                  <span className="font-mono-v2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF8A5C]">
                    {copy.badge}
                  </span>
                </div>

                <p className="mt-2.5 text-base font-medium tracking-tight text-[#F4F4F5] sm:text-lg">
                  {language === 'bm'
                    ? 'Dibuktikan sepanjang puncak tempahan musim Raya di studio seluruh Malaysia.'
                    : "Proven through Malaysia's peak Raya studio booking rush."}
                </p>
              </div>

              <div>
                <Link
                  to="/directory"
                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                >
                  <span>{copy.directoryCta}</span>
                  <ArrowRightIcon
                    size={13}
                    className="text-[#8E8E98] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </Link>
              </div>
            </div>

            {/* Right: 2-Column Hairline Metrics */}
            <div className="grid grid-cols-2 divide-x divide-white/[0.08] border-t border-white/[0.08] lg:col-span-5 lg:border-t-0 lg:border-l">
              <div className="flex flex-col justify-center p-5 sm:p-7">
                <p className="text-2xl font-semibold tracking-tight text-[#F4F4F5] tabular-nums sm:text-[1.75rem]">
                  20k+
                </p>
                <p className="mt-1 text-xs text-[#8E8E98]">
                  {language === 'bm' ? 'tempahan diproses' : 'bookings processed'}
                </p>
              </div>

              <div className="flex flex-col justify-center p-5 sm:p-7">
                <p className="text-2xl font-semibold tracking-tight text-[#F4F4F5] tabular-nums sm:text-[1.75rem]">
                  RM 3.16M+
                </p>
                <p className="mt-1 text-xs text-[#8E8E98]">
                  {language === 'bm' ? 'jualan studio' : 'studio volume'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
