import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardList,
  Clock,
  Copy,
  DollarSign,
  ExternalLink,
  Gauge,
  Gift,
  Globe,
  LayoutDashboard,
  Link2,
  Package,
  Palette,
  Plus,
  QrCode,
  RefreshCw,
  Settings,
  Settings2,
  Share2,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
  X,
  XCircle,
} from 'lucide-react';
import {
  CUSTOM_PRESET_DATA,
  CustomPresetKey,
  INITIAL_BOOKINGS,
  PortalBooking,
  RANGE_METRICS,
  RangeKey,
  SidebarTab,
} from './portalPreviewData';
import {
  HeaderPopoverKey,
  INITIAL_ACTION_ITEMS,
  INITIAL_NOTIFICATIONS,
  NotificationItem,
  Palette as ThemePalette,
  PortalHeader,
} from './PortalHeaderMenus';
import { PortalBookingsView, PortalCalendarView } from './PortalSubViews';

const SCALED_DESKTOP_WIDTH_PX = 1060;

const ACTIVE_MAIN_MENU: Array<{
  label: SidebarTab;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Calendar', icon: Calendar },
  { label: 'Bookings', icon: ClipboardList },
];

const DISABLED_MAIN_MENU: Array<{
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { label: 'Crews', icon: Users },
  { label: 'Payments', icon: DollarSign },
  { label: 'Reports', icon: TrendingUp },
];

const SETTINGS_MENU: Array<{
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { label: 'Booking rules', icon: Settings2 },
  { label: 'Availability', icon: Clock },
  { label: 'Themes & Add-ons', icon: Palette },
  { label: 'Shared Timing', icon: Link2 },
  { label: 'Packages', icon: Package },
];

const buildPalette = (dark: boolean): ThemePalette =>
  dark
    ? {
        shell: 'bg-black text-[#FAFAFA] border-[#27272A]',
        card: 'bg-[#161619]',
        mutedBg: 'bg-[#27272A]/75',
        mutedSoft: 'bg-[#27272A]/35',
        border: 'border-[#27272A]',
        text: 'text-[#FAFAFA]',
        mutedText: 'text-[#A1A1AA]',
        inputBg: 'bg-black',
      }
    : {
        shell: 'bg-white text-[#09090B] border-[#E4E4E7]',
        card: 'bg-white',
        mutedBg: 'bg-[#F4F4F5]',
        mutedSoft: 'bg-[#F4F4F5]/70',
        border: 'border-[#E4E4E7]',
        text: 'text-[#09090B]',
        mutedText: 'text-[#71717A]',
        inputBg: 'bg-white',
      };

export const V2DashboardPreview: React.FC = () => {
  const [activeNav, setActiveNav] = useState<SidebarTab>('Dashboard');
  const [isDark, setIsDark] = useState(true);
  const [wipeFromDark, setWipeFromDark] = useState<boolean | null>(null);
  const [wipeKey, setWipeKey] = useState(0);
  const [range, setRange] = useState<RangeKey>('7D');
  const [customPreset, setCustomPreset] = useState<CustomPresetKey>('1–10 Dec');

  const [bookings, setBookings] = useState<PortalBooking[]>(INITIAL_BOOKINGS);
  const [testMode, setTestMode] = useState(false);
  const [confirmModeOpen, setConfirmModeOpen] = useState(false);

  // Reference image Getting started checklist state
  const [gettingStartedDismissed, setGettingStartedDismissed] = useState(false);
  const [gettingStartedDone, setGettingStartedDone] = useState<Record<string, boolean>>({});

  // Functional header menus state (Actions, Credits, Notifications, Theme)
  const [openPopover, setOpenPopover] = useState<HeaderPopoverKey>(null);
  const [resolvedActions, setResolvedActions] = useState<Record<string, boolean>>({});
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [copiedWebsite, setCopiedWebsite] = useState(false);
  const [copiedReferral, setCopiedReferral] = useState(false);

  // Interactive Booking & New Booking modals
  const [selectedBooking, setSelectedBooking] = useState<PortalBooking | null>(null);
  const [newBookingOpen, setNewBookingOpen] = useState(false);
  const [newBookingName, setNewBookingName] = useState('');
  const [newBookingTheme, setNewBookingTheme] = useState('Rumah Raya Nostalgia');
  const [newBookingSlot, setNewBookingSlot] = useState('15:30');

  const reducedMotion = useReducedMotion();

  const [isDesktopMd, setIsDesktopMd] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const [dashboardBodyHeight, setDashboardBodyHeight] = useState<number | null>(null);
  const [mobileScaleMetrics, setMobileScaleMetrics] = useState<{
    scale: number;
    height: number | null;
  }>({ scale: 0.34, height: null });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktopMd(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Close open header dropdown when clicking outside preview or pressing Escape
  useEffect(() => {
    if (!openPopover || typeof document === 'undefined') return;
    const onPointerDown = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPopover(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openPopover]);

  // Measure Dashboard natural workspace height so Calendar & Bookings match it identically
  useLayoutEffect(() => {
    if (activeNav !== 'Dashboard') return;
    const el = workspaceRef.current;
    if (!el) return;

    const measureBody = () => {
      const next = el.offsetHeight;
      if (next > 0) {
        setDashboardBodyHeight((prev) => (prev === next ? prev : next));
      }
    };

    measureBody();
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measureBody);
      observer.observe(el);
    }
    window.addEventListener('resize', measureBody, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measureBody);
    };
  }, [activeNav, gettingStartedDismissed, isDesktopMd]);

  useLayoutEffect(() => {
    if (isDesktopMd) return;
    const wrapperEl = wrapperRef.current;
    const canvasEl = canvasRef.current;
    if (!wrapperEl || !canvasEl) return;

    const measure = () => {
      const containerWidth = wrapperEl.clientWidth;
      const naturalHeight = canvasEl.offsetHeight;
      if (containerWidth <= 0 || naturalHeight <= 0) return;

      const nextScale = Math.min(1, containerWidth / SCALED_DESKTOP_WIDTH_PX);
      const nextHeight = Math.round(naturalHeight * nextScale);

      setMobileScaleMetrics((prev) => {
        if (Math.abs(prev.scale - nextScale) < 0.002 && prev.height === nextHeight) {
          return prev;
        }
        return { scale: nextScale, height: nextHeight };
      });
    };

    measure();
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure);
      observer.observe(wrapperEl);
      observer.observe(canvasEl);
    }
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [isDesktopMd, activeNav, gettingStartedDismissed]);

  const extraBookingsCount = Math.max(0, bookings.length - INITIAL_BOOKINGS.length);
  const extraSalesTotal = bookings
    .slice(0, extraBookingsCount)
    .reduce((sum, b) => sum + b.amount, 0);

  const baseMetrics = range === 'Custom' ? CUSTOM_PRESET_DATA[customPreset] : RANGE_METRICS[range];
  const displaySales = baseMetrics.sales + extraSalesTotal;
  const displayBookings = baseMetrics.bookingsCount + extraBookingsCount;
  const bookedSlots = baseMetrics.bookedSlotsOffset + bookings.slice(0, 3).length;
  const utilizationPct = Math.min(
    100,
    Number(((bookedSlots / baseMetrics.totalAvailableSlots) * 100).toFixed(2))
  );
  const upcomingConfirmed = bookings.filter((b) => b.status === 'confirmed').slice(0, 3);
  const gettingStartedCount = ['cal', 'bk', 'pay'].filter((k) => gettingStartedDone[k]).length;

  const handleToggleTheme = () => {
    setOpenPopover(null);
    if (reducedMotion) {
      setIsDark((d) => !d);
      return;
    }
    setWipeFromDark(isDark);
    setIsDark((d) => !d);
    setWipeKey((k) => k + 1);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    window.setTimeout(() => setIsRefreshing(false), 550);
  };

  const handleShareWebsite = () => {
    setCopiedWebsite(true);
    navigator.clipboard?.writeText('https://studio-demo.sesifoto.my').catch(() => {});
    window.setTimeout(() => setCopiedWebsite(false), 1800);
  };

  const handleCopyReferral = () => {
    setCopiedReferral(true);
    navigator.clipboard?.writeText('https://office.sesifoto.my/register?ref=STUDIOKU26').catch(() => {});
    window.setTimeout(() => setCopiedReferral(false), 1800);
  };

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newBookingName.trim() || 'Farah & Family';
    const price = newBookingTheme === 'Mediterranean Raya Villa' ? 180 : 280;
    const nextNum = 842 + extraBookingsCount;
    const created: PortalBooking = {
      id: `bk-${nextNum}`,
      bookingNumber: `SF-2026-${nextNum}`,
      dayLabel: '11 Dec',
      dateISO: '2026-12-11',
      time: newBookingSlot,
      endTime: newBookingSlot === '15:30' ? '16:00' : '21:00',
      relative: 'Tomorrow',
      customerName: cleanName,
      whatsapp: '+60 12-889 1024',
      themeName: newBookingTheme,
      packageName: 'Raya Keluarga (6 Pax)',
      photographer: 'Amirul Hakim',
      amount: price,
      status: 'confirmed',
      paymentStatus: testMode ? 'pending' : 'paid',
      checkedIn: false,
      isTestBooking: testMode,
    };
    setBookings((prev) => [created, ...prev]);
    setGettingStartedDone((prev) => ({ ...prev, bk: true }));
    setNewBookingName('');
    setNewBookingOpen(false);
  };

  const handleToggleCheckIn = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, checkedIn: !b.checkedIn } : b))
    );
    setSelectedBooking((prev) =>
      prev && prev.id === bookingId ? { ...prev, checkedIn: !prev.checkedIn } : prev
    );
  };

  const renderPortalSurface = (surfaceDark: boolean, interactive: boolean) => {
    const palette = buildPalette(surfaceDark);
    const layerId = interactive ? 'live' : 'frozen';

    return (
      <div
        onClick={() => interactive && openPopover && setOpenPopover(null)}
        className={`flex w-full rounded-xl border md:rounded-2xl ${palette.border} ${
          surfaceDark ? 'bg-black text-[#FAFAFA]' : 'bg-white text-[#09090B]'
        }`}
      >
        {/* Left Sidebar */}
        <aside
          className={`relative z-20 flex w-52 shrink-0 flex-col justify-between rounded-l-xl border-r px-3 py-3.5 md:rounded-l-2xl ${
            palette.border
          } ${surfaceDark ? 'bg-black' : 'bg-white'}`}
        >
          <div className="space-y-4">
            <div className="flex h-8 items-center justify-center">
              <img
                src={surfaceDark ? '/img/sesifoto-logo-dark.webp' : '/img/sesifoto-logo-light.webp'}
                alt="Sesifoto"
                width={112}
                height={26}
                className="h-5 w-auto object-contain"
              />
            </div>

            <div>
              <p className={`px-2 text-[10.5px] font-medium ${palette.mutedText}`}>Main</p>
              <div className="mt-1.5 space-y-0.5 text-xs">
                {ACTIVE_MAIN_MENU.map(({ label, icon: Icon }) => {
                  const selected = activeNav === label;
                  return (
                    <button
                      key={label}
                      type="button"
                      title={label}
                      aria-current={selected ? 'page' : undefined}
                      onClick={(e) => {
                        if (!interactive) return;
                        e.stopPropagation();
                        setOpenPopover(null);
                        setActiveNav(label);
                      }}
                      className={`relative z-10 flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition-colors ${
                        selected
                          ? 'bg-[#A1A1AA]/10 font-medium text-[#EA580B]'
                          : `${palette.mutedText} ${
                              surfaceDark
                                ? 'hover:bg-white/[0.05] hover:text-white'
                                : 'hover:bg-black/[0.05] hover:text-[#09090B]'
                            }`
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{label}</span>
                      {selected && (
                        <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580B]" />
                      )}
                    </button>
                  );
                })}

                {DISABLED_MAIN_MENU.map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    disabled
                    aria-disabled="true"
                    title={`${label} (preview only)`}
                    className={`flex w-full cursor-not-allowed items-center gap-2 rounded-md px-2.5 py-1.5 text-left opacity-45 ${palette.mutedText}`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className={`px-2 text-[10.5px] font-medium ${palette.mutedText}`}>Settings</p>
              <div className="mt-1.5 space-y-0.5 text-xs">
                {SETTINGS_MENU.map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    disabled
                    aria-disabled="true"
                    title={label}
                    className={`flex w-full cursor-default items-center gap-2 rounded-md px-2.5 py-1 text-left opacity-50 ${palette.mutedText}`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  interactive &&
                  document.getElementById('v2-features')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
                }
                className={`group mt-2.5 flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-dashed px-2.5 py-2 text-left transition-colors duration-200 ${
                  surfaceDark
                    ? 'border-white/[0.12] bg-[#0B0B0D] hover:border-[#EA580B]/45 hover:bg-[#111114]'
                    : 'border-[#D4D4D8] bg-[#FAFAFA] hover:border-[#EA580B]/50 hover:bg-[#F4F4F5]'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#FF8A5C]">More features await</p>
                  <p className={`mt-0.5 truncate text-[10px] ${palette.mutedText}`}>
                    Coupons, pricing &amp; more
                  </p>
                </div>
                <ArrowRight className="h-3 w-3 shrink-0 text-[#71717A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#FF8A5C]" />
              </button>
            </div>
          </div>

          <div className={`mt-4 rounded-lg border px-2.5 py-2 ${palette.border} ${palette.mutedSoft}`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ring-4 ${
                    testMode
                      ? 'bg-amber-500 ring-amber-500/20'
                      : 'bg-emerald-500 ring-emerald-500/20'
                  }`}
                />
                <div className="flex min-w-0 flex-col">
                  <span className={`truncate text-[11px] font-medium leading-tight ${palette.text}`}>
                    {testMode ? 'Test mode' : 'Live mode'}
                  </span>
                  <span className={`text-[10px] leading-tight ${palette.mutedText}`}>Payments</span>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={!testMode}
                aria-label={testMode ? 'Switch to Live Mode' : 'Switch to Test Mode'}
                onClick={() => interactive && setConfirmModeOpen(true)}
                className={`relative inline-flex h-[18px] w-8 shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-colors ${
                  testMode ? 'bg-amber-500/75' : 'bg-emerald-500'
                }`}
              >
                <span
                  className={`pointer-events-none block h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform ${
                    testMode ? 'translate-x-0.5' : 'translate-x-[15px]'
                  }`}
                />
              </button>
            </div>
          </div>
        </aside>

        {/* SidebarInset: Top Header Bar + Main Studio Content */}
        <div
          className={`relative flex min-w-0 flex-1 flex-col rounded-r-xl md:rounded-r-2xl ${
            surfaceDark ? 'bg-black' : 'bg-white'
          }`}
        >
          <PortalHeader
            activeNavLabel={activeNav}
            openPopover={openPopover}
            onTogglePopover={(key) => setOpenPopover((p) => (p === key ? null : key))}
            onClosePopover={() => setOpenPopover(null)}
            actionItems={INITIAL_ACTION_ITEMS}
            resolvedActions={resolvedActions}
            onToggleActionResolved={(id) =>
              setResolvedActions((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            notifications={notifications}
            onMarkNotificationRead={(id) =>
              setNotifications((prev) =>
                prev.map((n) => (n.id === id ? { ...n, read: true } : n))
              )
            }
            onMarkAllNotificationsRead={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
            }
            isDark={surfaceDark}
            onToggleTheme={handleToggleTheme}
            palette={palette}
            interactive={interactive}
          />

          <div
            ref={interactive ? workspaceRef : undefined}
            style={
              activeNav !== 'Dashboard' && dashboardBodyHeight !== null
                ? { height: `${dashboardBodyHeight}px` }
                : undefined
            }
            className={activeNav === 'Dashboard' ? 'p-4' : 'overflow-hidden p-4'}
          >
            {activeNav === 'Dashboard' && (
              <div className="space-y-3">
                {/* 1. Greeting + Date Range Filter Bar */}
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p
                      className={`text-[9.5px] font-medium uppercase tracking-[0.16em] ${palette.mutedText}`}
                    >
                      THU, 10 DEC 2026
                    </p>
                    <h2 className={`text-xl font-bold leading-tight tracking-tight ${palette.text}`}>
                      Good evening, Studio
                    </h2>
                    <p className={`text-[11px] ${palette.mutedText}`}>
                      Ops and performance for Self Bookings.
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {range === 'Custom' && (
                      <div
                        className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] ${palette.border} ${palette.mutedSoft}`}
                      >
                        {(['1–10 Dec', 'Last 14D', 'Nov 2026'] as const).map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => interactive && setCustomPreset(preset)}
                            className={`rounded px-1.5 py-0.5 font-medium transition-colors ${
                              customPreset === preset
                                ? 'bg-[#EA580B] text-white'
                                : `${palette.mutedText} hover:text-[#EA580B]`
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                    )}

                    <LayoutGroup id={`v2-dashboard-range-tabs-${layerId}`}>
                      <div
                        role="group"
                        aria-label="Dashboard date range"
                        className={`inline-flex items-center rounded-lg border p-0.5 text-[11px] ${palette.border} ${palette.mutedSoft}`}
                      >
                        {(['Today', '7D', 'All', 'Custom'] as const).map((tab) => {
                          const active = range === tab;
                          return (
                            <button
                              key={tab}
                              type="button"
                              aria-pressed={active}
                              onClick={() => interactive && setRange(tab)}
                              className={`relative isolate cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
                                active
                                  ? palette.text
                                  : surfaceDark
                                  ? 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                                  : 'text-[#71717A] hover:text-[#09090B]'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId={
                                    reducedMotion || !interactive
                                      ? undefined
                                      : `v2-dashboard-range-pill-${layerId}`
                                  }
                                  aria-hidden="true"
                                  transition={
                                    reducedMotion
                                      ? { duration: 0 }
                                      : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                                  }
                                  className={`absolute inset-0 -z-10 rounded-md shadow-sm ${
                                    surfaceDark ? 'bg-black' : 'bg-white'
                                  }`}
                                />
                              )}
                              {tab}
                            </button>
                          );
                        })}
                      </div>
                    </LayoutGroup>

                    <button
                      type="button"
                      title="Refresh dashboard"
                      onClick={() => interactive && handleRefresh()}
                      className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border ${palette.border} ${palette.inputBg} ${palette.mutedText} transition-colors hover:border-[#EA580B]/50`}
                    >
                      <RefreshCw
                        className={`h-3 w-3 ${isRefreshing ? 'animate-spin text-[#EA580B]' : ''}`}
                      />
                    </button>
                  </div>
                </div>

                {/* 2. Side-by-Side "YOUR WEBSITE" & "REFER & EARN" Strips */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div
                    className={`relative overflow-hidden rounded-xl border px-2.5 py-1.5 shadow-sm ${palette.border} ${
                      surfaceDark ? 'bg-black' : 'bg-white'
                    }`}
                  >
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#EA580B]/40 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#EA580B]/10 text-[#EA580B]">
                          <Globe className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-[8.5px] font-semibold uppercase tracking-[0.14em] ${palette.mutedText}`}
                          >
                            Your website
                          </p>
                          <a
                            href="https://studio-demo.sesifoto.my"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`block truncate text-xs font-medium transition-colors hover:text-[#EA580B] ${palette.text}`}
                          >
                            studio-demo.sesifoto.my
                          </a>
                        </div>
                      </div>

                      <div className={`flex shrink-0 items-center gap-0.5 border-l pl-1.5 ${palette.border}`}>
                        <span
                          title="Subdomain configured"
                          className={`flex h-6 w-6 items-center justify-center rounded-md opacity-65 ${palette.mutedText}`}
                        >
                          <Settings className="h-3 w-3" />
                        </span>
                        <a
                          href="https://studio-demo.sesifoto.my"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open demo studio website"
                          className={`flex h-6 w-6 items-center justify-center rounded-md ${palette.mutedText} transition-colors hover:text-[#EA580B]`}
                        >
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <button
                          type="button"
                          onClick={() => interactive && handleShareWebsite()}
                          className="inline-flex h-6 cursor-pointer items-center gap-1 rounded-md bg-[#EA580B] px-2 text-[10.5px] font-medium text-white transition-colors hover:bg-[#C2410C]"
                        >
                          {copiedWebsite ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <Share2 className="h-3 w-3" />
                          )}
                          <span>{copiedWebsite ? 'Copied!' : 'Share'}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`relative overflow-hidden rounded-xl border px-2.5 py-1.5 shadow-sm ${palette.border} ${
                      surfaceDark ? 'bg-black' : 'bg-white'
                    }`}
                  >
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#EA580B]/40 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#EA580B]/10 text-[#EA580B]">
                          <Gift className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-[8.5px] font-semibold uppercase tracking-[0.14em] ${palette.mutedText}`}
                          >
                            Refer &amp; Earn
                          </p>
                          <p className={`truncate text-xs font-medium ${palette.text}`}>
                            Get up to 120 free days · 20% off for friends
                          </p>
                        </div>
                      </div>

                      <div className={`flex shrink-0 items-center gap-1 border-l pl-1.5 ${palette.border}`}>
                        <button
                          type="button"
                          title="Copy referral link"
                          onClick={() => interactive && handleCopyReferral()}
                          className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-md ${palette.mutedText} transition-colors hover:text-[#EA580B]`}
                        >
                          {copiedReferral ? (
                            <Check className="h-3 w-3 text-[#EA580B]" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => interactive && handleCopyReferral()}
                          className="inline-flex h-6 cursor-pointer items-center gap-1 rounded-md bg-[#EA580B] px-2 text-[10.5px] font-medium text-white transition-colors hover:bg-[#C2410C]"
                        >
                          <span>{copiedReferral ? 'Copied' : 'Invite'}</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Getting started Bar */}
                {!gettingStartedDismissed && (
                  <div className={`rounded-xl border px-3.5 py-2.5 ${palette.border} ${palette.card}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs">
                        <span className={`font-semibold ${palette.text}`}>Getting started</span>
                        <span className={`text-[11px] ${palette.mutedText}`}>
                          {gettingStartedCount} of 3 done
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => interactive && setGettingStartedDismissed(true)}
                        className={`inline-flex cursor-pointer items-center gap-1 text-[11px] transition-colors ${palette.mutedText} ${
                          surfaceDark ? 'hover:text-white' : 'hover:text-[#09090B]'
                        }`}
                      >
                        <X className="h-3 w-3" />
                        <span>Dismiss</span>
                      </button>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {[
                        {
                          key: 'cal',
                          num: '1',
                          label: 'Open your calendar',
                          onAction: () => {
                            setGettingStartedDone((p) => ({ ...p, cal: true }));
                            setActiveNav('Calendar');
                          },
                        },
                        {
                          key: 'bk',
                          num: '2',
                          label: 'Create or review a booking',
                          onAction: () => {
                            setGettingStartedDone((p) => ({ ...p, bk: true }));
                            setActiveNav('Bookings');
                          },
                        },
                        {
                          key: 'pay',
                          num: '3',
                          label: 'Check payments',
                          onAction: () => {
                            setGettingStartedDone((p) => ({ ...p, pay: true }));
                          },
                        },
                      ].map((step) => {
                        const done = Boolean(gettingStartedDone[step.key]);
                        return (
                          <button
                            key={step.key}
                            type="button"
                            onClick={() => interactive && step.onAction()}
                            className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1 text-[11px] transition-colors ${
                              done
                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                                : `${palette.border} ${
                                    surfaceDark
                                      ? 'bg-black/40 hover:border-[#EA580B]/45'
                                      : 'bg-[#FAFAFA] hover:border-[#EA580B]/45'
                                  } ${palette.text}`
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full border text-[9.5px] font-semibold ${
                                done
                                  ? 'border-emerald-500 bg-emerald-500 text-white'
                                  : `${palette.border} ${palette.mutedText}`
                              }`}
                            >
                              {done ? <Check className="h-2.5 w-2.5" /> : step.num}
                            </span>
                            <span>{step.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 4. 4 Pure Informational KPI Cards */}
                <div className="grid grid-cols-4 gap-2.5">
                  <div className={`rounded-xl border px-3.5 py-3 ${palette.border} ${palette.card}`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-medium ${palette.text}`}>Range sales</span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-orange-500/10 text-orange-400">
                        <Wallet className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-lg font-semibold tracking-tight tabular-nums ${palette.text}`}
                    >
                      RM {displaySales.toLocaleString()}.00
                    </p>
                    <p className={`mt-1.5 text-[10.5px] ${palette.mutedText}`}>
                      {baseMetrics.salesDelta !== null ? (
                        <>
                          <span className="inline-flex items-center rounded bg-emerald-500/10 px-1 py-0.5 font-medium text-emerald-400">
                            ↗ {baseMetrics.salesDelta}%
                          </span>{' '}
                          vs last period
                        </>
                      ) : (
                        'All-time total'
                      )}
                    </p>
                  </div>

                  <div className={`rounded-xl border px-3.5 py-3 ${palette.border} ${palette.card}`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-medium ${palette.text}`}>Range bookings</span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-500/10 text-blue-400">
                        <CalendarCheck className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-lg font-semibold tracking-tight tabular-nums ${palette.text}`}
                    >
                      {displayBookings}
                    </p>
                    <p className={`mt-1.5 text-[10.5px] ${palette.mutedText}`}>
                      {baseMetrics.bookingsDelta !== null ? (
                        <>
                          <span className="inline-flex items-center rounded bg-emerald-500/10 px-1 py-0.5 font-medium text-emerald-400">
                            ↗ {baseMetrics.bookingsDelta}%
                          </span>{' '}
                          vs last period
                        </>
                      ) : (
                        'All-time sessions'
                      )}
                    </p>
                  </div>

                  <div className={`rounded-xl border px-3.5 py-3 ${palette.border} ${palette.card}`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-medium ${palette.text}`}>Slot utilization</span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-400">
                        <Gauge className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-lg font-semibold tracking-tight tabular-nums ${palette.text}`}
                    >
                      {utilizationPct.toFixed(2)}%
                    </p>
                    <div className={`mt-2 h-1.5 w-full overflow-hidden rounded-full ${palette.mutedBg}`}>
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-[width] duration-300"
                        style={{ width: `${utilizationPct}%` }}
                      />
                    </div>
                    <p className={`mt-1 text-[10px] ${palette.mutedText}`}>
                      {bookedSlots} of {baseMetrics.totalAvailableSlots} slots booked
                    </p>
                  </div>

                  <div className={`rounded-xl border px-3.5 py-3 ${palette.border} ${palette.card}`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-medium ${palette.text}`}>
                        Cancellation rate
                      </span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-md ${palette.mutedBg} ${palette.mutedText}`}
                      >
                        <XCircle className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-lg font-semibold tracking-tight tabular-nums ${palette.text}`}
                    >
                      {range === 'All' ? '0.6%' : '0%'}
                    </p>
                    <p className={`mt-1.5 text-[10.5px] ${palette.mutedText}`}>
                      {baseMetrics.cancelledCount} cancelled
                    </p>
                  </div>
                </div>

                {/* 5. Lower Split: Next up (col-span-8) + Quick actions (col-span-4) */}
                <div className="grid grid-cols-12 items-start gap-2.5">
                  <div className={`col-span-8 rounded-xl border p-4 ${palette.border} ${palette.card}`}>
                    <div className="flex items-center justify-between gap-2 pb-2">
                      <div>
                        <p className={`text-sm font-semibold ${palette.text}`}>Next up</p>
                        <p className={`text-[11px] ${palette.mutedText}`}>
                          Upcoming confirmed sessions
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => interactive && setActiveNav('Calendar')}
                        className={`inline-flex cursor-pointer items-center gap-0.5 text-xs font-medium ${palette.mutedText} transition-colors hover:text-[#EA580B]`}
                      >
                        <span>Calendar</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div
                      className={`divide-y ${
                        surfaceDark ? 'divide-[#27272A]/70' : 'divide-[#E4E4E7]'
                      }`}
                    >
                      {upcomingConfirmed.map((session) => (
                        <button
                          key={session.id}
                          type="button"
                          onClick={() => interactive && setSelectedBooking(session)}
                          className={`group flex w-full cursor-pointer items-center gap-3 rounded-md px-1.5 py-2 text-left transition-colors ${
                            surfaceDark ? 'hover:bg-white/[0.03]' : 'hover:bg-black/[0.03]'
                          }`}
                        >
                          <div
                            className={`flex h-10 w-14 shrink-0 flex-col items-center justify-center rounded-md text-[10.5px] font-medium ${palette.mutedBg} ${palette.text}`}
                          >
                            <span>{session.dayLabel}</span>
                            <span className={`text-[10px] ${palette.mutedText}`}>{session.time}</span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className={`truncate text-xs font-medium ${palette.text}`}>
                                {session.customerName}
                              </span>
                              {session.relative && (
                                <span className="shrink-0 rounded bg-[#EA580B]/15 px-1.5 py-0.5 text-[9px] font-medium text-[#EA580B]">
                                  {session.relative}
                                </span>
                              )}
                            </div>
                            <p className={`truncate text-[10.5px] ${palette.mutedText}`}>
                              {session.themeName} · {session.time}–{session.endTime}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${
                              session.checkedIn
                                ? 'border-emerald-500/45 bg-emerald-500/10 text-emerald-400'
                                : 'border-blue-500/45 bg-blue-500/10 text-blue-400'
                            }`}
                          >
                            {session.checkedIn ? 'Checked in' : 'Confirmed'}
                          </span>
                          <ChevronRight
                            className={`h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 ${palette.mutedText}`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={`col-span-4 rounded-xl border p-4 ${palette.border} ${palette.card}`}>
                    <p className={`text-sm font-semibold ${palette.text}`}>Quick actions</p>
                    <p className={`text-[11px] ${palette.mutedText}`}>Daily studio shortcuts</p>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => interactive && setNewBookingOpen(true)}
                        className={`flex cursor-pointer flex-col items-start gap-1.5 rounded-lg border px-3 py-2.5 text-left transition-colors ${palette.border} ${
                          surfaceDark
                            ? 'bg-black/45 hover:border-[#EA580B]/50'
                            : 'bg-[#FAFAFA] hover:border-[#EA580B]/50'
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5 text-[#EA580B]" />
                        <span className={`text-[11px] font-medium ${palette.text}`}>
                          New booking
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          interactive &&
                          upcomingConfirmed[0] &&
                          setSelectedBooking(upcomingConfirmed[0])
                        }
                        className={`flex cursor-pointer flex-col items-start gap-1.5 rounded-lg border px-3 py-2.5 text-left transition-colors ${palette.border} ${
                          surfaceDark
                            ? 'bg-black/45 hover:border-emerald-500/50'
                            : 'bg-[#FAFAFA] hover:border-emerald-500/50'
                        }`}
                      >
                        <UserCheck className="h-3.5 w-3.5 text-emerald-400" />
                        <span className={`text-[11px] font-medium ${palette.text}`}>Check-in</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => interactive && setActiveNav('Calendar')}
                        className={`flex cursor-pointer flex-col items-start gap-1.5 rounded-lg border px-3 py-2.5 text-left transition-colors ${palette.border} ${
                          surfaceDark
                            ? 'bg-black/45 hover:border-blue-500/50'
                            : 'bg-[#FAFAFA] hover:border-blue-500/50'
                        }`}
                      >
                        <CalendarDays className="h-3.5 w-3.5 text-blue-400" />
                        <span className={`text-[11px] font-medium ${palette.text}`}>Calendar</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => interactive && setActiveNav('Bookings')}
                        className={`flex cursor-pointer flex-col items-start gap-1.5 rounded-lg border px-3 py-2.5 text-left transition-colors ${palette.border} ${
                          surfaceDark
                            ? 'bg-black/45 hover:border-orange-500/50'
                            : 'bg-[#FAFAFA] hover:border-orange-500/50'
                        }`}
                      >
                        <ClipboardList className="h-3.5 w-3.5 text-orange-400" />
                        <span className={`text-[11px] font-medium ${palette.text}`}>
                          All bookings
                        </span>
                      </button>
                    </div>

                    <div
                      className={`mt-3 flex items-center justify-between rounded-lg px-3 py-2 text-[11px] ${palette.mutedBg}`}
                    >
                      <span className={palette.mutedText}>Active photographers</span>
                      <span className={`font-semibold tabular-nums ${palette.text}`}>6 / 6</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeNav === 'Calendar' && (
              <PortalCalendarView
                bookings={bookings}
                onSelectBooking={(b) => interactive && setSelectedBooking(b)}
                onOpenNewBooking={(slot) => {
                  if (!interactive) return;
                  if (slot) setNewBookingSlot(slot);
                  setNewBookingOpen(true);
                }}
                palette={palette}
                isDark={surfaceDark}
              />
            )}

            {activeNav === 'Bookings' && (
              <PortalBookingsView
                bookings={bookings}
                testMode={testMode}
                onSelectBooking={(b) => interactive && setSelectedBooking(b)}
                onOpenNewBooking={() => interactive && setNewBookingOpen(true)}
                palette={palette}
                isDark={surfaceDark}
              />
            )}
          </div>

          {/* Interactive Booking Detail + Check-in Modal */}
          {interactive && selectedBooking && (
            <div className="absolute inset-0 z-40 flex items-center justify-center rounded-r-2xl bg-black/55 p-4 backdrop-blur-[2px]">
              <div
                className={`w-full max-w-sm rounded-xl border p-4 shadow-2xl ${palette.border} ${
                  surfaceDark ? 'bg-[#09090B]' : 'bg-white'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#EA580B]">
                      #{selectedBooking.bookingNumber}
                    </span>
                    <h3 className={`text-base font-semibold ${palette.text}`}>
                      {selectedBooking.customerName}
                    </h3>
                    <p className={`text-xs ${palette.mutedText}`}>{selectedBooking.whatsapp}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedBooking(null)}
                    className={`rounded p-1 ${palette.mutedText} hover:text-[#EA580B]`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div
                  className={`mt-3 space-y-2 rounded-lg border p-3 text-xs ${palette.border} ${palette.mutedSoft}`}
                >
                  <div className="flex justify-between">
                    <span className={palette.mutedText}>Theme</span>
                    <span className={`font-medium ${palette.text}`}>{selectedBooking.themeName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={palette.mutedText}>Slot</span>
                    <span className={`font-medium ${palette.text}`}>
                      {selectedBooking.dayLabel} · {selectedBooking.time}–{selectedBooking.endTime}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className={palette.mutedText}>Photographer</span>
                    <span className={`font-medium ${palette.text}`}>{selectedBooking.photographer}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={palette.mutedText}>Total</span>
                    <span className="font-semibold text-emerald-500">
                      RM {selectedBooking.amount}.00 ({selectedBooking.paymentStatus.replace('_', ' ')})
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleCheckIn(selectedBooking.id)}
                    className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-white transition-colors ${
                      selectedBooking.checkedIn
                        ? 'bg-emerald-600 hover:bg-emerald-700'
                        : 'bg-[#EA580B] hover:bg-[#C2410C]'
                    }`}
                  >
                    <QrCode className="h-3.5 w-3.5" />
                    <span>{selectedBooking.checkedIn ? 'Checked in ✓' : 'Check in customer'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedBooking(null)}
                    className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-medium ${palette.border} ${palette.text}`}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Interactive New Booking Modal */}
          {interactive && newBookingOpen && (
            <div className="absolute inset-0 z-40 flex items-center justify-center rounded-r-2xl bg-black/55 p-4 backdrop-blur-[2px]">
              <form
                onSubmit={handleCreateBooking}
                className={`w-full max-w-sm rounded-xl border p-4 shadow-2xl ${palette.border} ${
                  surfaceDark ? 'bg-[#09090B]' : 'bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className={`text-sm font-semibold ${palette.text}`}>New studio booking</h3>
                  <button
                    type="button"
                    onClick={() => setNewBookingOpen(false)}
                    className={`rounded p-1 ${palette.mutedText}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 space-y-2.5 text-xs">
                  <div>
                    <label className={`mb-1 block text-[11px] font-medium ${palette.mutedText}`}>
                      Customer name
                    </label>
                    <input
                      type="text"
                      value={newBookingName}
                      onChange={(e) => setNewBookingName(e.target.value)}
                      placeholder="e.g. Farah & Family"
                      className={`h-8 w-full rounded-md border px-2.5 ${palette.border} ${palette.inputBg} ${palette.text} focus:border-[#EA580B] focus:outline-none`}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={`mb-1 block text-[11px] font-medium ${palette.mutedText}`}>
                        Theme
                      </label>
                      <select
                        value={newBookingTheme}
                        onChange={(e) => setNewBookingTheme(e.target.value)}
                        className={`h-8 w-full rounded-md border px-2 ${palette.border} ${palette.inputBg} ${palette.text}`}
                      >
                        <option>Rumah Raya Nostalgia</option>
                        <option>Mediterranean Raya Villa</option>
                        <option>The Grand Heritage</option>
                      </select>
                    </div>
                    <div>
                      <label className={`mb-1 block text-[11px] font-medium ${palette.mutedText}`}>
                        Time slot
                      </label>
                      <select
                        value={newBookingSlot}
                        onChange={(e) => setNewBookingSlot(e.target.value)}
                        className={`h-8 w-full rounded-md border px-2 ${palette.border} ${palette.inputBg} ${palette.text}`}
                      >
                        <option>15:30</option>
                        <option>20:30</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setNewBookingOpen(false)}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium ${palette.border} ${palette.text}`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-lg bg-[#EA580B] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#C2410C]"
                  >
                    Create booking
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Payment Mode Confirmation AlertDialog */}
          {interactive && confirmModeOpen && (
            <div className="absolute inset-0 z-40 flex items-center justify-center rounded-r-2xl bg-black/55 p-4 backdrop-blur-[2px]">
              <div
                className={`w-full max-w-sm rounded-xl border p-4 shadow-2xl ${palette.border} ${
                  surfaceDark ? 'bg-[#09090B]' : 'bg-white'
                }`}
              >
                <h3 className={`text-sm font-semibold ${palette.text}`}>
                  {testMode ? 'Switch to Live Mode?' : 'Switch to Test Mode?'}
                </h3>
                <p className={`mt-1.5 text-xs leading-relaxed ${palette.mutedText}`}>
                  {testMode
                    ? 'Live Mode enables real customer payments for Self Bookings and CRM invoices.'
                    : 'Test Mode uses sandbox payments across Self Bookings and CRM invoices—customers will not be charged real money.'}
                </p>
                <div className="mt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmModeOpen(false)}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium ${palette.border} ${palette.text}`}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTestMode((p) => !p);
                      setConfirmModeOpen(false);
                    }}
                    className="cursor-pointer rounded-lg bg-[#EA580B] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#C2410C]"
                  >
                    {testMode ? 'Switch to Live Mode' : 'Switch to Test Mode'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const isScaledMobile = !isDesktopMd;

  return (
    <div
      ref={wrapperRef}
      aria-label="Interactive Sesifoto studio portal preview"
      style={
        isScaledMobile && mobileScaleMetrics.height !== null
          ? { height: `${mobileScaleMetrics.height}px` }
          : undefined
      }
      className={`relative z-10 w-full rounded-xl text-left shadow-2xl md:rounded-2xl ${
        isScaledMobile ? 'overflow-hidden' : 'overflow-visible'
      } ${
        isScaledMobile && mobileScaleMetrics.height === null ? 'h-[195px]' : ''
      }`}
    >
      {/* Real studio portal layout (scaled proportionally on mobile) */}
      <div
        ref={canvasRef}
        style={
          isScaledMobile
            ? {
                width: `${SCALED_DESKTOP_WIDTH_PX}px`,
                transform: `scale(${mobileScaleMetrics.scale})`,
                transformOrigin: 'top left',
              }
            : undefined
        }
        className={isScaledMobile ? 'absolute left-0 top-0' : 'relative w-full'}
      >
        {/* Outgoing theme layer frozen underneath during 500ms left-to-right wipe */}
        {wipeFromDark !== null && !reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-xl md:rounded-2xl"
          >
            {renderPortalSurface(wipeFromDark, false)}
          </div>
        )}

        {/* Active theme layer: slides in from left to right (inset(0 100% 0 0) -> inset(0 0% 0 0)) on toggle */}
        {wipeFromDark !== null && !reducedMotion ? (
          <motion.div
            key={wipeKey}
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 0.5, ease: [0.77, 0, 0.18, 1] }}
            onAnimationComplete={() => setWipeFromDark(null)}
            className="relative z-20"
          >
            {renderPortalSurface(isDark, true)}
          </motion.div>
        ) : (
          <div className="relative z-20">{renderPortalSurface(isDark, true)}</div>
        )}
      </div>
    </div>
  );
};
