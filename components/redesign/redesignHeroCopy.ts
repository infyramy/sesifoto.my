import type { Language } from '../../translations';

export interface RedesignHeroCopy {
  badge: string;
  headline: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  snapshotAlt: string;
  metricsLine: string;
  compactMetricsLine: string;
  studiosLabel: string;
  directoryCta: string;
}

export const redesignHeroCopy: Record<Language, RedesignHeroCopy> = {
  en: {
    badge: 'RAYA 2026',
    headline: 'Less admin,\nmore bookings.',
    subtitle:
      'Sesifoto automates your studio bookings 24/7, directs FPX payouts via CHIP, and issues instant QR arrival passes so your team stays focused on the shoot.',
    primaryCta: 'Start with Sesifoto',
    secondaryCta: 'View live demo',
    snapshotAlt:
      'Sesifoto dashboard showing studio sales, bookings, slot utilization, and quick actions',
    metricsLine: '20k+ bookings and RM 3.16M+ studio volume processed',
    compactMetricsLine: '20k+ bookings · RM 3.16M+ volume',
    studiosLabel: 'Trusted by photography studios nationwide',
    directoryCta: 'Browse studio directory',
  },
  bm: {
    badge: 'Musim Raya 2026',
    headline: 'Pelanggan booking sendiri.\nStudio fokus pada sesi foto.',
    subtitle:
      'Pelanggan pilih set, tempah slot dan buat bayaran sendiri. Team studio boleh fokus pada sesi foto.',
    primaryCta: 'Mula sekarang',
    secondaryCta: 'Cuba demo',
    snapshotAlt:
      'Paparan dashboard Sesifoto menunjukkan jualan studio, tempahan, penggunaan slot dan tindakan pantas',
    metricsLine: '20k+ tempahan · RM3.16 juta+ jualan studio',
    compactMetricsLine: '20k+ tempahan · RM3.16 juta+ jualan studio',
    studiosLabel: 'Dipercayai studio fotografi di Malaysia.',
    directoryCta: 'Lihat direktori studio',
  },
};
