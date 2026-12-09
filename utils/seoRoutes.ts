export type SeoLanguage = 'en' | 'bm';

export const SITE_URL = 'https://sesifoto.my';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/img/sesifoto-og-2026-12.png?v=20261209`;
export const DEFAULT_OG_IMAGE_ALT = 'Dashboard sesifoto dengan tajuk “Urus studio. Lebih tersusun.”';

export interface PrerenderRouteMeta {
  path: string;
  heading: string;
  title: string;
  description: string;
  imageAlt?: string;
  canonicalPath: string;
  robots: string;
  ogType: 'website' | 'article';
  jsonLd?: Record<string, unknown>[];
}

export const HOME_SEO_COPY: Record<
  SeoLanguage,
  { title: string; description: string; imageAlt: string }
> = {
  bm: {
    title: 'Urus Studio Lebih Tersusun | sesifoto',
    description:
      'Urus tempahan studio, bayaran online, jadual dan pelanggan dalam satu sistem. Pelanggan pilih slot dan bayar sendiri melalui website booking sesifoto.',
    imageAlt: DEFAULT_OG_IMAGE_ALT,
  },
  en: {
    title: 'Run a More Organised Studio | sesifoto',
    description:
      'Manage studio bookings, online payments, schedules and clients in one system. Clients choose a slot and pay through your sesifoto booking website.',
    imageAlt: 'sesifoto dashboard with the headline “Run a more organised studio.”',
  },
};

export const DIRECTORY_SEO_COPY: Record<
  SeoLanguage,
  { title: string; description: string; collectionName: string; breadcrumbLabel: string }
> = {
  bm: {
    title: 'Direktori Studio Fotografi Malaysia | Sesifoto',
    description:
      'Terokai senarai studio fotografi berdaftar di seluruh Malaysia, semak lokasi mengikut negeri, dan tempah slot penggambaran secara terus.',
    collectionName: 'Direktori Studio Fotografi Malaysia',
    breadcrumbLabel: 'Direktori Studio',
  },
  en: {
    title: 'Malaysian Photography Studio Directory | Sesifoto',
    description:
      'Browse registered photography studios across Malaysia by state, view studio locations and contact details, and book your session online directly.',
    collectionName: 'Malaysian Photography Studio Directory',
    breadcrumbLabel: 'Studio Directory',
  },
};

export const NEWS_SEO_COPY: Record<
  SeoLanguage,
  { title: string; description: string; blogName: string; breadcrumbLabel: string }
> = {
  bm: {
    title: 'Berita & Kemas Kini Studio | Sesifoto',
    description:
      'Ikuti pengumuman produk, panduan operasi musim puncak, dan kemas kini platform tempahan studio fotografi Sesifoto.',
    blogName: 'Berita & Kemas Kini Sesifoto',
    breadcrumbLabel: 'Berita',
  },
  en: {
    title: 'News & Product Updates | Sesifoto',
    description:
      'Read product announcements, seasonal studio operations guides, and updates from the Sesifoto photography studio platform.',
    blogName: 'Sesifoto News & Updates',
    breadcrumbLabel: 'News',
  },
};

export const BASE_ORGANIZATION_JSONLD = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Sesifoto',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/icon-512x512.png?v=2`,
    width: 512,
    height: 512,
  },
  description: HOME_SEO_COPY.bm.description,
  areaServed: {
    '@type': 'Country',
    name: 'Malaysia',
  },
};

export const BASE_WEBSITE_JSONLD = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'Sesifoto',
  alternateName: 'SesiFoto',
  description: HOME_SEO_COPY.bm.description,
  publisher: {
    '@id': `${SITE_URL}/#organization`,
  },
  inLanguage: ['ms-MY', 'en-MY'],
};

export const PRERENDER_SEO_ROUTES: PrerenderRouteMeta[] = [
  {
    path: '/',
    heading: 'Urus Studio Lebih Tersusun | sesifoto',
    title: HOME_SEO_COPY.bm.title,
    description: HOME_SEO_COPY.bm.description,
    imageAlt: HOME_SEO_COPY.bm.imageAlt,
    canonicalPath: '/',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'website',
    jsonLd: [
      {
        '@type': 'SoftwareApplication',
        name: 'Sesifoto',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: `${SITE_URL}/`,
        description: HOME_SEO_COPY.bm.description,
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'MYR',
          lowPrice: '99',
          highPrice: '149',
          offerCount: '3',
        },
      },
    ],
  },
  {
    path: '/directory',
    heading: 'Direktori Studio Fotografi Malaysia',
    title: DIRECTORY_SEO_COPY.bm.title,
    description: DIRECTORY_SEO_COPY.bm.description,
    canonicalPath: '/directory',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'website',
    jsonLd: [
      {
        '@type': 'CollectionPage',
        name: DIRECTORY_SEO_COPY.bm.collectionName,
        url: `${SITE_URL}/directory`,
        description: DIRECTORY_SEO_COPY.bm.description,
        inLanguage: 'ms-MY',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: DIRECTORY_SEO_COPY.bm.breadcrumbLabel,
            item: `${SITE_URL}/directory`,
          },
        ],
      },
    ],
  },
  {
    path: '/news',
    heading: 'Berita & Kemas Kini Sesifoto',
    title: NEWS_SEO_COPY.bm.title,
    description: NEWS_SEO_COPY.bm.description,
    canonicalPath: '/news',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'website',
    jsonLd: [
      {
        '@type': 'Blog',
        name: NEWS_SEO_COPY.bm.blogName,
        url: `${SITE_URL}/news`,
        description: NEWS_SEO_COPY.bm.description,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: NEWS_SEO_COPY.bm.breadcrumbLabel,
            item: `${SITE_URL}/news`,
          },
        ],
      },
    ],
  },
  {
    path: '/news/system-uptime-high-traffic',
    heading: 'Pemantauan Uptime 24/7 dan Kunci Slot Waktu Puncak',
    title: 'Uptime 24/7 & Kunci Slot Waktu Puncak | Berita sesifoto',
    description:
      'Dipantau berterusan dengan Uptime Kuma dan dilengkapi kunci slot masa nyata supaya ramai pelanggan boleh booking serentak tanpa pertindihan.',
    canonicalPath: '/news/system-uptime-high-traffic',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'article',
    jsonLd: [
      {
        '@type': 'Article',
        headline: 'Pemantauan Uptime 24/7 dan Kunci Slot Waktu Puncak',
        datePublished: '2026-12-09',
        author: { '@type': 'Organization', name: 'Sesifoto' },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: `${SITE_URL}/news/system-uptime-high-traffic`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Berita', item: `${SITE_URL}/news` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Uptime 24/7 & Kunci Slot Waktu Puncak',
            item: `${SITE_URL}/news/system-uptime-high-traffic`,
          },
        ],
      },
    ],
  },
  {
    path: '/news/direct-payouts-chip-guide',
    heading: 'Cara Bayaran FPX & Kad CHIP Masuk Terus ke Akaun Bank Studio (0% Komisen)',
    title: 'Bayaran FPX & Kad CHIP 0% Komisen | Berita sesifoto',
    description:
      'Ketahui bagaimana bayaran FPX dan kad pelanggan disahkan melalui CHIP dan disalurkan terus ke akaun bank studio anda tanpa komisen daripada sesifoto.',
    canonicalPath: '/news/direct-payouts-chip-guide',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'article',
    jsonLd: [
      {
        '@type': 'Article',
        headline: 'Cara Bayaran FPX & Kad CHIP Masuk Terus ke Akaun Bank Studio (0% Komisen)',
        datePublished: '2026-12-04',
        author: { '@type': 'Organization', name: 'Sesifoto' },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: `${SITE_URL}/news/direct-payouts-chip-guide`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Berita', item: `${SITE_URL}/news` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Bayaran FPX & Kad CHIP 0% Komisen',
            item: `${SITE_URL}/news/direct-payouts-chip-guide`,
          },
        ],
      },
    ],
  },
  {
    path: '/news/photographer-scheduling-payouts',
    heading: 'Jadual Photographer, Sync Google Calendar & Kiraan Upah Automatik',
    title: 'Jadual Photographer & Kiraan Upah Automatik | Berita sesifoto',
    description:
      'Agih tugasan shoot atau buka slot untuk dituntut, kira upah tetap atau peratus secara automatik bagi setiap sesi, dan sync terus ke Google Calendar studio.',
    canonicalPath: '/news/photographer-scheduling-payouts',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'article',
    jsonLd: [
      {
        '@type': 'Article',
        headline: 'Jadual Photographer, Sync Google Calendar & Kiraan Upah Automatik',
        datePublished: '2026-11-24',
        author: { '@type': 'Organization', name: 'Sesifoto' },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: `${SITE_URL}/news/photographer-scheduling-payouts`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Berita', item: `${SITE_URL}/news` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Jadual Photographer & Kiraan Upah Automatik',
            item: `${SITE_URL}/news/photographer-scheduling-payouts`,
          },
        ],
      },
    ],
  },
  {
    path: '/news/automated-notifications-workflow',
    heading: 'Resit E-mel, Pas QR, WhatsApp Reminder & Alert Telegram Secara Automatik',
    title: 'Resit E-mel, QR, WhatsApp & Telegram | Berita sesifoto',
    description:
      'Bagaimana setiap tempahan menghantar resit e-mel bersama pas QR, WhatsApp reminder 24 jam sebelum sesi, serta alert Telegram kepada pemilik studio.',
    canonicalPath: '/news/automated-notifications-workflow',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'article',
    jsonLd: [
      {
        '@type': 'Article',
        headline: 'Resit E-mel, Pas QR, WhatsApp Reminder & Alert Telegram Secara Automatik',
        datePublished: '2026-11-10',
        author: { '@type': 'Organization', name: 'Sesifoto' },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: `${SITE_URL}/news/automated-notifications-workflow`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Berita', item: `${SITE_URL}/news` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Aliran Notifikasi Automatik',
            item: `${SITE_URL}/news/automated-notifications-workflow`,
          },
        ],
      },
    ],
  },
  {
    path: '/news/peak-season-studio-playbook',
    heading: 'Panduan Musim Puncak: Elak Double Booking dan Kaunter Sesak',
    title: 'Panduan Urus Tempahan Musim Puncak | Berita sesifoto',
    description:
      'Senarai semak praktikal untuk studio fotografi menguruskan musim puncak: Shared Timing bilik berkongsi, rehat berbuka puasa, harga hujung minggu, dan QR check-in di kaunter.',
    canonicalPath: '/news/peak-season-studio-playbook',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'article',
    jsonLd: [
      {
        '@type': 'Article',
        headline: 'Panduan Musim Puncak: Elak Double Booking dan Kaunter Sesak',
        datePublished: '2026-10-28',
        author: { '@type': 'Organization', name: 'Sesifoto' },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: `${SITE_URL}/news/peak-season-studio-playbook`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Berita', item: `${SITE_URL}/news` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Panduan Musim Puncak',
            item: `${SITE_URL}/news/peak-season-studio-playbook`,
          },
        ],
      },
    ],
  },
  {
    path: '/news/sesifoto-continuity-3-months',
    heading: 'sesifoto Kekal Beroperasi dengan Pilihan Pelan 1, 3 & 12 Bulan',
    title: 'Pelan Studio 1, 3 & 12 Bulan | Berita sesifoto',
    description:
      'Sistem tempahan sesifoto terus berjalan melepasi musim Raya dengan satu Pelan Studio lengkap, 0% komisen, serta tempoh langganan 1, 3, atau 12 bulan.',
    canonicalPath: '/news/sesifoto-continuity-3-months',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'article',
    jsonLd: [
      {
        '@type': 'Article',
        headline: 'sesifoto Kekal Beroperasi dengan Pilihan Pelan 1, 3 & 12 Bulan',
        datePublished: '2026-05-01',
        author: { '@type': 'Organization', name: 'Sesifoto' },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: `${SITE_URL}/news/sesifoto-continuity-3-months`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Berita', item: `${SITE_URL}/news` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Pelan Studio 1, 3 & 12 Bulan',
            item: `${SITE_URL}/news/sesifoto-continuity-3-months`,
          },
        ],
      },
    ],
  },
  {
    path: '/news/founder-story-journey',
    heading: 'Catatan Pengasas: Bagaimana Kami Membina sesifoto dari Kosong',
    title: 'Catatan Pengasas: Membina sesifoto dari Kosong | Berita sesifoto',
    description:
      'Dari cabaran tahun pertama dan gangguan 24 jam hingga keputusan membina semula sesifoto dari awal untuk studio fotografi di Malaysia.',
    canonicalPath: '/news/founder-story-journey',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'article',
    jsonLd: [
      {
        '@type': 'Article',
        headline: 'Catatan Pengasas: Bagaimana Kami Membina sesifoto dari Kosong',
        datePublished: '2026-02-16',
        author: { '@type': 'Organization', name: 'Sesifoto' },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: `${SITE_URL}/news/founder-story-journey`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Berita', item: `${SITE_URL}/news` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Catatan Pengasas sesifoto',
            item: `${SITE_URL}/news/founder-story-journey`,
          },
        ],
      },
    ],
  },
  {
    path: '/news/studio-directory',
    heading: 'Ciri baharu: Direktori Studio awam kini aktif',
    title: 'Panduan Direktori Studio Awam | Berita sesifoto',
    description:
      'Pelanggan kini boleh cari studio fotografi mengikut negeri di seluruh Malaysia dan terus masuk ke website booking tanpa perlu log masuk.',
    canonicalPath: '/news/studio-directory',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'article',
    jsonLd: [
      {
        '@type': 'Article',
        headline: 'Ciri baharu: Direktori Studio awam kini aktif',
        datePublished: '2026-02-12',
        author: { '@type': 'Organization', name: 'Sesifoto' },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: `${SITE_URL}/news/studio-directory`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Berita', item: `${SITE_URL}/news` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Direktori Studio Awam',
            item: `${SITE_URL}/news/studio-directory`,
          },
        ],
      },
    ],
  },
  {
    path: '/news/whatsapp-update',
    heading: 'Pengumuman: Peralihan ke WhatsApp API Rasmi Meta',
    title: 'Integrasi WhatsApp API Rasmi Meta | Berita sesifoto',
    description:
      'sesifoto kini menggunakan WhatsApp API Rasmi Meta supaya reminder dan notifikasi tempahan dihantar dengan stabil, lengkap dengan 400 mesej percuma untuk setiap studio.',
    canonicalPath: '/news/whatsapp-update',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'article',
    jsonLd: [
      {
        '@type': 'Article',
        headline: 'Pengumuman: Peralihan ke WhatsApp API Rasmi Meta',
        datePublished: '2026-02-10',
        author: { '@type': 'Organization', name: 'Sesifoto' },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: `${SITE_URL}/news/whatsapp-update`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Berita', item: `${SITE_URL}/news` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Integrasi WhatsApp API Rasmi Meta',
            item: `${SITE_URL}/news/whatsapp-update`,
          },
        ],
      },
    ],
  },
  {
    path: '/classic',
    heading: 'Sesifoto (Classic View)',
    title: HOME_SEO_COPY.bm.title,
    description: HOME_SEO_COPY.bm.description,
    canonicalPath: '/classic',
    robots: 'noindex, follow',
    ogType: 'website',
  },
  {
    path: '/salespage',
    heading: 'Sesifoto — Promosi Khas Studio Fotografi',
    title: 'Sesifoto — Promosi Khas Studio Fotografi',
    description: 'Tawaran khas pengurusan tempahan studio fotografi Sesifoto.',
    canonicalPath: '/salespage',
    robots: 'noindex, nofollow',
    ogType: 'website',
  },
];
