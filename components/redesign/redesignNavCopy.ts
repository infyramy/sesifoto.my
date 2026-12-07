import type { Language } from '../../translations';

export interface RedesignNavCopy {
  links: { id: string; label: string }[];
  signIn: string;
  cta: string;
  classicLabel: string;
  directoryLabel: string;
}

export const redesignNavCopy: Record<Language, RedesignNavCopy> = {
  en: {
    links: [
      { id: 'v2-flow', label: 'Workflow' },
      { id: 'v2-features', label: 'Features' },
      { id: 'v2-studios', label: 'Studios' },
      { id: 'v2-pricing', label: 'Pricing' },
      { id: 'v2-faq', label: 'FAQ' },
    ],
    signIn: 'Log in',
    cta: 'Get started',
    classicLabel: 'Original',
    directoryLabel: 'Studios',
  },
  bm: {
    links: [
      { id: 'v2-flow', label: 'Aliran' },
      { id: 'v2-features', label: 'Fungsi' },
      { id: 'v2-studios', label: 'Studio' },
      { id: 'v2-pricing', label: 'Harga' },
      { id: 'v2-faq', label: 'Soalan' },
    ],
    signIn: 'Log masuk',
    cta: 'Mula sekarang',
    classicLabel: 'Asal',
    directoryLabel: 'Direktori',
  },
};
