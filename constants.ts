import { getWhatsAppSupportUrl } from './utils/whatsapp';

// Only config constants remain here. Content moved to translations.ts

export const NAV_LINKS = [
  { key: 'features', href: '/#features' },
  { key: 'pricing', href: '/#pricing' },
  { key: 'faq', href: '/#faq' },
  { key: 'directory', href: '/directory' },
  { key: 'news', href: '/news' },
  { key: 'support', href: getWhatsAppSupportUrl('bm', 'support') },
];