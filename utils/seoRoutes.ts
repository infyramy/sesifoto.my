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
    path: '/news/sesifoto-continuity-3-months',
    heading: 'Melangkah Ke Hadapan: SesiFoto Terus Beroperasi dengan Pelan 3 Bulan Baharu',
    title: 'Pelan 3 Bulan Baharu Sesifoto | Berita Sesifoto',
    description:
      'SesiFoto kekal beroperasi kapasiti penuh melepasi bulan April dengan pelan langganan 3 bulan fleksibel untuk studio fotografi Malaysia.',
    canonicalPath: '/news/sesifoto-continuity-3-months',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'article',
    jsonLd: [
      {
        '@type': 'Article',
        headline: 'Melangkah Ke Hadapan: SesiFoto Terus Beroperasi dengan Pelan 3 Bulan Baharu',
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
            name: 'Pelan 3 Bulan Baharu Sesifoto',
            item: `${SITE_URL}/news/sesifoto-continuity-3-months`,
          },
        ],
      },
    ],
  },
  {
    path: '/news/studio-directory',
    heading: 'Ciri Baharu: Direktori Studio Awam Sesifoto Kini Aktif',
    title: 'Panduan Penyenaraian Direktori Studio | Berita Sesifoto',
    description:
      'Ketahui cara Direktori Studio Awam Sesifoto membantu studio fotografi Malaysia ditemui pelanggan baharu dan menerima tempahan terus.',
    canonicalPath: '/news/studio-directory',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'article',
    jsonLd: [
      {
        '@type': 'Article',
        headline: 'Ciri Baharu: Direktori Studio Awam Sesifoto Kini Aktif',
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
    heading: 'Pengumuman Rasmi: Integrasi WhatsApp API Rasmi SesiFoto',
    title: 'Integrasi WhatsApp API Rasmi Sesifoto | Berita Sesifoto',
    description:
      'SesiFoto beralih kepada integrasi WhatsApp Rasmi Meta untuk kestabilan notifikasi tempahan studio bersama kuota percuma dan pakej mesej.',
    canonicalPath: '/news/whatsapp-update',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'article',
    jsonLd: [
      {
        '@type': 'Article',
        headline: 'Pengumuman Rasmi: Integrasi WhatsApp API Rasmi SesiFoto',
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
            name: 'Integrasi WhatsApp API Rasmi',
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
