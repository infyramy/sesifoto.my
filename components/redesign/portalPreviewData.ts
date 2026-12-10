export type RangeKey = 'Today' | '7D' | 'All' | 'Custom';
export type CustomPresetKey = '1–10 Dec' | 'Last 14D' | 'Nov 2026';

export type SidebarTab = 'Dashboard' | 'Calendar' | 'Bookings';

export type BookingStatus = 'confirmed' | 'completed' | 'undelivered' | 'cancelled';
export type PaymentStatus = 'paid' | 'partially_paid' | 'pending';

export interface PortalBooking {
  id: string;
  bookingNumber: string;
  dayLabel: string;
  dateISO: string;
  time: string;
  endTime: string;
  relative?: string;
  customerName: string;
  whatsapp: string;
  themeName: string;
  packageName: string;
  photographer: string;
  amount: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  checkedIn: boolean;
  isTestBooking?: boolean;
}

export interface RangeMetrics {
  sales: number;
  salesDelta: number | null;
  bookingsCount: number;
  bookingsDelta: number | null;
  totalAvailableSlots: number;
  bookedSlotsOffset: number;
  cancelledCount: number;
  salesSeries: Array<{ label: string; revenue: number; bookings: number }>;
}

export const RANGE_METRICS: Record<RangeKey, RangeMetrics> = {
  Today: {
    sales: 1120,
    salesDelta: 18.4,
    bookingsCount: 4,
    bookingsDelta: 33.3,
    totalAvailableSlots: 12,
    bookedSlotsOffset: 1,
    cancelledCount: 0,
    salesSeries: [
      { label: '09:00', revenue: 180, bookings: 1 },
      { label: '11:00', revenue: 360, bookings: 1 },
      { label: '14:00', revenue: 280, bookings: 1 },
      { label: '17:30', revenue: 300, bookings: 1 },
    ],
  },
  '7D': {
    sales: 6840,
    salesDelta: 24.5,
    bookingsCount: 26,
    bookingsDelta: 133.3,
    totalAvailableSlots: 96,
    bookedSlotsOffset: 23,
    cancelledCount: 0,
    salesSeries: [
      { label: '4 Dec', revenue: 640, bookings: 3 },
      { label: '5 Dec', revenue: 920, bookings: 4 },
      { label: '6 Dec', revenue: 780, bookings: 3 },
      { label: '7 Dec', revenue: 1140, bookings: 4 },
      { label: '8 Dec', revenue: 880, bookings: 3 },
      { label: '9 Dec', revenue: 1680, bookings: 6 },
      { label: '10 Dec', revenue: 800, bookings: 3 },
    ],
  },
  All: {
    sales: 84320,
    salesDelta: null,
    bookingsCount: 312,
    bookingsDelta: null,
    totalAvailableSlots: 994,
    bookedSlotsOffset: 309,
    cancelledCount: 2,
    salesSeries: [
      { label: 'Jul', revenue: 8400, bookings: 32 },
      { label: 'Aug', revenue: 11200, bookings: 42 },
      { label: 'Sep', revenue: 12900, bookings: 48 },
      { label: 'Oct', revenue: 15600, bookings: 58 },
      { label: 'Nov', revenue: 19400, bookings: 72 },
      { label: 'Dec', revenue: 16820, bookings: 60 },
    ],
  },
  Custom: {
    sales: 19450,
    salesDelta: 14.2,
    bookingsCount: 71,
    bookingsDelta: 12.0,
    totalAvailableSlots: 240,
    bookedSlotsOffset: 68,
    cancelledCount: 0,
    salesSeries: [
      { label: 'W1', revenue: 3920, bookings: 14 },
      { label: 'W2', revenue: 4680, bookings: 17 },
      { label: 'W3', revenue: 5190, bookings: 19 },
      { label: 'W4', revenue: 5660, bookings: 21 },
    ],
  },
};

export const CUSTOM_PRESET_DATA: Record<CustomPresetKey, RangeMetrics> = {
  '1–10 Dec': RANGE_METRICS.Custom,
  'Last 14D': {
    sales: 13280,
    salesDelta: 21.0,
    bookingsCount: 49,
    bookingsDelta: 16.4,
    totalAvailableSlots: 180,
    bookedSlotsOffset: 46,
    cancelledCount: 0,
    salesSeries: [
      { label: '27–29 Nov', revenue: 2840, bookings: 11 },
      { label: '30–2 Dec', revenue: 3120, bookings: 12 },
      { label: '3–6 Dec', revenue: 3560, bookings: 13 },
      { label: '7–10 Dec', revenue: 3760, bookings: 13 },
    ],
  },
  'Nov 2026': {
    sales: 24910,
    salesDelta: 28.0,
    bookingsCount: 92,
    bookingsDelta: 22.0,
    totalAvailableSlots: 320,
    bookedSlotsOffset: 89,
    cancelledCount: 1,
    salesSeries: [
      { label: 'W1', revenue: 4920, bookings: 18 },
      { label: 'W2', revenue: 5840, bookings: 22 },
      { label: 'W3', revenue: 6750, bookings: 25 },
      { label: 'W4', revenue: 7400, bookings: 27 },
    ],
  },
};

export const INITIAL_BOOKINGS: PortalBooking[] = [
  {
    id: 'bk-841',
    bookingNumber: 'SF-2026-841',
    dayLabel: '11 Dec',
    dateISO: '2026-12-11',
    time: '17:30',
    endTime: '18:00',
    relative: 'Tomorrow',
    customerName: 'Firdaus Azizi Hashim',
    whatsapp: '+60 12-448 9210',
    themeName: 'Rumah Raya Nostalgia',
    packageName: 'Raya Keluarga (6 Pax)',
    photographer: 'Amirul Hakim',
    amount: 280,
    status: 'confirmed',
    paymentStatus: 'paid',
    checkedIn: false,
  },
  {
    id: 'bk-840',
    bookingNumber: 'SF-2026-840',
    dayLabel: '13 Dec',
    dateISO: '2026-12-13',
    time: '18:30',
    endTime: '18:45',
    customerName: 'Sofea Marisa Zainal',
    whatsapp: '+60 19-310 5541',
    themeName: 'Mediterranean Raya Villa',
    packageName: 'Pasangan Klasik (2 Pax)',
    photographer: 'Nadia Zulkifli',
    amount: 180,
    status: 'confirmed',
    paymentStatus: 'paid',
    checkedIn: false,
  },
  {
    id: 'bk-839',
    bookingNumber: 'SF-2026-839',
    dayLabel: '15 Dec',
    dateISO: '2026-12-15',
    time: '10:00',
    endTime: '10:30',
    customerName: 'Arif Irfan Jalil',
    whatsapp: '+60 13-778 1902',
    themeName: 'The Grand Heritage',
    packageName: 'Raya Besar (10 Pax)',
    photographer: 'Amirul Hakim',
    amount: 340,
    status: 'confirmed',
    paymentStatus: 'partially_paid',
    checkedIn: false,
  },
  {
    id: 'bk-838',
    bookingNumber: 'SF-2026-838',
    dayLabel: '9 Dec',
    dateISO: '2026-12-09',
    time: '16:00',
    endTime: '16:30',
    customerName: 'Nurul Izzati',
    whatsapp: '+60 17-904 6621',
    themeName: 'Keluarga Moden',
    packageName: 'Minimal White',
    photographer: 'Faris Danial',
    amount: 180,
    status: 'undelivered',
    paymentStatus: 'paid',
    checkedIn: true,
  },
  {
    id: 'bk-837',
    bookingNumber: 'SF-2026-837',
    dayLabel: '8 Dec',
    dateISO: '2026-12-08',
    time: '11:00',
    endTime: '11:30',
    customerName: 'Hakim & Sara',
    whatsapp: '+60 11-289 3314',
    themeName: 'Studio Potret Klasik',
    packageName: 'Pasangan Klasik',
    photographer: 'Nadia Zulkifli',
    amount: 160,
    status: 'completed',
    paymentStatus: 'paid',
    checkedIn: true,
  },
];

export const CALENDAR_DAY_COUNTS: Record<number, number> = {
  1: 2,
  2: 3,
  4: 5,
  5: 4,
  6: 6,
  8: 3,
  10: 2,
  11: 4,
  12: 7,
  13: 5,
  15: 4,
  19: 5,
  20: 7,
  26: 4,
  27: 5,
};
