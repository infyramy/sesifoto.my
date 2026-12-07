import React, { useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { CalendarIcon, CameraIcon, CheckIcon, ClockIcon, CreditCardIcon, QrCodeIcon, UsersIcon } from './Icons';

type RangeKey = 'Today' | '7D' | 'All' | 'Custom';
type SidebarTab = 'Dashboard' | 'Calendar' | 'Bookings';

const RANGE_DATA: Record<
  RangeKey,
  {
    sales: string;
    salesDelta: string;
    bookings: string;
    bookingsDelta: string;
    utilization: string;
    slotsText: string;
    utilWidth: string;
    cancelRate: string;
    cancelSub: string;
  }
> = {
  Today: {
    sales: 'RM 1,120.00',
    salesDelta: '+18% vs yesterday',
    bookings: '4',
    bookingsDelta: '+33% vs yesterday',
    utilization: '66.7%',
    slotsText: '4 of 6 slots booked',
    utilWidth: '67%',
    cancelRate: '0%',
    cancelSub: '0 cancelled',
  },
  '7D': {
    sales: 'RM 6,840.00',
    salesDelta: '+24% vs last period',
    bookings: '26',
    bookingsDelta: '+19% vs last period',
    utilization: '72.2%',
    slotsText: '26 of 36 slots booked',
    utilWidth: '72%',
    cancelRate: '0%',
    cancelSub: '0 cancelled',
  },
  All: {
    sales: 'RM 84,320.00',
    salesDelta: 'Season active',
    bookings: '312',
    bookingsDelta: 'CHIP verified',
    utilization: '84.5%',
    slotsText: '312 of 369 slots booked',
    utilWidth: '85%',
    cancelRate: '0.6%',
    cancelSub: '2 cancelled',
  },
  Custom: {
    sales: 'RM 19,450.00',
    salesDelta: '+14% vs prior range',
    bookings: '71',
    bookingsDelta: '+12% vs prior range',
    utilization: '78.9%',
    slotsText: '71 of 90 slots booked',
    utilWidth: '79%',
    cancelRate: '0%',
    cancelSub: '0 cancelled',
  },
};

const UPCOMING_SESSIONS = [
  { id: 'SF 2026 841', time: '10:00 AM', client: 'Aina & Family (6 pax)', pkg: 'Set Halaman Kampung', status: 'Paid · CHIP', amount: 'RM280' },
  { id: 'SF 2026 840', time: '11:30 AM', client: 'Hakim & Sara', pkg: 'Studio Potret Klasik', status: 'Deposit · RM100', amount: 'RM100' },
  { id: 'SF 2026 839', time: '02:00 PM', client: 'Keluarga Haji Ismail', pkg: 'Set Halaman Kampung', status: 'Paid · CHIP', amount: 'RM280' },
];

const SATURDAY_SLOTS = [
  { time: '10:00 AM', label: 'Aina & Family', state: 'Booked' },
  { time: '11:30 AM', label: 'Hakim & Sara', state: 'Booked' },
  { time: '02:00 PM', label: 'Keluarga Haji Ismail', state: 'Booked' },
  { time: '03:30 PM', label: 'Open slot', state: 'Available' },
  { time: '07:30 PM', label: 'Buka Puasa break', state: 'Paused' },
  { time: '08:30 PM', label: 'Open slot', state: 'Available' },
];

export const V2DashboardPreview: React.FC = () => {
  const [activeNav, setActiveNav] = useState<SidebarTab>('Dashboard');
  const [range, setRange] = useState<RangeKey>('7D');
  const [testMode, setTestMode] = useState(false);
  const reducedMotion = useReducedMotion();

  const metrics = RANGE_DATA[range];

  return (
    <div
      aria-label="Interactive Sesifoto studio dashboard"
      className="flex w-full overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0B0D] text-left shadow-2xl"
    >
      {/* Sidebar mirroring real office.sesifoto.my layout */}
      <aside className="hidden md:flex w-52 shrink-0 flex-col justify-between bg-[#060607] p-4">
        <div className="space-y-6">
          <div className="flex items-center px-2 pt-1">
            <img
              src="/img/sesifoto-logo-dark.webp"
              alt="Sesifoto"
              width={96}
              height={24}
              className="h-5 w-auto object-contain"
            />
          </div>

          <div>
            <p className="px-2 text-[11px] font-medium text-[#8E8E98]">Main</p>
            <div className="mt-2 space-y-0.5 text-xs">
              {(['Dashboard', 'Calendar', 'Bookings'] as const).map((tab) => {
                const selected = activeNav === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveNav(tab)}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left font-medium transition-colors duration-200 ${
                      selected
                        ? 'bg-[#EA580C]/15 text-[#FF8A5C]'
                        : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{tab}</span>
                    {selected && <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />}
                  </button>
                );
              })}
              {['Crews', 'Payments', 'Reports'].map((item) => (
                <div
                  key={item}
                  className="rounded-lg px-2.5 py-1.5 text-[#8E8E98]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="px-2 text-[11px] font-medium text-[#8E8E98]">Settings</p>
            <div className="mt-2 space-y-0.5 text-xs text-[#8E8E98]">
              {[
                'Booking rules',
                'Availability',
                'Themes & Add ons',
                'Shared Timing',
                'Packages',
                'Special Pricing',
                'Coupons',
              ].map((item) => (
                <div key={item} className="rounded-lg px-2.5 py-1.5">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Test Mode toggle */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0C0C0E] px-3 py-2.5">
          <div>
            <p className="text-[11px] font-medium text-[#E4E4E7]">Test mode</p>
            <p className="text-[10px] text-[#8E8E98]">Payments</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={testMode}
            aria-label="Toggle payment test mode preview"
            onClick={() => setTestMode((p) => !p)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full p-0.5 transition-colors duration-200 ${
              testMode ? 'bg-[#EA580C]' : 'bg-[#27272A]'
            }`}
          >
            <span
              className={`h-4 w-4 rounded-full bg-white transition-transform duration-200 ${
                testMode ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div className="flex-1 min-w-0 bg-[#0B0B0D] p-4 sm:p-6">
        {/* Top Utility Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
            <span className="font-medium text-[#E4E4E7]">{activeNav}</span>
            <span className="text-[#52525B]">·</span>
            <span className="font-mono-v2 text-[11px] text-[#8E8E98]">Self Bookings</span>
          </div>

          <LayoutGroup id="v2-dashboard-range-tabs">
            <div
              role="group"
              aria-label="Dashboard date range"
              className="inline-flex rounded-lg border border-white/[0.08] bg-[#111114] p-0.5 text-[11px]"
            >
              {(['Today', '7D', 'All', 'Custom'] as const).map((tab) => {
                const active = range === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRange(tab)}
                    className={`relative isolate rounded-md px-2.5 py-1 font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={reducedMotion ? undefined : 'v2-dashboard-range-pill'}
                        aria-hidden="true"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                        }
                        className="absolute inset-0 -z-10 rounded-md bg-[#EA580C]"
                      />
                    )}
                    {tab}
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        {/* Dynamic Mobile Quick View Tabs */}
        <div className="mb-4 flex gap-1.5 md:hidden">
          {(['Dashboard', 'Calendar', 'Bookings'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveNav(tab)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                activeNav === tab
                  ? 'bg-[#EA580C] text-white'
                  : 'border border-white/[0.08] bg-[#111114] text-[#A1A1AA]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeNav === 'Dashboard' && (
          <>
            <div>
              <p className="font-mono-v2 text-[10px] uppercase tracking-wider text-[#8E8E98]">
                SAT, 5 DEC 2026
              </p>
              <h2 className="mt-1 text-xl font-semibold text-white sm:text-2xl">
                Good afternoon, Studio
              </h2>
              <p className="mt-0.5 text-xs text-[#A1A1AA]">
                Ops and performance for Self Bookings.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#111114] px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider text-[#8E8E98]">YOUR WEBSITE</p>
                  <p className="truncate font-mono-v2 text-xs text-white">studio-demo.sesifoto.my</p>
                </div>
                <a
                  href="https://studio-demo.sesifoto.my"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-lg bg-[#EA580C] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#C2410C]"
                >
                  Open
                </a>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#111114] px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider text-[#FF8A5C]">REFER &amp; EARN</p>
                  <p className="truncate text-xs text-[#D4D4D8]">Get up to 120 free days</p>
                </div>
                <span className="shrink-0 rounded-lg border border-[#EA580C]/40 bg-[#EA580C]/15 px-2.5 py-1 text-[11px] font-semibold text-[#FF8A5C]">
                  Invite
                </span>
              </div>
            </div>

            {/* 4 KPI Cards Row */}
            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-3.5">
                <div className="flex items-center justify-between text-[#8E8E98]">
                  <span className="text-[11px]">Range sales</span>
                  <CreditCardIcon size={14} className="text-[#EA580C]" />
                </div>
                <p className="mt-2 text-lg font-semibold text-white sm:text-xl tabular-nums">
                  {metrics.sales}
                </p>
                <p className="mt-1 text-[11px] text-[#22C55E]">{metrics.salesDelta}</p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-3.5">
                <div className="flex items-center justify-between text-[#8E8E98]">
                  <span className="text-[11px]">Range bookings</span>
                  <CalendarIcon size={14} className="text-[#FF8A5C]" />
                </div>
                <p className="mt-2 text-lg font-semibold text-white sm:text-xl tabular-nums">
                  {metrics.bookings}
                </p>
                <p className="mt-1 text-[11px] text-[#22C55E]">{metrics.bookingsDelta}</p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-3.5">
                <div className="flex items-center justify-between text-[#8E8E98]">
                  <span className="text-[11px]">Slot utilization</span>
                  <ClockIcon size={14} className="text-[#22C55E]" />
                </div>
                <p className="mt-2 text-lg font-semibold text-white sm:text-xl tabular-nums">
                  {metrics.utilization}
                </p>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="h-full rounded-full bg-[#EA580C] transition-[width] duration-300"
                    style={{ width: metrics.utilWidth }}
                  />
                </div>
                <p className="mt-1 text-[10px] text-[#8E8E98]">{metrics.slotsText}</p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-3.5">
                <div className="flex items-center justify-between text-[#8E8E98]">
                  <span className="text-[11px]">Cancellation rate</span>
                  <CheckIcon size={14} className="text-[#A1A1AA]" />
                </div>
                <p className="mt-2 text-lg font-semibold text-white sm:text-xl tabular-nums">
                  {metrics.cancelRate}
                </p>
                <p className="mt-1 text-[11px] text-[#8E8E98]">{metrics.cancelSub}</p>
              </div>
            </div>

            {/* Lower Split: Next Up + Quick Actions */}
            <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-12">
              <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-4 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-white">Next up</p>
                    <p className="text-[11px] text-[#8E8E98]">Upcoming confirmed sessions</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveNav('Calendar')}
                    className="text-[11px] text-[#FF8A5C] hover:underline"
                  >
                    Calendar
                  </button>
                </div>

                <div className="mt-3 space-y-2">
                  {UPCOMING_SESSIONS.map((session) => (
                    <div
                      key={session.time}
                      className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#0B0B0D] px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-white">{session.client}</p>
                        <p className="truncate text-[11px] text-[#8E8E98]">
                          {session.time} · {session.pkg}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono-v2 text-[10px] text-[#22C55E]">
                        {session.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-4 lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold text-white">Quick actions</p>
                  <p className="text-[11px] text-[#8E8E98]">Daily studio shortcuts</p>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveNav('Bookings')}
                      className="rounded-lg border border-white/[0.07] bg-[#0B0B0D] p-2.5 text-left transition-colors hover:border-white/[0.18]"
                    >
                      <span className="text-[#EA580C]">+</span>
                      <p className="mt-1 font-medium text-[#E4E4E7]">New booking</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveNav('Bookings')}
                      className="rounded-lg border border-white/[0.07] bg-[#0B0B0D] p-2.5 text-left transition-colors hover:border-white/[0.18]"
                    >
                      <QrCodeIcon size={13} className="text-[#22C55E]" />
                      <p className="mt-1 font-medium text-[#E4E4E7]">Check in</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveNav('Calendar')}
                      className="rounded-lg border border-white/[0.07] bg-[#0B0B0D] p-2.5 text-left transition-colors hover:border-white/[0.18]"
                    >
                      <CalendarIcon size={13} className="text-[#A1A1AA]" />
                      <p className="mt-1 font-medium text-[#E4E4E7]">Calendar</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveNav('Bookings')}
                      className="rounded-lg border border-white/[0.07] bg-[#0B0B0D] p-2.5 text-left transition-colors hover:border-white/[0.18]"
                    >
                      <CameraIcon size={13} className="text-[#FF8A5C]" />
                      <p className="mt-1 font-medium text-[#E4E4E7]">All bookings</p>
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5 text-[11px]">
                  <span className="flex items-center gap-1.5 text-[#8E8E98]">
                    <UsersIcon size={13} />
                    Active photographers
                  </span>
                  <span className="font-medium text-white tabular-nums">3/3</span>
                </div>
              </div>
            </div>
          </>
        )}

        {activeNav === 'Calendar' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Saturday Schedule</h2>
                <p className="text-xs text-[#8E8E98]">5 Dec 2026 · Set Halaman Kampung &amp; Klasik</p>
              </div>
              <span className="text-xs font-medium text-[#FF8A5C] tabular-nums">3/5 Bookable filled</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SATURDAY_SLOTS.map((slot) => (
                <div
                  key={slot.time}
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-3.5"
                >
                  <div>
                    <p className="font-mono-v2 text-xs font-semibold text-white">{slot.time}</p>
                    <p className="mt-0.5 text-xs text-[#A1A1AA]">{slot.label}</p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono-v2 text-[10px] ${
                      slot.state === 'Booked'
                        ? 'bg-[#22C55E]/15 text-[#22C55E]'
                        : slot.state === 'Available'
                        ? 'bg-[#EA580C]/15 text-[#FF8A5C]'
                        : 'bg-white/[0.06] text-[#8E8E98]'
                    }`}
                  >
                    {slot.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeNav === 'Bookings' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Recent Bookings</h2>
                <p className="text-xs text-[#8E8E98]">Verified CHIP settlements and QR tokens</p>
              </div>
              <span className="font-mono-v2 text-xs text-[#22C55E]">Auto locked</span>
            </div>

            <div className="space-y-2.5">
              {UPCOMING_SESSIONS.map((row) => (
                <div
                  key={row.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111114] p-3.5"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-v2 text-xs font-semibold text-[#FF8A5C]">
                        {row.id}
                      </span>
                      <span className="text-xs font-medium text-white">{row.client}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#8E8E98]">
                      {row.time} · {row.pkg}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs font-semibold text-white tabular-nums">{row.amount}</p>
                    <p className="mt-0.5 font-mono-v2 text-[10px] text-[#22C55E]">{row.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
