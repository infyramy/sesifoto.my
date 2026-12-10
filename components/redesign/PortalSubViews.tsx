import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  Filter,
  MoreVertical,
  Plus,
  ReceiptText,
  Search,
  Trash2,
  Upload,
  User,
  XCircle,
} from 'lucide-react';
import {
  CALENDAR_DAY_COUNTS,
  PortalBooking,
} from './portalPreviewData';
import { Palette } from './PortalHeaderMenus';

interface CalendarViewProps {
  bookings: PortalBooking[];
  onSelectBooking: (booking: PortalBooking) => void;
  onOpenNewBooking: (prefillTime?: string) => void;
  palette: Palette;
  isDark: boolean;
}

const THEME_LEGEND = [
  { name: 'Rumah Raya Nostalgia', color: '#EA580B' },
  { name: 'Mediterranean Raya Villa', color: '#3B82F6' },
  { name: 'The Grand Heritage', color: '#10B981' },
  { name: 'Keluarga Moden', color: '#A855F7' },
];

export const PortalCalendarView: React.FC<CalendarViewProps> = ({
  bookings,
  onSelectBooking,
  onOpenNewBooking,
  palette,
  isDark,
}) => {
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');
  const [selectedDay, setSelectedDay] = useState<number>(10);

  const monthCells = useMemo(() => {
    // Dec 2026 starts on Tuesday (Mon-first index 1 -> Nov 30 padding)
    const cells: Array<{ date: number; currentMonth: boolean; count: number; isToday?: boolean }> = [
      { date: 30, currentMonth: false, count: 0 },
    ];
    for (let d = 1; d <= 31; d++) {
      const base = CALENDAR_DAY_COUNTS[d] ?? 0;
      const liveDelta =
        d === 11 ? Math.max(0, bookings.filter((b) => b.dayLabel === '11 Dec').length - 1) : 0;
      cells.push({
        date: d,
        currentMonth: true,
        count: base + liveDelta,
        isToday: d === 10,
      });
    }
    while (cells.length < 35) {
      cells.push({ date: cells.length - 31, currentMonth: false, count: 0 });
    }
    return cells;
  }, [bookings]);

  const getSessionsForDay = (day: number) =>
    bookings.filter((b) => b.dayLabel === `${day} Dec`);

  const daySessions = useMemo(() => getSessionsForDay(selectedDay), [bookings, selectedDay]);

  const periodLabel =
    viewMode === 'month'
      ? 'December 2026'
      : viewMode === 'week'
      ? '7 – 13 Dec 2026'
      : `${selectedDay} Dec 2026`;

  return (
    <div className="relative flex h-full flex-col gap-2.5">
      {/* Header + Legend mirroring studio/calendar/index.vue lines 3-29 */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className={`text-xl font-bold leading-tight tracking-tight ${palette.text}`}>
            Calendar
          </h2>
          <p className={`text-[11px] ${palette.mutedText}`}>
            Schedule and bookings for Self Bookings.
          </p>
        </div>

        <div className={`flex items-center gap-3.5 text-[11px] ${palette.mutedText}`}>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Confirmed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            Pending
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-3.5 bg-red-500" />
            Now
          </span>
        </div>
      </div>

      {/* Period Toolbar mirroring studio/calendar/index.vue lines 31-63 */}
      <div
        className={`flex items-center justify-between gap-2 rounded-xl border p-1 shadow-sm ${palette.border} ${
          isDark ? 'bg-black' : 'bg-white'
        }`}
      >
        <div
          className={`relative grid grid-cols-3 items-center rounded-lg border p-0.5 text-[11px] ${
            isDark ? 'border-[#27272A]/80 bg-[#09090B]' : 'border-[#E4E4E7]/80 bg-[#F4F4F5]/70'
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-md bg-[#EA580B] shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(${
                (['month', 'week', 'day'] as const).indexOf(viewMode) * 100
              }%)`,
            }}
          />
          {(['month', 'week', 'day'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setViewMode(m)}
              className={`relative z-10 inline-flex cursor-pointer items-center justify-center rounded-md px-3 py-1 capitalize font-medium transition-colors duration-150 ${
                viewMode === m
                  ? 'text-white'
                  : isDark
                  ? 'text-[#A1A1AA] hover:text-white'
                  : 'text-[#71717A] hover:text-[#09090B]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 pr-1">
          <span className={`text-xs font-semibold tracking-tight ${palette.text}`}>
            {periodLabel}
          </span>
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => setSelectedDay((d) => Math.max(1, d - 1))}
              aria-label="Previous period"
              className={`cursor-pointer rounded p-1 hover:bg-[#EA580B]/10 ${palette.mutedText}`}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setSelectedDay(10)}
              className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-medium hover:bg-[#EA580B]/10 ${palette.text}`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setSelectedDay((d) => Math.min(31, d + 1))}
              aria-label="Next period"
              className={`cursor-pointer rounded p-1 hover:bg-[#EA580B]/10 ${palette.mutedText}`}
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Themes Legend Strip when Week or Day active (calendar/index.vue lines 65-81) */}
      {viewMode !== 'month' && (
        <div className={`flex flex-wrap items-center gap-3 text-[10.5px] ${palette.mutedText}`}>
          <span className="font-medium">Themes</span>
          {THEME_LEGEND.map((t) => (
            <span key={t.name} className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full ring-1 ring-inset ring-black/15"
                style={{ backgroundColor: t.color }}
              />
              <span>{t.name}</span>
            </span>
          ))}
        </div>
      )}

      {/* Calendar Card Container (calendar/index.vue line 94) */}
      <div
        className={`flex flex-1 min-h-0 flex-col rounded-xl border p-2.5 ${palette.border} ${palette.card}`}
      >
        {viewMode === 'month' && (
          <div className="flex flex-1 flex-col">
            <div className={`grid grid-cols-7 gap-1.5 pb-1.5 text-center text-[11px] font-medium ${palette.mutedText}`}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            <div className="grid flex-1 grid-cols-7 grid-rows-5 gap-1.5">
              {monthCells.map((cell, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col rounded-lg border p-1.5 text-left transition-colors ${
                    !cell.currentMonth
                      ? `${palette.border} opacity-35 ${palette.mutedSoft}`
                      : cell.isToday
                      ? 'border-[#EA580B] bg-[#EA580B]/[0.06] hover:bg-[#EA580B]/10'
                      : cell.count > 0
                      ? `${palette.border} bg-[#EA580B]/[0.04] hover:border-[#EA580B]/55 hover:bg-[#EA580B]/[0.09]`
                      : `${palette.border} hover:border-[#EA580B]/35`
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`text-[11px] font-medium ${
                        cell.isToday ? 'font-bold text-[#EA580B]' : palette.mutedText
                      }`}
                    >
                      {cell.date}
                    </span>
                  </div>

                  {cell.count > 0 && (
                    <div className="flex flex-1 items-center justify-center">
                      <div className="text-center">
                        <div className="text-lg font-bold leading-none text-[#EA580B] tabular-nums">
                          {cell.count}
                        </div>
                        <div className={`mt-0.5 text-[9.5px] ${palette.mutedText}`}>
                          {cell.count === 1 ? 'booking' : 'bookings'}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {viewMode === 'week' && (
          <div
            className={`flex flex-1 min-h-0 flex-col overflow-hidden rounded-xl border shadow-sm ${palette.border} ${
              isDark ? 'bg-[#09090B]/60' : 'bg-white'
            }`}
          >
            {/* Sticky Week Header */}
            <div
              className={`flex shrink-0 border-b shadow-sm ${palette.border} ${
                isDark ? 'bg-[#09090B]/95' : 'bg-white/95'
              }`}
            >
              <div
                className={`flex w-14 shrink-0 items-end justify-center border-r pb-1.5 pt-2.5 ${palette.border}`}
              >
                <span className={`font-mono text-[9.5px] opacity-70 ${palette.mutedText}`}>
                  GMT+8
                </span>
              </div>
              <div className="grid flex-1 grid-cols-7">
                {[
                  { d: 'MON', n: 7 },
                  { d: 'TUE', n: 8 },
                  { d: 'WED', n: 9 },
                  { d: 'THU', n: 10, today: true },
                  { d: 'FRI', n: 11 },
                  { d: 'SAT', n: 12 },
                  { d: 'SUN', n: 13 },
                ].map((col) => (
                  <div
                    key={col.n}
                    className={`flex flex-col items-center justify-center gap-0.5 border-r py-2 text-center last:border-r-0 ${
                      palette.border
                    } ${col.today ? 'bg-[#EA580B]/5' : ''}`}
                  >
                    <span
                      className={`text-[9px] font-semibold uppercase tracking-widest opacity-80 ${palette.mutedText}`}
                    >
                      {col.d}
                    </span>
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full ${
                        col.today ? 'scale-105 bg-[#EA580B] text-white shadow-md' : palette.text
                      }`}
                    >
                      <span className="text-sm font-bold leading-none">{col.n}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Unified Scrollable Time Grid Body */}
            <div className="relative flex flex-1 min-h-0 overflow-hidden">
              {/* Time Labels Column */}
              <div
                className={`relative w-14 shrink-0 border-r ${palette.border} ${
                  isDark ? 'bg-[#09090B]/40' : 'bg-[#FAFAFA]/60'
                }`}
              >
                {['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'].map((label, idx) => (
                  <div
                    key={label}
                    className={`absolute right-2 -translate-y-1/2 font-mono text-[9.5px] opacity-60 ${palette.mutedText}`}
                    style={{ top: `${(idx / 5) * 86 + 7}%` }}
                  >
                    {label}
                  </div>
                ))}
              </div>

              {/* Day Columns Grid */}
              <div className="relative grid flex-1 grid-cols-7">
                {/* Horizontal Hour & Half-Hour Grid Lines */}
                {[0, 1, 2, 3, 4, 5].map((idx) => {
                  const topPct = (idx / 5) * 86 + 7;
                  return (
                    <React.Fragment key={idx}>
                      <div
                        className={`pointer-events-none absolute inset-x-0 border-t ${
                          isDark ? 'border-[#27272A]/45' : 'border-[#E4E4E7]/70'
                        }`}
                        style={{ top: `${topPct}%` }}
                      />
                      {idx < 5 && (
                        <div
                          className={`pointer-events-none absolute inset-x-0 border-t border-dashed ${
                            isDark ? 'border-[#27272A]/25' : 'border-[#E4E4E7]/45'
                          }`}
                          style={{ top: `${topPct + 8.6}%` }}
                        />
                      )}
                    </React.Fragment>
                  );
                })}

                {/* 7 Day Columns */}
                {[
                  [
                    { top: 14, height: 15, name: 'Lina & Co', time: '10:00', theme: 'Villa', color: '#3B82F6', status: 'confirmed' },
                    { top: 55, height: 15, name: 'Aina & Fam', time: '15:00', theme: 'Rumah Raya', color: '#EA580B', status: 'confirmed' },
                  ],
                  [
                    { top: 32, height: 15, name: 'Hakim & Sara', time: '12:00', theme: 'Villa', color: '#3B82F6', status: 'confirmed' },
                    { top: 72, height: 15, name: 'Firdaus R.', time: '17:30', theme: 'Villa', color: '#3B82F6', status: 'pending' },
                  ],
                  [
                    { top: 14, height: 15, name: 'Nurul Huda', time: '10:00', theme: 'Moden', color: '#A855F7', status: 'confirmed' },
                    { top: 55, height: 15, name: 'Nurul Izzati', time: '15:00', theme: 'Moden', color: '#A855F7', status: 'confirmed' },
                  ],
                  [
                    { top: 14, height: 15, name: 'Adam Family', time: '10:00', theme: 'Rumah Raya', color: '#EA580B', status: 'confirmed' },
                    { top: 72, height: 15, name: 'Sofea M.', time: '17:30', theme: 'Villa', color: '#3B82F6', status: 'confirmed' },
                  ],
                  [
                    { top: 32, height: 15, name: 'Farhan Aziz', time: '12:00', theme: 'Rumah Raya', color: '#EA580B', status: 'confirmed' },
                    { top: 72, height: 16, name: 'Firdaus Azizi', time: '17:30', theme: 'Rumah Raya', color: '#EA580B', status: 'confirmed' },
                  ],
                  [
                    { top: 14, height: 15, name: 'Siti Aisyah', time: '10:00', theme: 'Heritage', color: '#10B981', status: 'confirmed' },
                    { top: 32, height: 15, name: 'Nadia Fam', time: '12:00', theme: 'Moden', color: '#A855F7', status: 'pending' },
                    { top: 55, height: 15, name: 'Haji Ismail', time: '15:00', theme: 'Heritage', color: '#10B981', status: 'confirmed' },
                  ],
                  [
                    { top: 14, height: 15, name: 'Haziq & Co', time: '10:00', theme: 'Rumah Raya', color: '#EA580B', status: 'confirmed' },
                    { top: 72, height: 16, name: 'Sofea Marisa', time: '18:30', theme: 'Villa', color: '#3B82F6', status: 'confirmed' },
                  ],
                ].map((dayBookings, dayIdx) => {
                  const isTodayCol = dayIdx === 3;
                  return (
                    <div
                      key={dayIdx}
                      className={`relative h-full border-r last:border-r-0 ${palette.border} ${
                        isTodayCol ? 'bg-[#EA580B]/[0.02]' : ''
                      }`}
                    >
                      {/* Current Time Indicator ONLY on Today (Thu 10) */}
                      {isTodayCol && (
                        <div
                          className="pointer-events-none absolute inset-x-0 z-30 flex items-center border-t-2 border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]"
                          style={{ top: '46%' }}
                        >
                          <div
                            className={`absolute -left-1.5 h-2.5 w-2.5 rounded-full border-2 bg-red-500 shadow-sm ${
                              isDark ? 'border-[#09090B]' : 'border-white'
                            }`}
                          />
                        </div>
                      )}

                      {dayBookings.map((b, bIdx) => (
                        <div
                          key={bIdx}
                          style={{
                            top: `${b.top}%`,
                            height: `${b.height}%`,
                            borderLeftColor: b.color,
                            backgroundColor: `${b.color}22`,
                          }}
                          className="absolute inset-x-1 z-20 flex flex-col justify-between overflow-hidden rounded-[6px] border-l-[3px] px-1.5 py-1 shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-1">
                            <span className={`truncate text-[10px] font-semibold leading-tight ${palette.text}`}>
                              {b.name}
                            </span>
                            <span
                              className={`mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                                b.status === 'confirmed' ? 'bg-green-500' : 'bg-amber-500'
                              }`}
                            />
                          </div>
                          <div className="flex items-center gap-1 truncate">
                            <span
                              className="font-mono text-[9px] font-bold opacity-85"
                              style={{ color: b.color }}
                            >
                              {b.time}
                            </span>
                            <span className={`truncate text-[9px] ${palette.mutedText}`}>
                              {b.theme}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {viewMode === 'day' && (
          <div className="flex flex-1 min-h-0 flex-col">
            {/* Day Header mirroring studio/calendar/index.vue lines 550-571 */}
            <div
              className={`mb-2.5 flex items-center justify-between border-b pb-2 ${palette.border}`}
            >
              <p className={`text-xs ${palette.mutedText}`}>
                {(daySessions.length > 0 ? daySessions : bookings.slice(0, 3)).length} booking(s) scheduled
              </p>
              <div className="text-right">
                <p className={`text-[10px] ${palette.mutedText}`}>Total Duration</p>
                <p className="text-xs font-semibold text-[#EA580B]">
                  {(daySessions.length > 0 ? daySessions : bookings.slice(0, 3)).length * 30} minutes
                </p>
              </div>
            </div>

            {/* Time Grid Container mirroring studio/calendar/index.vue lines 573-705 */}
            <div className="relative flex flex-1 min-h-0 gap-3 overflow-hidden pt-2">
              {/* Time Labels Column */}
              <div className="relative w-14 shrink-0">
                {['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'].map((label, idx) => (
                  <div
                    key={label}
                    className={`absolute right-1 -translate-y-1/2 font-mono text-[10px] font-medium ${palette.mutedText}`}
                    style={{ top: `${(idx / 5) * 84 + 8}%` }}
                  >
                    {label}
                  </div>
                ))}
              </div>

              {/* Bookings Column */}
              <div
                className={`relative flex-1 border-l ${
                  isDark ? 'border-[#27272A]/50' : 'border-[#E4E4E7]'
                }`}
              >
                {/* Current Time Indicator on Today (10 Dec) */}
                {selectedDay === 10 && (
                  <div
                    className="pointer-events-none absolute inset-x-0 z-30 flex items-center border-t-2 border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]"
                    style={{ top: '44%' }}
                  >
                    <div
                      className={`absolute -left-1.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ${
                        isDark ? 'ring-[#09090B]' : 'ring-white'
                      }`}
                    />
                  </div>
                )}

                {/* Hour & Half-Hour Grid Lines */}
                {[0, 1, 2, 3, 4, 5].map((idx) => {
                  const topPct = (idx / 5) * 84 + 8;
                  return (
                    <React.Fragment key={idx}>
                      <div
                        className={`pointer-events-none absolute inset-x-0 border-t border-dashed ${
                          isDark ? 'border-[#27272A]/60' : 'border-[#E4E4E7]'
                        }`}
                        style={{ top: `${topPct}%` }}
                      />
                      {idx < 5 && (
                        <div
                          className={`pointer-events-none absolute inset-x-0 border-t border-dotted ${
                            isDark ? 'border-[#27272A]/35' : 'border-[#E4E4E7]/60'
                          }`}
                          style={{ top: `${topPct + 8.4}%` }}
                        />
                      )}
                    </React.Fragment>
                  );
                })}

                {/* Day Bookings Positioned on Time Grid */}
                {(daySessions.length > 0 ? daySessions : bookings.slice(0, 3)).map((b, i) => {
                  const accent = THEME_LEGEND[i % THEME_LEGEND.length].color;
                  const topPositions = [10, 48, 72];
                  const topPct = topPositions[i % topPositions.length];
                  return (
                    <div
                      key={b.id}
                      style={{
                        top: `${topPct}%`,
                        height: '22%',
                        borderLeftColor: accent,
                        backgroundColor: `${accent}18`,
                      }}
                      className="absolute inset-x-3 z-20 flex flex-col justify-between overflow-hidden rounded-lg border-l-4 px-3 py-2 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <p className={`truncate text-xs font-semibold ${palette.text}`}>
                            {b.customerName}
                          </p>
                          <p className={`truncate text-[11px] ${palette.mutedText}`}>
                            {b.themeName}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full border border-blue-500/45 bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium text-blue-400">
                          {b.checkedIn ? 'Checked in' : 'Confirmed'}
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-t border-black/5 pt-1 dark:border-white/10">
                        <span className="text-[11px] font-bold" style={{ color: accent }}>
                          {b.time} – {b.endTime}
                        </span>
                        <span className={`inline-flex items-center gap-1 text-[10.5px] ${palette.mutedText}`}>
                          <User className="h-3 w-3 opacity-70" />
                          <span>{b.photographer || 'Not assigned'}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface SelectOption {
  value: string;
  label: string;
}

const PortalSelect: React.FC<{
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  palette: Palette;
  isDark: boolean;
}> = ({ value, onChange, options, palette, isDark }) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const selectedLabel = options.find((o) => o.value === value)?.label ?? options[0]?.label ?? '';

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className={`flex h-8 w-full cursor-pointer items-center justify-between whitespace-nowrap rounded-md border px-2.5 text-left text-[11px] shadow-sm transition-colors focus:outline-none ${
          open ? 'border-[#EA580B] ring-1 ring-[#EA580B]/30' : palette.border
        } ${isDark ? 'bg-[#09090B]/80 hover:bg-[#18181B]' : 'bg-white hover:bg-[#FAFAFA]'} ${palette.text}`}
      >
        <span className="truncate">{selectedLabel}</span>
        <ChevronDown
          className={`ml-1.5 h-3.5 w-3.5 shrink-0 opacity-50 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          className={`absolute left-0 top-full z-50 mt-1 max-h-48 w-full min-w-[140px] overflow-y-auto rounded-md border p-1 shadow-xl ${
            palette.border
          } ${isDark ? 'bg-[#09090B]' : 'bg-white'}`}
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-sm px-2 py-1.5 text-left text-[11px] transition-colors ${
                  active
                    ? isDark
                      ? 'bg-[#27272A] font-medium text-white'
                      : 'bg-[#F4F4F5] font-medium text-[#09090B]'
                    : `${palette.text} ${isDark ? 'hover:bg-[#27272A]/70' : 'hover:bg-[#F4F4F5]'}`
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {active && <Check className="h-3 w-3 shrink-0 text-[#EA580B]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface BookingsViewProps {
  bookings: PortalBooking[];
  testMode: boolean;
  onSelectBooking: (booking: PortalBooking) => void;
  onOpenNewBooking: () => void;
  palette: Palette;
  isDark: boolean;
}

export const PortalBookingsView: React.FC<BookingsViewProps> = ({
  bookings,
  testMode,
  palette,
  isDark,
}) => {
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [paymentFilter, setPaymentFilter] = useState<string>('all');
  const [themeFilter, setThemeFilter] = useState<string>('all');
  const [photographerFilter, setPhotographerFilter] = useState<string>('all');
  const [dateRangeFilter, setDateRangeFilter] = useState<string>('all');
  const [testBookingFilter, setTestBookingFilter] = useState<string>('all');
  const [addonsFilter, setAddonsFilter] = useState<string>('all');
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openActionRowId, setOpenActionRowId] = useState<string | null>(null);
  const tableContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openActionRowId) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('[data-booking-actions-menu]')) return;
      setOpenActionRowId(null);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [openActionRowId]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (paymentFilter !== 'all' && b.paymentStatus !== paymentFilter) return false;
      if (themeFilter !== 'all' && b.themeName !== themeFilter) return false;
      if (photographerFilter !== 'all' && b.photographer !== photographerFilter) return false;
      if (testBookingFilter === 'real' && b.isTestBooking) return false;
      if (testBookingFilter === 'test' && !b.isTestBooking) return false;
      if (
        q &&
        !b.customerName.toLowerCase().includes(q) &&
        !b.bookingNumber.toLowerCase().includes(q) &&
        !b.themeName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [
    bookings,
    search,
    statusFilter,
    paymentFilter,
    themeFilter,
    photographerFilter,
    testBookingFilter,
  ]);

  const counts = useMemo(
    () => ({
      total: 312 + Math.max(0, bookings.length - 5),
      completed: 298 + bookings.filter((b) => b.status === 'completed').length - 1,
      undelivered: bookings.filter((b) => b.status === 'undelivered').length,
      notShot: bookings.filter((b) => b.status === 'confirmed' && !b.checkedIn).length,
    }),
    [bookings]
  );

  const visibleRows = filtered.slice(0, 5);
  const allVisibleSelected =
    visibleRows.length > 0 && visibleRows.every((r) => Boolean(selectedIds[r.id]));

  const toggleAllVisible = (checked: boolean) => {
    const next = { ...selectedIds };
    visibleRows.forEach((r) => {
      next[r.id] = checked;
    });
    setSelectedIds(next);
  };

  const handleCopyId = (bookingNumber: string) => {
    setCopiedId(bookingNumber);
    navigator.clipboard?.writeText(bookingNumber).catch(() => {});
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  const selectedCount = Object.values(selectedIds).filter(Boolean).length;

  return (
    <div className="flex h-full flex-col gap-3">
      {/* Header + Import & New booking buttons mirroring studio/bookings/index.vue lines 4-45 */}
      <div className="flex items-end justify-between gap-2">
        <div>
          <h2 className={`text-xl font-bold leading-tight tracking-tight ${palette.text}`}>
            Bookings
          </h2>
          <p className={`text-[11px] ${palette.mutedText}`}>
            All customer bookings for Self Bookings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors ${
              isDark ? 'hover:bg-[#27272A]/60' : 'hover:bg-[#F4F4F5]'
            } ${palette.border} ${palette.text}`}
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Import</span>
          </button>
          <button
            type="button"
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-[#EA580B] px-3 text-xs font-medium text-white transition-colors hover:bg-[#C2410C]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New booking</span>
          </button>
        </div>
      </div>

      {/* 4 Static Stat Cards mirroring studio/bookings/index.vue lines 47-82 */}
      <div className="grid grid-cols-4 gap-2.5">
        <div className={`rounded-xl border px-3.5 py-2.5 ${palette.border} ${palette.mutedSoft}`}>
          <p className={`text-[11px] ${palette.mutedText}`}>Total</p>
          <p className={`mt-0.5 text-lg font-semibold tabular-nums ${palette.text}`}>
            {counts.total}
          </p>
          <p className={`text-[10px] ${palette.mutedText}`}>Excl. {testMode ? 1 : 0} test</p>
        </div>
        <div className={`rounded-xl border px-3.5 py-2.5 ${palette.border} ${palette.mutedSoft}`}>
          <p className={`text-[11px] ${palette.mutedText}`}>Completed</p>
          <p className="mt-0.5 text-lg font-semibold text-emerald-500 tabular-nums">
            {counts.completed}
          </p>
        </div>
        <div className={`rounded-xl border px-3.5 py-2.5 ${palette.border} ${palette.mutedSoft}`}>
          <p className={`text-[11px] ${palette.mutedText}`}>Undelivered</p>
          <p className="mt-0.5 text-lg font-semibold text-amber-500 tabular-nums">
            {counts.undelivered}
          </p>
        </div>
        <div className={`rounded-xl border px-3.5 py-2.5 ${palette.border} ${palette.mutedSoft}`}>
          <p className={`text-[11px] ${palette.mutedText}`}>Not shot · 10 Dec</p>
          <p className="mt-0.5 text-lg font-semibold text-yellow-500 tabular-nums">
            {counts.notShot}
          </p>
        </div>
      </div>

      {/* CrmListCard Toolbar + Filters + ResponsiveTable + Pagination mirroring CrmListCard.vue */}
      <div className="flex flex-1 min-h-0 flex-col justify-between gap-2">
        <div className="space-y-2">
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-2">
            <div className="relative flex-1">
              <Search
                className={`pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 ${palette.mutedText}`}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by customer name or booking ID"
                className={`h-8 w-full rounded-md border pl-8 pr-3 text-xs focus:border-[#EA580B] focus:outline-none ${palette.border} ${palette.inputBg} ${palette.text} placeholder:text-[#71717A]`}
              />
            </div>
            {selectedCount > 0 && (
              <span className="rounded-md bg-[#EA580B]/15 px-2 py-1 text-[11px] font-medium text-[#EA580B]">
                {selectedCount} selected
              </span>
            )}
            <button
              type="button"
              onClick={() => setShowFilters((p) => !p)}
              className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium ${palette.border} ${palette.text}`}
            >
              <Filter className="h-3 w-3" />
              <span>{showFilters ? 'Hide filters' : 'Filters'}</span>
            </button>
          </div>

          {showFilters && (
            <div
              className={`space-y-2 rounded-lg border p-2.5 text-[11px] ${palette.border} ${palette.mutedSoft}`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-medium ${palette.text}`}>Filter by</span>
                <button
                  type="button"
                  onClick={() => setShowFilters(false)}
                  className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-medium ${palette.mutedText} hover:text-[#EA580B]`}
                >
                  Collapse
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                <div className="space-y-1">
                  <label className={`block text-[10px] font-medium ${palette.mutedText}`}>Status</label>
                  <PortalSelect
                    value={statusFilter}
                    onChange={setStatusFilter}
                    palette={palette}
                    isDark={isDark}
                    options={[
                      { value: 'all', label: 'All Statuses' },
                      { value: 'confirmed', label: 'Confirmed' },
                      { value: 'completed', label: 'Completed' },
                      { value: 'undelivered', label: 'Undelivered' },
                      { value: 'cancelled', label: 'Cancelled' },
                    ]}
                  />
                </div>
                <div className="space-y-1">
                  <label className={`block text-[10px] font-medium ${palette.mutedText}`}>Payment</label>
                  <PortalSelect
                    value={paymentFilter}
                    onChange={setPaymentFilter}
                    palette={palette}
                    isDark={isDark}
                    options={[
                      { value: 'all', label: 'All Payments' },
                      { value: 'paid', label: 'Paid' },
                      { value: 'partially_paid', label: 'Partially Paid' },
                      { value: 'pending', label: 'Pending' },
                    ]}
                  />
                </div>
                <div className="space-y-1">
                  <label className={`block text-[10px] font-medium ${palette.mutedText}`}>Theme</label>
                  <PortalSelect
                    value={themeFilter}
                    onChange={setThemeFilter}
                    palette={palette}
                    isDark={isDark}
                    options={[
                      { value: 'all', label: 'All Themes' },
                      { value: 'Rumah Raya Nostalgia', label: 'Rumah Raya Nostalgia' },
                      { value: 'Mediterranean Raya Villa', label: 'Mediterranean Raya Villa' },
                      { value: 'The Grand Heritage', label: 'The Grand Heritage' },
                      { value: 'Keluarga Moden', label: 'Keluarga Moden' },
                    ]}
                  />
                </div>
                <div className="space-y-1">
                  <label className={`block text-[10px] font-medium ${palette.mutedText}`}>
                    Photographer
                  </label>
                  <PortalSelect
                    value={photographerFilter}
                    onChange={setPhotographerFilter}
                    palette={palette}
                    isDark={isDark}
                    options={[
                      { value: 'all', label: 'All Photographers' },
                      { value: 'Hafizuddin', label: 'Hafizuddin' },
                      { value: 'Aina Syafiqah', label: 'Aina Syafiqah' },
                      { value: 'Zulhilmi', label: 'Zulhilmi' },
                    ]}
                  />
                </div>
                <div className="space-y-1">
                  <label className={`block text-[10px] font-medium ${palette.mutedText}`}>
                    Date range
                  </label>
                  <PortalSelect
                    value={dateRangeFilter}
                    onChange={setDateRangeFilter}
                    palette={palette}
                    isDark={isDark}
                    options={[
                      { value: 'all', label: 'All Dates' },
                      { value: 'today', label: 'Today' },
                      { value: 'week', label: 'This Week' },
                      { value: 'month', label: 'This Month' },
                    ]}
                  />
                </div>
                <div className="space-y-1">
                  <label className={`block text-[10px] font-medium ${palette.mutedText}`}>
                    Test booking
                  </label>
                  <PortalSelect
                    value={testBookingFilter}
                    onChange={setTestBookingFilter}
                    palette={palette}
                    isDark={isDark}
                    options={[
                      { value: 'all', label: 'All Bookings' },
                      { value: 'real', label: 'Real only' },
                      { value: 'test', label: 'Test only' },
                    ]}
                  />
                </div>
                <div className="space-y-1">
                  <label className={`block text-[10px] font-medium ${palette.mutedText}`}>Addons</label>
                  <PortalSelect
                    value={addonsFilter}
                    onChange={setAddonsFilter}
                    palette={palette}
                    isDark={isDark}
                    options={[
                      { value: 'all', label: 'All' },
                      { value: 'with', label: 'With addons' },
                      { value: 'without', label: 'No addons' },
                    ]}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ResponsiveTable mirroring ResponsiveTable.vue + baseTableColumns in studio/bookings/index.vue */}
          <div
            ref={tableContainerRef}
            className={`relative overflow-visible rounded-md border ${palette.border} ${palette.card}`}
          >
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center px-4 py-8">
                <div
                  className="relative mb-5 w-full max-w-sm [mask-image:linear-gradient(to_bottom,black_42%,transparent_96%)]"
                  aria-hidden="true"
                >
                  <div
                    className={`overflow-hidden rounded-xl border ${palette.border} ${
                      isDark ? 'bg-[#27272A]/25' : 'bg-[#F4F4F5]/60'
                    }`}
                  >
                    {[
                      { name: 'w-28', sub: 'w-20', pill: 'w-14', fade: '' },
                      { name: 'w-24', sub: 'w-16', pill: 'w-12', fade: 'opacity-70' },
                      { name: 'w-20', sub: 'w-14', pill: 'w-12', fade: 'opacity-40' },
                    ].map((row, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center gap-3 border-b px-4 py-2.5 last:border-b-0 ${palette.border} ${row.fade}`}
                      >
                        <div
                          className={`h-7 w-7 shrink-0 rounded-[6px] ${
                            isDark ? 'bg-[#71717A]/25' : 'bg-[#A1A1AA]/25'
                          }`}
                        />
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div
                            className={`h-2 rounded-full ${row.name} ${
                              isDark ? 'bg-[#71717A]/35' : 'bg-[#A1A1AA]/35'
                            }`}
                          />
                          <div
                            className={`h-1.5 rounded-full ${row.sub} ${
                              isDark ? 'bg-[#71717A]/20' : 'bg-[#A1A1AA]/20'
                            }`}
                          />
                        </div>
                        <div
                          className={`h-5 shrink-0 rounded-full ${row.pill} ${
                            isDark ? 'bg-[#71717A]/20' : 'bg-[#A1A1AA]/20'
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <p
                  className={`bg-gradient-to-r bg-clip-text text-center text-sm font-semibold tracking-tight text-transparent ${
                    isDark
                      ? 'from-white via-white to-[#EA580B]'
                      : 'from-[#09090B] via-[#09090B] to-[#EA580B]'
                  }`}
                >
                  No booking found
                </p>
                <p className={`mt-1 max-w-xs text-center text-xs ${palette.mutedText}`}>
                  Try another name, booking, or filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setStatusFilter('all');
                    setPaymentFilter('all');
                    setThemeFilter('all');
                    setPhotographerFilter('all');
                    setDateRangeFilter('all');
                    setTestBookingFilter('all');
                    setAddonsFilter('all');
                  }}
                  className="mt-4 inline-flex h-8 cursor-pointer items-center justify-center rounded-md bg-[#EA580B] px-3.5 text-xs font-medium text-white shadow-[0_8px_28px_-6px_rgba(234,88,11,0.75)] transition-colors hover:bg-[#C2410C]"
                >
                  Clear search
                </button>
              </div>
            ) : (
              <table className="w-full text-xs">
                <thead
                  className={`border-b ${palette.border} ${
                    isDark ? 'bg-[#27272A]/45' : 'bg-[#F4F4F5]/80'
                  }`}
                >
                  <tr className={`text-left text-[11px] ${palette.mutedText}`}>
                    <th className="w-9 px-3 py-2.5">
                      <input
                        type="checkbox"
                        aria-label="Select all rows"
                        checked={allVisibleSelected}
                        onChange={(e) => toggleAllVisible(e.target.checked)}
                        className="h-3 w-3 rounded accent-[#EA580B]"
                      />
                    </th>
                    <th className="whitespace-nowrap px-3 py-2.5 font-medium">Booking ID</th>
                    <th className="whitespace-nowrap px-3 py-2.5 font-medium">Customer</th>
                    <th className="whitespace-nowrap px-3 py-2.5 font-medium">Date &amp; Time</th>
                    <th className="whitespace-nowrap px-3 py-2.5 font-medium">Theme / Package</th>
                    <th className="whitespace-nowrap px-3 py-2.5 font-medium">Amount</th>
                    <th className="whitespace-nowrap px-3 py-2.5 font-medium">Payment</th>
                    <th className="whitespace-nowrap px-3 py-2.5 font-medium">Status</th>
                    <th className="whitespace-nowrap px-3 py-2.5 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map((row, rowIndex) => {
                    const openUpward = rowIndex >= visibleRows.length - 2;
                    const isMenuOpen = openActionRowId === row.id;
                    return (
                      <tr
                        key={row.id}
                        className={`border-b last:border-b-0 transition-colors ${palette.border} ${
                          isDark ? 'hover:bg-[#27272A]/35' : 'hover:bg-[#F4F4F5]/60'
                        } ${selectedIds[row.id] ? (isDark ? 'bg-[#27272A]/40' : 'bg-[#F4F4F5]') : ''}`}
                      >
                        <td className="w-9 px-3 py-2.5">
                          <input
                            type="checkbox"
                            aria-label={`Select ${row.bookingNumber}`}
                            checked={Boolean(selectedIds[row.id])}
                            onChange={(e) =>
                              setSelectedIds((prev) => ({ ...prev, [row.id]: e.target.checked }))
                            }
                            className="h-3 w-3 rounded accent-[#EA580B]"
                          />
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate font-mono text-[10.5px] font-medium text-[#EA580B]">
                              #{row.bookingNumber}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyId(row.bookingNumber)}
                              title="Copy Booking ID"
                              className={`shrink-0 cursor-pointer rounded p-0.5 ${palette.mutedText} hover:text-[#EA580B]`}
                            >
                              {copiedId === row.bookingNumber ? (
                                <Check className="h-2.5 w-2.5 text-emerald-500" />
                              ) : (
                                <Copy className="h-2.5 w-2.5" />
                              )}
                            </button>
                          </div>
                        </td>
                        <td className="max-w-[140px] px-3 py-2.5">
                          <span className={`block truncate text-[11px] font-medium ${palette.text}`}>
                            {row.customerName}
                          </span>
                          <span className={`block truncate text-[10px] ${palette.mutedText}`}>
                            {row.whatsapp}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-2.5">
                          <span className={`block text-[11px] font-medium ${palette.text}`}>
                            {row.dayLabel} 2026
                          </span>
                          <span className={`block text-[10px] ${palette.mutedText}`}>
                            {row.time}–{row.endTime}
                          </span>
                        </td>
                        <td className="max-w-[155px] px-3 py-2.5">
                          <span className={`block truncate text-[11px] font-medium ${palette.text}`}>
                            {row.themeName}
                          </span>
                          <span className={`block truncate text-[10px] ${palette.mutedText}`}>
                            {row.packageName}
                          </span>
                        </td>
                        <td className={`whitespace-nowrap px-3 py-2.5 text-[11px] font-medium tabular-nums ${palette.text}`}>
                          RM {row.amount}
                        </td>
                        <td className="whitespace-nowrap px-3 py-2.5">
                          <span
                            className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${
                              row.paymentStatus === 'paid'
                                ? 'bg-emerald-500/15 text-emerald-400'
                                : 'bg-amber-500/15 text-amber-400'
                            }`}
                          >
                            {row.paymentStatus === 'partially_paid' ? 'Deposit' : row.paymentStatus}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-2.5">
                          <span
                            className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-medium capitalize ${
                              row.checkedIn || row.status === 'completed'
                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                                : row.status === 'undelivered'
                                ? 'border-amber-500/40 bg-amber-500/10 text-amber-400'
                                : 'border-blue-500/40 bg-blue-500/10 text-blue-400'
                            }`}
                          >
                            {row.checkedIn && row.status === 'confirmed' ? 'Checked' : row.status}
                          </span>
                        </td>
                        <td className="relative px-3 py-2.5 text-right" data-booking-actions-menu>
                          <button
                            type="button"
                            aria-label="Booking actions"
                            aria-expanded={isMenuOpen}
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenActionRowId((prev) => (prev === row.id ? null : row.id));
                            }}
                            className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors ${
                              isDark ? 'hover:bg-[#27272A]' : 'hover:bg-[#F4F4F5]'
                            } ${palette.mutedText}`}
                          >
                            <MoreVertical className="h-3.5 w-3.5" />
                          </button>

                          {isMenuOpen && (
                            <div
                              className={`absolute right-3 z-50 w-44 rounded-lg border p-1 text-left shadow-xl ${
                                openUpward ? 'bottom-full mb-1' : 'top-full mt-1'
                              } ${palette.border} ${isDark ? 'bg-[#09090B]' : 'bg-white'}`}
                            >
                              <button
                                type="button"
                                className={`flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[11px] font-medium ${palette.text} ${
                                  isDark ? 'hover:bg-[#27272A]' : 'hover:bg-[#F4F4F5]'
                                }`}
                              >
                                <Eye className="h-3.5 w-3.5" />
                                <span>View Details</span>
                              </button>
                              <button
                                type="button"
                                className={`flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[11px] font-medium ${palette.text} ${
                                  isDark ? 'hover:bg-[#27272A]' : 'hover:bg-[#F4F4F5]'
                                }`}
                              >
                                <ReceiptText className="h-3.5 w-3.5" />
                                <span>View Payments</span>
                              </button>
                              {row.status === 'confirmed' && (
                                <>
                                  <div className={`my-1 h-px ${isDark ? 'bg-[#27272A]' : 'bg-[#E4E4E7]'}`} />
                                  <button
                                    type="button"
                                    className={`flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[11px] font-medium text-red-500 ${
                                      isDark ? 'hover:bg-red-500/10' : 'hover:bg-red-50'
                                    }`}
                                  >
                                    <XCircle className="h-3.5 w-3.5" />
                                    <span>Cancel Booking</span>
                                  </button>
                                </>
                              )}
                              {row.isTestBooking && (
                                <>
                                  <div className={`my-1 h-px ${isDark ? 'bg-[#27272A]' : 'bg-[#E4E4E7]'}`} />
                                  <button
                                    type="button"
                                    className={`flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[11px] font-medium text-red-500 ${
                                      isDark ? 'hover:bg-red-500/10' : 'hover:bg-red-50'
                                    }`}
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    <span>Delete Test Booking</span>
                                  </button>
                                </>
                              )}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* CrmListPagination Footer */}
        <div className={`flex items-center justify-between pt-1 text-[11px] ${palette.mutedText}`}>
          <span>
            Showing 1 to {visibleRows.length} of {counts.total} entries
          </span>
          <div className="flex items-center gap-1.5">
            <span>Page 1 of {Math.ceil(counts.total / 5)}</span>
            <span className={`inline-flex h-6 w-6 items-center justify-center rounded border opacity-50 ${palette.border}`}>
              <ChevronLeft className="h-3 w-3" />
            </span>
            <span className={`inline-flex h-6 w-6 items-center justify-center rounded border ${palette.border}`}>
              <ChevronRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
