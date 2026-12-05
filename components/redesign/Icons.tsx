import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

const baseProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
  className,
});

export const ArrowRightIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const ArrowUpRightIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg {...baseProps(size, className)}>
    <path d="m5 12 4.5 4.5L19 7" />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg {...baseProps(size, className)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const CalendarIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="4" width="18" height="17" rx="3" />
    <path d="M8 2v4M16 2v4M3 9h18" />
  </svg>
);

export const QrCodeIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <path d="M14 14h3v3M14 21h7v-4M21 14h-1" />
  </svg>
);

export const CreditCardIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="M2.5 10h19M6.5 15h4" />
  </svg>
);

export const CameraIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h2l1.2-1.8h4.6L15.5 5h2A2.5 2.5 0 0 1 20 7.5v10a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-10Z" />
    <circle cx="12" cy="12.5" r="3.5" />
  </svg>
);

export const UsersIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="9" cy="8" r="3.25" />
    <path d="M3.5 19c0-2.9 2.4-5 5.5-5s5.5 2.1 5.5 5" />
    <circle cx="17" cy="9" r="2.25" />
    <path d="M17 14.5c2 0 3.5 1.5 3.5 4.5" />
  </svg>
);

export const StoreIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 9V6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5V9" />
    <path d="M3 9h18l-1 4.2a2 2 0 0 1-2 1.8H6a2 2 0 0 1-2-1.8L3 9Z" />
    <path d="M5 15v5h14v-5" />
  </svg>
);

export const ClockIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const LockIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="4" y="10" width="16" height="10" rx="2.5" />
    <path d="M8 10V7a4 4 0 1 1 8 0v3" />
  </svg>
);

export const BellIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4s2-1.5 2-6.5Z" />
    <path d="M10 19a2 2 0 0 0 4 0" />
  </svg>
);

export const MenuToggleIcon: React.FC<{ open: boolean; className?: string }> = ({ open, className }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    aria-hidden="true"
    className={className}
  >
    <line
      x1="4"
      y1="8"
      x2="20"
      y2="8"
      className="origin-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        transform: open ? 'translateY(4px) rotate(45deg)' : 'translateY(0) rotate(0deg)',
      }}
    />
    <line
      x1="4"
      y1="16"
      x2="20"
      y2="16"
      className="origin-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        transform: open ? 'translateY(-4px) rotate(-45deg)' : 'translateY(0) rotate(0deg)',
      }}
    />
  </svg>
);
