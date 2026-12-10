import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  CalendarDays,
  CheckCheck,
  CheckCircle2,
  ChevronsUpDown,
  Coins,
  ListTodo,
  MessageCircle,
  Moon,
  PanelLeft,
  Sun,
} from 'lucide-react';

export type HeaderPopoverKey = 'actions' | 'credits' | 'notifications' | null;

export interface ActionItem {
  id: string;
  title: string;
  description: string;
  scope: 'Self Bookings' | 'Platform';
  severity: 'error' | 'warning' | 'info';
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export const INITIAL_ACTION_ITEMS: ActionItem[] = [
  {
    id: 'act-1',
    title: 'Connect CHIP settlement bank',
    description: 'Verify your studio bank account to enable direct daily payouts.',
    scope: 'Platform',
    severity: 'warning',
  },
  {
    id: 'act-2',
    title: 'Configure Raya peak buffer',
    description: 'Add a 10-minute reset buffer between busy weekend sessions.',
    scope: 'Self Bookings',
    severity: 'info',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'New booking #SF-2026-841',
    body: 'Firdaus Azizi Hashim booked Rumah Raya Nostalgia for 11 Dec, 17:30.',
    time: '4m ago',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Direct payout settled',
    body: 'RM 1,420.00 from CHIP FPX collections was settled to Maybank.',
    time: '2h ago',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Sofea Marisa completed deposit',
    body: 'RM 180.00 paid via DuitNow QR for Mediterranean Raya Villa.',
    time: 'Yesterday',
    read: true,
  },
];

export interface Palette {
  shell: string;
  card: string;
  mutedBg: string;
  mutedSoft: string;
  border: string;
  text: string;
  mutedText: string;
  inputBg: string;
}

interface PortalHeaderProps {
  activeNavLabel: string;
  openPopover: HeaderPopoverKey;
  onTogglePopover: (key: Exclude<HeaderPopoverKey, null>) => void;
  onClosePopover: () => void;
  actionItems: ActionItem[];
  resolvedActions: Record<string, boolean>;
  onToggleActionResolved: (id: string) => void;
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
  onMarkAllNotificationsRead: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  palette: Palette;
  interactive?: boolean;
}

const FyraAiMark: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g
      transform="translate(10.5 13.5) scale(0.8) translate(-12 -12)"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m14.31 8 5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16 3.95 6.06M14.31 16H2.83m13.79-4-5.74 9.94" />
    </g>
    <path
      d="M19.5 1.25Q19.95 4.05 22.75 4.5 19.95 4.95 19.5 7.75 19.05 4.95 16.25 4.5 19.05 4.05 19.5 1.25Z"
      fill="currentColor"
    />
  </svg>
);

const StudioMarkAvatar: React.FC = () => (
  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white p-1.5 shadow-sm ring-1 ring-black/10">
    <img
      src="/img/Asset 2.png"
      alt="Sesifoto Studio"
      width={20}
      height={20}
      className="h-full w-full object-contain"
    />
  </span>
);

export const PortalHeader: React.FC<PortalHeaderProps> = ({
  activeNavLabel,
  openPopover,
  onTogglePopover,
  onClosePopover,
  actionItems,
  resolvedActions,
  onToggleActionResolved,
  notifications,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  isDark,
  onToggleTheme,
  palette,
  interactive = true,
}) => {
  const reducedMotion = useReducedMotion();

  const remainingActions = actionItems.filter((item) => !resolvedActions[item.id]);
  const incompleteCount = remainingActions.length;
  const unreadCount = notifications.filter((n) => !n.read).length;

  const popoverSurface = isDark
    ? 'border-[#27272A] bg-[#09090B] text-[#FAFAFA]'
    : 'border-[#E4E4E7] bg-white text-[#09090B]';
  const itemHover = isDark ? 'hover:bg-[#27272A]/45' : 'hover:bg-[#F4F4F5]/80';
  const ringBg = isDark ? 'ring-black' : 'ring-white';
  const dividerBg = isDark ? 'bg-[#27272A]' : 'bg-[#E4E4E7]';
  const ghostBtnHover = isDark
    ? 'hover:bg-[#27272A]/60 hover:text-white'
    : 'hover:bg-[#F4F4F5] hover:text-[#09090B]';

  const popoverTransition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <header
      onClick={(e) => e.stopPropagation()}
      className={`relative z-30 flex h-12 shrink-0 items-center justify-between gap-2 rounded-tr-xl border-b px-4 md:rounded-tr-2xl ${
        palette.border
      } ${isDark ? 'bg-black/95' : 'bg-white/95'}`}
    >
      {/* Left: PageHeader (decorative SidebarTrigger + Separator + Breadcrumb) */}
      <div className="flex items-center gap-2 text-xs">
        <button
          type="button"
          aria-label="Toggle sidebar"
          className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-transform active:scale-95 ${palette.mutedText} ${ghostBtnHover}`}
        >
          <PanelLeft className="h-3.5 w-3.5" />
        </button>
        <span className={`h-3.5 w-px ${dividerBg}`} aria-hidden="true" />
        <span className={palette.mutedText}>Studio</span>
        <span className="text-[#71717A]" aria-hidden="true">
          &rsaquo;
        </span>
        <span className={`font-medium ${palette.text}`}>{activeNavLabel}</span>
      </div>

      {/* Right: Real Office UI Header Toolbar matching reference image */}
      <div className="flex shrink-0 items-center gap-1.5">
        {/* 1. HeaderActionsNeeded (Setup checklist popover) */}
        <div className="relative">
          <button
            type="button"
            aria-label={
              incompleteCount > 0 ? `${incompleteCount} setup items remaining` : 'Setup'
            }
            aria-expanded={interactive && openPopover === 'actions'}
            onClick={() => interactive && onTogglePopover('actions')}
            className={`relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-transform active:scale-95 ${
              interactive && openPopover === 'actions'
                ? isDark
                  ? 'bg-[#27272A]/70 text-white'
                  : 'bg-[#F4F4F5] text-[#09090B]'
                : `${palette.mutedText} ${ghostBtnHover}`
            }`}
          >
            <ListTodo className="h-4 w-4" />
            {incompleteCount > 0 && (
              <span
                className={`absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-semibold leading-none text-white ring-2 ${ringBg}`}
              >
                {incompleteCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {interactive && openPopover === 'actions' && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.97 }}
                transition={popoverTransition}
                className={`absolute right-0 top-full z-50 mt-1.5 w-80 origin-top-right rounded-md border shadow-md outline-none ${popoverSurface}`}
              >
                <div className={`flex items-start justify-between gap-3 border-b px-4 py-3 ${palette.border}`}>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">Setup</p>
                    <p className={`text-[11px] ${palette.mutedText}`}>
                      {incompleteCount > 0
                        ? `${incompleteCount} remaining for this product`
                        : 'Checklist clear for this product'}
                    </p>
                  </div>
                  {incompleteCount > 0 && (
                    <span
                      className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-medium tabular-nums ${palette.border} ${palette.mutedSoft} ${palette.mutedText}`}
                    >
                      {incompleteCount}
                    </span>
                  )}
                </div>

                {remainingActions.length === 0 ? (
                  <div className="flex flex-col items-center justify-center gap-2 px-4 py-8 text-center">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${palette.mutedBg}`}
                    >
                      <CheckCircle2 className={`h-5 w-5 ${palette.mutedText}`} />
                    </div>
                    <p className="text-sm font-medium">You are all set</p>
                    <p className={`max-w-[14rem] text-xs ${palette.mutedText}`}>
                      No pending setup actions right now.
                    </p>
                  </div>
                ) : (
                  <div className="max-h-72 overflow-y-auto py-1">
                    {remainingActions.map((action) => (
                      <button
                        key={action.id}
                        type="button"
                        onClick={() => onToggleActionResolved(action.id)}
                        className={`flex w-full cursor-pointer items-start gap-3 px-4 py-2.5 text-left transition-colors ${itemHover}`}
                      >
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                            action.severity === 'error'
                              ? 'bg-red-500'
                              : action.severity === 'warning'
                              ? 'bg-amber-500'
                              : 'bg-[#A1A1AA]/60'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-xs font-medium">{action.title}</p>
                            <span
                              className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-medium ${palette.border} ${palette.mutedText}`}
                            >
                              {action.scope}
                            </span>
                          </div>
                          <p className={`line-clamp-2 text-[11px] ${palette.mutedText}`}>
                            {action.description}
                          </p>
                        </div>
                        <ArrowRight className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${palette.mutedText}`} />
                      </button>
                    ))}
                  </div>
                )}

                <div className={`border-t p-2 ${palette.border}`}>
                  <button
                    type="button"
                    onClick={onClosePopover}
                    className={`flex h-8 w-full cursor-pointer items-center justify-between rounded-md px-2.5 text-xs font-medium transition-colors ${palette.mutedText} ${ghostBtnHover}`}
                  >
                    <span>
                      {incompleteCount > 0 ? 'View all setup items' : 'Open Setup'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 2. HeaderCreditUsage (WhatsApp credits only — no AI, no Storage) */}
        <div className="relative">
          <button
            type="button"
            aria-label="Credits usage"
            aria-expanded={interactive && openPopover === 'credits'}
            onClick={() => interactive && onTogglePopover('credits')}
            className={`inline-flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 transition-transform active:scale-[0.98] ${
              interactive && openPopover === 'credits'
                ? isDark
                  ? 'bg-[#27272A]/70 text-white'
                  : 'bg-[#F4F4F5] text-[#09090B]'
                : ghostBtnHover
            }`}
          >
            <Coins className="h-3.5 w-3.5 shrink-0 text-[#EA580B]" />
            <span className="flex min-w-[68px] flex-col items-start gap-1">
              <span className={`text-[11px] font-semibold leading-none tabular-nums ${palette.text}`}>
                420 / 500
              </span>
              <span className="h-1 w-full overflow-hidden rounded-full bg-[#EA580B]/20">
                <span className="block h-full w-[16%] rounded-full bg-[#EA580B]" />
              </span>
            </span>
          </button>

          <AnimatePresence>
            {interactive && openPopover === 'credits' && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.97 }}
                transition={popoverTransition}
                className={`absolute right-0 top-full z-50 mt-1.5 w-80 origin-top-right rounded-md border shadow-md outline-none ${popoverSurface}`}
              >
                <div className={`border-b px-4 py-3 ${palette.border}`}>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold">Credits</p>
                      <p className={`text-[11px] ${palette.mutedText}`}>
                        Healthy · 420 remaining
                      </p>
                    </div>
                    <Coins className={`h-4 w-4 ${palette.mutedText}`} />
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div className={`flex items-center justify-between text-[11px] ${palette.mutedText}`}>
                      <span>Free used (lifetime)</span>
                      <span className={`font-medium tabular-nums ${palette.text}`}>80 / 500</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EA580B]/20">
                      <div className="h-full w-[16%] rounded-full bg-[#EA580B]" />
                    </div>
                  </div>
                </div>

                <div className="px-4 py-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-md bg-[#EA580B]/10 p-1.5">
                      <MessageCircle className="h-3.5 w-3.5 text-[#EA580B]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium">WhatsApp</p>
                        <p className={`text-[11px] tabular-nums ${palette.mutedText}`}>80 / 500</p>
                      </div>
                      <p className={`mt-0.5 text-[11px] ${palette.mutedText}`}>
                        420 free left · 0 paid
                      </p>
                    </div>
                  </div>
                </div>

                <div className={`border-t px-4 py-3 ${palette.border}`}>
                  <button
                    type="button"
                    onClick={onClosePopover}
                    className="h-8 w-full cursor-pointer rounded-md bg-[#EA580B] text-xs font-medium text-white transition-colors hover:bg-[#C2410C]"
                  >
                    Credits
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 3. Decorative ProductSwitcherCompact (transparent ghost button matching screenshot) */}
        <button
          type="button"
          aria-label="Product switcher: Self Bookings"
          className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md px-2 transition-transform active:scale-[0.98] ${palette.mutedText} ${ghostBtnHover}`}
        >
          <CalendarDays className="h-3.5 w-3.5 shrink-0" />
          <span className={`whitespace-nowrap text-xs font-medium ${palette.text}`}>
            Self Bookings
          </span>
          <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 opacity-50" />
        </button>

        <span className={`mx-0.5 h-4 w-px ${dividerBg}`} aria-hidden="true" />

        {/* 4. Decorative Ask Fyra pill (exact FyraAiFab.vue .fyra-ai-header look from screenshot) */}
        <button
          type="button"
          aria-label="Ask Fyra AI"
          style={{
            background: isDark
              ? 'linear-gradient(#000000, #000000) padding-box, linear-gradient(135deg, rgba(234, 88, 11, 0.52), #27272A 50%, rgba(234, 88, 11, 0.32)) border-box'
              : 'linear-gradient(#FFFFFF, #FFFFFF) padding-box, linear-gradient(135deg, rgba(234, 88, 11, 0.5), #E4E4E7 50%, rgba(234, 88, 11, 0.3)) border-box',
          }}
          className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-transparent pl-1 pr-2.5 text-xs font-semibold tracking-[-0.01em] transition-transform hover:brightness-110 active:scale-95 ${palette.text}`}
        >
          <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#EA580B] text-black">
            <FyraAiMark size={13} />
          </span>
          <span>Ask Fyra</span>
        </button>

        {/* 5. HeaderNotifications (Bell + #EA580B unread count badge + popover) */}
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            aria-expanded={interactive && openPopover === 'notifications'}
            onClick={() => interactive && onTogglePopover('notifications')}
            className={`relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-transform active:scale-95 ${
              interactive && openPopover === 'notifications'
                ? isDark
                  ? 'bg-[#27272A]/70 text-white'
                  : 'bg-[#F4F4F5] text-[#09090B]'
                : `${palette.mutedText} ${ghostBtnHover}`
            }`}
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span
                className={`absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EA580B] px-1 text-[10px] font-semibold leading-none text-white ring-2 ${ringBg}`}
              >
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {interactive && openPopover === 'notifications' && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.97 }}
                transition={popoverTransition}
                className={`absolute right-0 top-full z-50 mt-1.5 w-80 origin-top-right rounded-md border shadow-md outline-none ${popoverSurface}`}
              >
                <div className={`flex items-center justify-between border-b px-4 py-3 ${palette.border}`}>
                  <div>
                    <p className="text-sm font-semibold">Notifications</p>
                    {unreadCount > 0 && (
                      <p className={`text-[11px] ${palette.mutedText}`}>{unreadCount} unread</p>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllNotificationsRead}
                      className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 text-xs font-medium transition-colors ${palette.mutedText} ${ghostBtnHover}`}
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      <span>Mark all</span>
                    </button>
                  )}
                </div>

                <div className={`max-h-72 divide-y overflow-y-auto ${isDark ? 'divide-[#27272A]' : 'divide-[#E4E4E7]'}`}>
                  {notifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onMarkNotificationRead(item.id)}
                      className={`flex w-full cursor-pointer gap-3 px-4 py-3 text-left transition-colors ${itemHover}`}
                    >
                      <span
                        className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                          item.read ? 'bg-transparent' : 'bg-[#EA580B]'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className={`truncate text-xs ${item.read ? 'font-medium' : 'font-semibold'}`}>
                          {item.title}
                        </p>
                        <p className={`line-clamp-2 text-[11px] ${palette.mutedText}`}>{item.body}</p>
                        <p className={`text-[10px] opacity-75 ${palette.mutedText}`}>{item.time}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className={`border-t p-2 ${palette.border}`}>
                  <button
                    type="button"
                    onClick={onClosePopover}
                    className={`h-8 w-full cursor-pointer rounded-md text-xs font-medium transition-colors ${palette.mutedText} ${ghostBtnHover}`}
                  >
                    View all notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 6. Theme Toggle (Single icon button — Moon replaces Sun & vice versa, triggers left-to-right slide reveal) */}
        <button
          type="button"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => interactive && onToggleTheme()}
          className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-transform active:scale-95 ${palette.mutedText} ${ghostBtnHover}`}
        >
          {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>

        {/* 7. Decorative NavUserMenu circular studio avatar (matching screenshot) */}
        <button
          type="button"
          aria-label="Account menu"
          className="ml-0.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-transform hover:opacity-90 active:scale-95"
        >
          <StudioMarkAvatar />
        </button>
      </div>
    </header>
  );
};
