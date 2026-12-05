import type { Language } from '../../translations';

export interface FlowStep {
  id: 'booking' | 'qr' | 'hours' | 'notifications' | 'dashboard';
  tabLabel: string;
  title: string;
  description: string;
  bullets: string[];
  videoSrc: string;
}

export interface RedesignCopy {
  nav: {
    links: { id: string; label: string }[];
    signIn: string;
    cta: string;
    classicLabel: string;
    directoryLabel: string;
  };
  hero: {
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
  };
  flow: {
    heading: string;
    subtitle: string;
    videoModeLabel: string;
    interactiveModeLabel: string;
    pauseLabel: string;
    playLabel: string;
    bookingSim: {
      themeLabel: string;
      slotLabel: string;
      addOnLabel: string;
      addOnPrice: number;
      themes: { name: string; price: number }[];
      slots: string[];
      totalLabel: string;
      depositLabel: string;
      demoAction: string;
    };
    crewSim: {
      sessionLabel: string;
      splitLabel: string;
      rates: number[];
      splits: { id: 'p40' | 'p50' | 'flat60'; label: string }[];
      photographerPayLabel: string;
      studioNetLabel: string;
      note: string;
    };
    steps: FlowStep[];
  };
  features: {
    heading: string;
    subtitle: string;
    demoLinkLabel: string;
    items: { title: string; detail: string }[];
    comparison: {
      heading: string;
      beforeTitle: string;
      afterTitle: string;
      rows: { topic: string; before: string; after: string }[];
    };
    chipTitle: string;
    chipDesc: string;
    chipCta: string;
    chipSteps: string[];
  };
  studios: {
    heading: string;
    subtitle: string;
    cards: {
      studio: string;
      owner: string;
      quote: string;
      image: string;
      sourceUrl?: string;
    }[];
  };
  gallery: {
    heading: string;
    subtitle: string;
    inspectHint: string;
    directoryCta: string;
    closeLabel: string;
    filters: { id: 'all' | 'bts' | 'sets'; label: string }[];
    items: {
      id: string;
      studio: string;
      location: string;
      caption: string;
      tag: string;
      category: 'bts' | 'sets';
      image: string;
      imagePosition?: string;
    }[];
  };
  tagline: {
    lines: string[];
  };
  pricing: {
    heading: string;
    subtitle: string;
    planName: string;
    intervals: {
      months: 1 | 3 | 12;
      label: string;
      total: number;
      compareTotal: number;
      perMonth: number;
      saving: number;
    }[];
    saveLabel: string;
    perMonthSuffix: string;
    cta: string;
    zeroCommissionNote: string;
    included: string[];
    roi: {
      heading: string;
      subtitle: string;
      volumeOptions: number[];
      avgSession: number;
      bookingsLabel: string;
      grossLabel: string;
      savedLabel: string;
      commissionLabel: string;
    };
    customTitle: string;
    customDesc: string;
    customItems: string[];
    customCta: string;
  };
  faq: {
    heading: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  footer: {
    ctaHeading: string;
    ctaSub: string;
    ctaBtn: string;
    linkPrompt: string;
    linkPlaceholder: string;
    linkHelper: string;
    demoBtn: string;
    productCol: string;
    companyCol: string;
    supportCol: string;
    backToTop: string;
    tagline: string;
    classicLink: string;
    directoryLink: string;
    newsLink: string;
    supportLink: string;
    privacyLink: string;
    termsLink: string;
    rights: string;
  };
}

export const redesignCopy: Record<Language, RedesignCopy> = {
  en: {
    nav: {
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
    hero: {
      badge: 'RAYA 2026',
      headline: 'Less admin,\nmore bookings.',
      subtitle:
        'Sesifoto runs 24/7 studio bookings, direct FPX payouts via CHIP, and QR reception so your team focuses on shoots.',
      primaryCta: 'Start with Sesifoto',
      secondaryCta: 'View live demo',
      snapshotAlt: 'Sesifoto dashboard showing studio sales, bookings, slot utilization, and quick actions',
      metricsLine: '20k+ bookings and RM 3.16M+ studio volume processed',
      compactMetricsLine: '20k+ bookings · RM 3.16M+ volume',
      studiosLabel: 'Trusted by photography studios nationwide',
      directoryCta: 'Browse studio directory',
    },
    flow: {
      heading: 'From studio link to reception.',
      subtitle: 'Select each step to preview how bookings move automatically.',
      videoModeLabel: 'Walkthrough',
      interactiveModeLabel: 'Try live',
      pauseLabel: 'Pause',
      playLabel: 'Play',
      bookingSim: {
        themeLabel: 'Select shoot theme',
        slotLabel: 'Available slots',
        addOnLabel: 'Extra pax add on',
        addOnPrice: 25,
        themes: [
          { name: 'Minimalist Raya', price: 180 },
          { name: 'Classic Kampung', price: 220 },
          { name: 'Family Studio', price: 280 },
        ],
        slots: ['10:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'],
        totalLabel: 'Session total',
        depositLabel: '50% deposit today',
        demoAction: 'Open full booking flow',
      },
      crewSim: {
        sessionLabel: 'Completed session price',
        splitLabel: 'Crew pay rule',
        rates: [180, 250, 350],
        splits: [
          { id: 'p40', label: '40% rate' },
          { id: 'p50', label: '50% rate' },
          { id: 'flat60', label: 'Fixed RM60' },
        ],
        photographerPayLabel: 'Photographer payout',
        studioNetLabel: 'Studio net retained',
        note: 'Calculated automatically for every checked in session.',
      },
      steps: [
        {
          id: 'booking',
          tabLabel: 'Booking page',
          title: '24/7 online booking page for your studio.',
          description:
            'Clients browse themes, pick available dates and timeslots, add extra pax or add ons, and pay deposit or full balance directly on mobile.',
          bullets: [
            'Custom studio subdomain included',
            'Deposit first or full payment options',
            'Live blackout and break date updates',
          ],
          videoSrc: '/remotion/AntimatedBookingPage.mp4',
        },
        {
          id: 'qr',
          tabLabel: 'Slot lock & QR',
          title: 'Instant slot lock and arrival QR pass.',
          description:
            'Paid checkouts reserve the exact studio slot straight away so double booking cannot happen, issuing a scannable reception pass.',
          bullets: [
            'Eliminates slot clashes automatically',
            'Unique QR token per confirmed session',
            'Quick arrival verification at studio counter',
          ],
          videoSrc: '/remotion/AnimatedBookingCard.mp4',
        },
        {
          id: 'hours',
          tabLabel: 'Operating hours',
          title: 'Flexible studio schedules and break windows.',
          description:
            'Configure specific opening hours per day, recurring break gaps such as Buka Puasa, blackout dates, and special rates effortlessly.',
          bullets: [
            'Daily branch schedule & buffer rules',
            'Automated break locks across shared rooms',
            'Blackout days & weekend peak pricing',
          ],
          videoSrc: '/remotion/AnimatedOperatingHours.mp4',
        },
        {
          id: 'notifications',
          tabLabel: 'Notifications',
          title: 'Automated email receipts and WhatsApp reminders.',
          description:
            'Every successful booking sends an official receipt with the QR pass by email and reminds clients on WhatsApp 24 hours before shoot time.',
          bullets: [
            'Instant email receipt with QR attachment',
            'Automated 24 hour WhatsApp shoot reminder',
            'Instant owner booking alerts via Telegram',
          ],
          videoSrc: '/remotion/AnimatedNotificationViews.mp4',
        },
        {
          id: 'dashboard',
          tabLabel: 'Analytics & crew',
          title: 'Live sales insights and photographer payouts.',
          description:
            'Monitor daily booking volume, slot utilization, popular packages, and calculated photographer commissions without spreadsheets.',
          bullets: [
            'Assign photographers or allow open claims',
            'Automatic per session payout calculation',
            'One click CSV and Excel exports',
          ],
          videoSrc: '/remotion/AnimatedDashboard.mp4',
        },
      ],
    },
    features: {
      heading: 'Built for everyday operations and seasonal peaks.',
      subtitle: 'Practical scheduling tools paired with direct bank payouts.',
      demoLinkLabel: 'Open demo studio',
      items: [
        {
          title: 'Shared Timing & Buka Puasa breaks',
          detail: 'Pause recurring break hours or setup buffers across all studio rooms simultaneously.',
        },
        {
          title: 'Special Pricing rules',
          detail: 'Configure early bird discounts or weekend peak surcharges on specific dates.',
        },
        {
          title: 'Google Calendar two way sync',
          detail: 'Push every confirmed booking directly into your studio calendar in real time.',
        },
        {
          title: 'Quick counter check in',
          detail: 'Verify arrivals with QR scans, manage walk ins, or search records in seconds.',
        },
        {
          title: 'Promo vouchers & referrals',
          detail: 'Issue capped campaign discount codes and attribute referral partner links.',
        },
        {
          title: 'Crew payroll & CSV export',
          detail: 'Track completed shoots per photographer and download clean accounting reports.',
        },
      ],
      comparison: {
        heading: 'Operational shift from manual chat',
        beforeTitle: 'Manual WhatsApp & sheets',
        afterTitle: 'Automated on Sesifoto',
        rows: [
          {
            topic: 'Slot check',
            before: 'Reply client one by one while checking messages',
            after: 'Clients see live slots and book themselves 24/7',
          },
          {
            topic: 'Payments',
            before: 'Verify transfer screenshots in bank app',
            after: 'FPX and card payments confirm and settle via CHIP',
          },
          {
            topic: 'Arrivals',
            before: 'Search phone numbers at front desk',
            after: 'Scan unique client QR pass in one second',
          },
          {
            topic: 'Crew pay',
            before: 'Count completed shoots manually every month',
            after: 'Photographer payout totaled per confirmed shoot',
          },
        ],
      },
      chipTitle: 'Direct payout via CHIP',
      chipDesc:
        'Customer FPX and card payments settle directly into your verified studio bank account. Sesifoto never holds customer funds.',
      chipCta: 'Register CHIP account',
      chipSteps: ['Customer pays FPX or card', 'Authorized by CHIP', 'Settled to studio bank'],
    },
    studios: {
      heading: 'Used by real Malaysian studios.',
      subtitle: 'From neighborhood portrait houses to high volume Raya shoots.',
      cards: [
        {
          studio: 'Stitch & Shutter Studio',
          owner: 'Faiz Firdaus · Semenyih',
          quote:
            'Borang tempahan lengkap semua butiran ada. Boleh ubah tarikh, agih jurugambar terus dikira, dan bangun pagi sudah ada tempahan masuk.',
          image: '/previews/stitch.webp',
        },
        {
          studio: 'Sedetik Studio',
          owner: 'Shahrul Hazmi · Johor Bahru',
          quote:
            'Dua musim berjaya bersama Sesifoto menguruskan ribuan tempahan. Sokongan teknikal pantas memberi maklum balas bila ada isu.',
          image: '/previews/sedetik.webp',
          sourceUrl: 'https://www.threads.com/@shrlsbrdn/post/DWRjue_j5ZG',
        },
        {
          studio: 'Enta Tajir Studio',
          owner: 'Wan Alif Asyraf · Ampang Jaya',
          quote:
            'Sejak menggunakan Sesifoto, hilang sakit kepala urus booking. Dari booking, admin, photographer hingga customer semua berfungsi lancar dan tiada double booking.',
          image: '/previews/entatajir.webp',
          sourceUrl: 'https://www.threads.com/@wanalifasyraf/post/DWRkTJfAWSP',
        },
        {
          studio: 'Visual Diaries',
          owner: 'Visual Diaries Photography',
          quote:
            'Sesifoto bantu susun tempahan dengan lebih jelas. Pelanggan nampak slot, pasukan mudah semak jadual dan urusan jadi lebih kemas.',
          image: '/previews/vd.webp',
        },
      ],
    },
    gallery: {
      heading: 'Memories captured across studios.',
      subtitle: 'Inside shoot days, behind-the-scenes counters, and custom storefronts built by Malaysian studios.',
      inspectHint: 'Hover to spotlight · Click any frame to expand',
      directoryCta: 'Explore studio directory',
      closeLabel: 'Close gallery preview',
      filters: [
        { id: 'all', label: 'All moments' },
        { id: 'bts', label: 'Behind the scenes' },
        { id: 'sets', label: 'Studio sets' },
      ],
      items: [
        {
          id: 'sedetik',
          studio: 'Sedetik Studio',
          location: 'Johor Bahru, Johor',
          caption: 'Reception laptop running live Sesifoto bookings right beside the shoot floor.',
          tag: 'Live shoot floor',
          category: 'bts',
          image: '/previews/sedetik.webp',
          imagePosition: 'object-[50%_46%]',
        },
        {
          id: 'ofwg',
          studio: 'OFWG × Rimbunan',
          location: 'Johor Bahru, Johor',
          caption: 'Warm family group portraits framed on shoot day.',
          tag: 'Family portrait',
          category: 'sets',
          image: '/previews/ofwgxrimbunan.webp',
          imagePosition: 'object-left-top',
        },
        {
          id: 'stitch',
          studio: 'Stitch & Shutter Studio',
          location: 'Semenyih, Selangor',
          caption: 'Monthly studio calendar tracking peak-season bookings across the desk.',
          tag: 'Peak season desk',
          category: 'bts',
          image: '/previews/stitch.webp',
          imagePosition: 'object-[50%_50%]',
        },
        {
          id: 'filltheframe',
          studio: 'Fill The Frame Studio',
          location: 'Cyberjaya, Selangor',
          caption: 'Clean, airy minimalist studio set built for family sessions.',
          tag: 'Minimalist set',
          category: 'sets',
          image: '/previews/filltheframestudio.webp',
          imagePosition: 'object-left-top',
        },
        {
          id: 'vd',
          studio: 'Visual Diaries',
          location: 'Selangor',
          caption: 'Family portrait session paired with real-time slot monitoring at reception.',
          tag: 'Live day schedule',
          category: 'bts',
          image: '/previews/vd.webp',
          imagePosition: 'object-[50%_48%]',
        },
        {
          id: 'recce',
          studio: 'Recce Studio',
          location: 'Shah Alam, Selangor',
          caption: 'Classic heritage room backdrop featured on their Sesifoto booking site.',
          tag: 'Heritage set',
          category: 'sets',
          image: '/previews/reccestudio.webp',
          imagePosition: 'object-top',
        },
        {
          id: 'memora',
          studio: 'Memora Studio',
          location: 'Putrajaya',
          caption: 'Editorial monochrome portrait aesthetic with streamlined self-booking.',
          tag: 'Monochrome editorial',
          category: 'sets',
          image: '/previews/memorastudio.webp',
          imagePosition: 'object-left-top',
        },
        {
          id: 'ohsnap',
          studio: 'Studio by Oh Snap',
          location: 'Sepang, Selangor',
          caption: 'Cozy kampung living-room backdrop styled for full family gatherings.',
          tag: 'Classic kampung set',
          category: 'sets',
          image: '/previews/studiobyohsnappictures.webp',
          imagePosition: 'object-top',
        },
      ],
    },
    tagline: {
      lines: [
        'Slots stay locked automatically.',
        'Payments go straight to your bank.',
        'Your team focuses on the shoot.',
      ],
    },
    pricing: {
      heading: 'Simple, complete pricing.',
      subtitle: 'Every feature included. Choose the billing cycle that fits your season.',
      planName: 'Studio Plan',
      intervals: [
        { months: 1, label: '1 month', total: 149, compareTotal: 149, perMonth: 149, saving: 0 },
        { months: 3, label: '3 months', total: 399, compareTotal: 447, perMonth: 133, saving: 48 },
        { months: 12, label: '12 months', total: 1188, compareTotal: 1788, perMonth: 99, saving: 600 },
      ],
      saveLabel: 'Save',
      perMonthSuffix: '/ month equivalent',
      cta: 'Get started',
      zeroCommissionNote: '0% commission per booking · Renew or pause anytime',
      included: [
        'Unlimited booking sessions',
        'FPX & card payments via CHIP',
        'Email receipts & QR passes',
        'Google Calendar live sync',
        '24h WhatsApp reminders',
        'Photographer scheduling & pay',
        'Discount codes & referrals',
        'Sales reports & CSV export',
      ],
      roi: {
        heading: 'Zero commission on seasonal volume',
        subtitle: 'Estimated savings at RM180 average shoot versus a 5% marketplace cut.',
        volumeOptions: [50, 150, 400],
        avgSession: 180,
        bookingsLabel: 'Seasonal bookings',
        grossLabel: 'Estimated gross',
        savedLabel: 'Commission avoided (5%)',
        commissionLabel: 'Sesifoto booking fee',
      },
      customTitle: 'Custom & Multi Branch',
      customDesc: 'Tailored setups for multi branch studios needing custom white label domains.',
      customItems: [
        'Custom white label booking domains',
        'Multi room rules and custom flows',
        'External API integration support',
        'Dedicated WhatsApp onboarding',
      ],
      customCta: 'Talk to sales',
    },
    faq: {
      heading: 'Frequently asked questions.',
      subtitle: 'Clear answers about setup, CHIP settlement, and studio support.',
      items: [
        {
          q: 'How do I start using Sesifoto?',
          a: 'Create your account, add your studio info and packages, then connect a verified CHIP account. Once ready, share your booking link and customers can book right away.',
        },
        {
          q: 'Can customers book and pay without waiting on WhatsApp?',
          a: 'Yes. Customers choose an open slot, fill in their details, and complete payment online. Once paid, Sesifoto locks the slot automatically.',
        },
        {
          q: 'How does Sesifoto prevent double bookings?',
          a: 'Confirmed and active checkouts lock the calendar slot immediately so no two customers can select the same time.',
        },
        {
          q: 'Where do customer payments settle?',
          a: 'Payments process through CHIP and settle directly into your verified studio bank account. Sesifoto never holds customer funds.',
        },
        {
          q: 'Can admins reschedule a customer booking later?',
          a: 'Yes. Studio admins can move dates and timeslots inside the dashboard based on your studio policy.',
        },
        {
          q: 'What happens when a subscription ends?',
          a: 'Existing records stay accessible while your public booking page pauses new orders until your studio renews.',
        },
        {
          q: 'Who helps if we need setup support?',
          a: 'Our Malaysian support team helps directly on WhatsApp for onboarding checks, CHIP setup, and daily operations.',
        },
      ],
    },
    footer: {
      ctaHeading: 'Ready for your\nnext shoot season.',
      ctaSub: 'Open your studio booking page and collect confirmed payments in minutes.',
      ctaBtn: 'Claim link',
      linkPrompt: 'Reserve your booking URL',
      linkPlaceholder: 'yourstudio',
      linkHelper: 'Custom subdomain included on every plan.',
      demoBtn: 'View live demo',
      productCol: 'Platform',
      companyCol: 'Explore',
      supportCol: 'Account',
      backToTop: 'Back to top',
      tagline: 'Booking software built for Malaysian photography studios.',
      classicLink: 'Original website',
      directoryLink: 'Directory',
      newsLink: 'News',
      supportLink: 'WhatsApp support',
      privacyLink: 'Privacy Policy',
      termsLink: 'Terms of Service',
      rights: 'Sesifoto Malaysia. All rights reserved.',
    },
  },
  bm: {
    nav: {
      links: [
        { id: 'v2-flow', label: 'Aliran' },
        { id: 'v2-features', label: 'Fungsi' },
        { id: 'v2-studios', label: 'Studio' },
        { id: 'v2-pricing', label: 'Harga' },
        { id: 'v2-faq', label: 'Soalan' },
      ],
      signIn: 'Log masuk',
      cta: 'Daftar',
      classicLabel: 'Asal',
      directoryLabel: 'Direktori',
    },
    hero: {
      badge: 'RAYA 2026',
      headline: 'Kurang kerja admin,\nlebih tempahan.',
      subtitle:
        'Sesifoto mengurus tempahan studio 24/7, bayaran FPX terus melalui CHIP, dan pas QR ketibaan supaya pasukan anda fokus pada penggambaran.',
      primaryCta: 'Mula bersama Sesifoto',
      secondaryCta: 'Lihat demo langsung',
      snapshotAlt: 'Paparan dashboard Sesifoto menunjukkan jualan studio, tempahan, penggunaan slot dan tindakan pantas',
      metricsLine: '20k+ tempahan dan RM 3.16J+ jualan studio diurus',
      compactMetricsLine: '20k+ tempahan · RM 3.16J+ jualan',
      studiosLabel: 'Dipercayai studio fotografi seluruh Malaysia',
      directoryCta: 'Lihat direktori studio',
    },
    flow: {
      heading: 'Daripada pautan ke kaunter studio.',
      subtitle: 'Pilih setiap langkah untuk melihat bagaimana tempahan bergerak automatik.',
      videoModeLabel: 'Paparan aliran',
      interactiveModeLabel: 'Cuba interaktif',
      pauseLabel: 'Jeda',
      playLabel: 'Main',
      bookingSim: {
        themeLabel: 'Pilih tema sesi',
        slotLabel: 'Slot masa kosong',
        addOnLabel: 'Tambah ahli',
        addOnPrice: 25,
        themes: [
          { name: 'Minimalist Raya', price: 180 },
          { name: 'Classic Kampung', price: 220 },
          { name: 'Family Studio', price: 280 },
        ],
        slots: ['10:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'],
        totalLabel: 'Jumlah sesi',
        depositLabel: 'Deposit 50% hari ini',
        demoAction: 'Buka aliran tempahan penuh',
      },
      crewSim: {
        sessionLabel: 'Nilai pakej selesai',
        splitLabel: 'Tetapan upah kru',
        rates: [180, 250, 350],
        splits: [
          { id: 'p40', label: 'Kadar 40%' },
          { id: 'p50', label: 'Kadar 50%' },
          { id: 'flat60', label: 'Tetap RM60' },
        ],
        photographerPayLabel: 'Upah jurugambar',
        studioNetLabel: 'Baki bersih studio',
        note: 'Dikira automatik bagi setiap sesi yang didaftar masuk.',
      },
      steps: [
        {
          id: 'booking',
          tabLabel: 'Laman tempahan',
          title: 'Laman tempahan layan diri aktif 24 jam.',
          description:
            'Pelanggan melihat tema studio, memilih tarikh serta slot masa tersedia, menambah ahli atau pilihan tambahan dan membayar terus di telefon.',
          bullets: [
            'Subdomain studio khas disertakan',
            'Sokongan bayaran deposit atau penuh',
            'Kemas kini automatik tarikh tutup dan rehat',
          ],
          videoSrc: '/remotion/AntimatedBookingPage.mp4',
        },
        {
          id: 'qr',
          tabLabel: 'Kunci slot & QR',
          title: 'Penguncian slot segera beserta pas QR ketibaan.',
          description:
            'Bayaran yang disahkan terus mengunci slot masa pada sistem supaya tiada pertindihan berlaku, sambil menjana pas pengesahan QR.',
          bullets: [
            'Mengelakkan pertindihan slot secara kekal',
            'Token QR unik bagi setiap sesi disahkan',
            'Semakan pantas semasa ketibaan di kaunter',
          ],
          videoSrc: '/remotion/AnimatedBookingCard.mp4',
        },
        {
          id: 'hours',
          tabLabel: 'Waktu operasi',
          title: 'Jadual operasi fleksibel dan waktu rehat studio.',
          description:
            'Tetapkan waktu operasi harian mengikut cawangan, rehat berjadual seperti Buka Puasa, tarikh tutup dan kadar harga khas dengan mudah.',
          bullets: [
            'Jadual harian cawangan & jarak masa kemas',
            'Sekatan rehat automatik merentas bilik studio',
            'Tarikh tutup & kadar puncak hujung minggu',
          ],
          videoSrc: '/remotion/AnimatedOperatingHours.mp4',
        },
        {
          id: 'notifications',
          tabLabel: 'Notifikasi',
          title: 'Resit emel automatik dan peringatan WhatsApp.',
          description:
            'Setiap tempahan menghantar resit rasmi bersama pas QR melalui emel serta peringatan WhatsApp 24 jam sebelum sesi bermula.',
          bullets: [
            'Resit emel segera beserta kod QR',
            'Peringatan WhatsApp automatik 24 jam awal',
            'Makluman tempahan segera di Telegram pemilik',
          ],
          videoSrc: '/remotion/AnimatedNotificationViews.mp4',
        },
        {
          id: 'dashboard',
          tabLabel: 'Analisa & kru',
          title: 'Prestasi jualan langsung dan upah jurugambar.',
          description:
            'Pantau jumlah jualan harian, kadar penggunaan slot, tema paling popular dan kiraan bayaran jurugambar tanpa hamparan manual.',
          bullets: [
            'Agih jurugambar atau benarkan tuntutan slot',
            'Kiraan komisen automatik setiap sesi',
            'Eksport CSV dan Excel dengan satu klik',
          ],
          videoSrc: '/remotion/AnimatedDashboard.mp4',
        },
      ],
    },
    features: {
      heading: 'Dibina untuk operasi harian dan musim puncak.',
      subtitle: 'Kawalan jadual yang praktikal digabungkan bersama penyelesaian bayaran terus.',
      demoLinkLabel: 'Buka studio demo',
      items: [
        {
          title: 'Shared Timing & rehat Buka Puasa',
          detail: 'Jeda waktu rehat harian atau masa kemas bilik merentas semua set studio serentak.',
        },
        {
          title: 'Peraturan Special Pricing',
          detail: 'Tetapkan diskaun awal atau kadar puncak hujung minggu pada tarikh pilihan.',
        },
        {
          title: 'Segerak dua hala Google Calendar',
          detail: 'Hantar setiap tempahan yang disahkan terus ke kalendar studio anda.',
        },
        {
          title: 'Daftar masuk kaunter pantas',
          detail: 'Imbas pas QR ketibaan, rekod walk in atau cari pelanggan dalam beberapa saat.',
        },
        {
          title: 'Kod baucar & jejak rujukan',
          detail: 'Cipta kod promosi bermusim terhad dan jejak tempahan daripada ejen.',
        },
        {
          title: 'Gaji kru & laporan CSV',
          detail: 'Kira sesi selesai setiap jurugambar dan muat turun rekod perakaunan yang kemas.',
        },
      ],
      comparison: {
        heading: 'Perubahan daripada pengurusan chat manual',
        beforeTitle: 'WhatsApp manual & jadual fail',
        afterTitle: 'Automatik di Sesifoto',
        rows: [
          {
            topic: 'Semak slot',
            before: 'Membalas mesej pelanggan satu persatu setiap masa',
            after: 'Pelanggan melihat slot kosong dan menempah 24 jam',
          },
          {
            topic: 'Bayaran',
            before: 'Semak resit pemindahan bank secara manual di telefon',
            after: 'Bayaran FPX dan kad terus disahkan melalui CHIP',
          },
          {
            topic: 'Ketibaan',
            before: 'Mencari nombor telefon di meja pendaftaran studio',
            after: 'Imbas pas QR unik pelanggan dalam satu saat',
          },
          {
            topic: 'Upah kru',
            before: 'Mengira jumlah sesi jurugambar secara manual hujung bulan',
            after: 'Upah jurugambar dikira tepat setiap sesi disahkan',
          },
        ],
      },
      chipTitle: 'Bayaran terus melalui CHIP',
      chipDesc:
        'Semua bayaran FPX dan kad pelanggan disalurkan terus ke akaun bank studio yang disahkan. Sesifoto tidak memegang dana pelanggan.',
      chipCta: 'Daftar akaun CHIP',
      chipSteps: ['Pelanggan bayar FPX atau kad', 'Disahkan oleh CHIP', 'Masuk ke bank studio'],
    },
    studios: {
      heading: 'Digunakan oleh studio sebenar di Malaysia.',
      subtitle: 'Daripada studio potret komuniti hingga operasi musim Raya berkapasiti tinggi.',
      cards: [
        {
          studio: 'Stitch & Shutter Studio',
          owner: 'Faiz Firdaus · Semenyih',
          quote:
            'Borang tempahan lengkap semua butiran ada. Boleh ubah tarikh, agih jurugambar terus dikira, dan bangun pagi sudah ada tempahan masuk.',
          image: '/previews/stitch.webp',
        },
        {
          studio: 'Sedetik Studio',
          owner: 'Shahrul Hazmi · Johor Bahru',
          quote:
            'Dua musim berjaya bersama Sesifoto menguruskan ribuan tempahan. Sokongan teknikal pantas memberi maklum balas bila ada isu.',
          image: '/previews/sedetik.webp',
          sourceUrl: 'https://www.threads.com/@shrlsbrdn/post/DWRjue_j5ZG',
        },
        {
          studio: 'Enta Tajir Studio',
          owner: 'Wan Alif Asyraf · Ampang Jaya',
          quote:
            'Sejak menggunakan Sesifoto, hilang sakit kepala urus booking. Dari booking, admin, photographer hingga customer semua berfungsi lancar dan tiada double booking.',
          image: '/previews/entatajir.webp',
          sourceUrl: 'https://www.threads.com/@wanalifasyraf/post/DWRkTJfAWSP',
        },
        {
          studio: 'Visual Diaries',
          owner: 'Visual Diaries Photography',
          quote:
            'Sesifoto bantu susun tempahan dengan lebih jelas. Pelanggan nampak slot, pasukan mudah semak jadual dan urusan jadi lebih kemas.',
          image: '/previews/vd.webp',
        },
      ],
    },
    gallery: {
      heading: 'Kenangan dirakam di seluruh studio.',
      subtitle: 'Suasana hari penggambaran, kaunter operasi sebenar, dan set studio milik pasukan fotografi tempatan.',
      inspectHint: 'Arahkan kursor untuk sorotan · Klik gambar untuk paparan penuh',
      directoryCta: 'Terokai direktori studio',
      closeLabel: 'Tutup paparan galeri',
      filters: [
        { id: 'all', label: 'Semua momen' },
        { id: 'bts', label: 'Di sebalik tabir' },
        { id: 'sets', label: 'Set studio' },
      ],
      items: [
        {
          id: 'sedetik',
          studio: 'Sedetik Studio',
          location: 'Johor Bahru, Johor',
          caption: 'Komputer kaunter memaparkan jadual tempahan Sesifoto di sisi ruang penggambaran.',
          tag: 'Hari penggambaran',
          category: 'bts',
          image: '/previews/sedetik.webp',
          imagePosition: 'object-[50%_46%]',
        },
        {
          id: 'ofwg',
          studio: 'OFWG × Rimbunan',
          location: 'Johor Bahru, Johor',
          caption: 'Potret keluarga penuh ceria dirakam dalam pencahayaan studio yang hangat.',
          tag: 'Potret keluarga',
          category: 'sets',
          image: '/previews/ofwgxrimbunan.webp',
          imagePosition: 'object-left-top',
        },
        {
          id: 'stitch',
          studio: 'Stitch & Shutter Studio',
          location: 'Semenyih, Selangor',
          caption: 'Paparan kalendar bulanan Sesifoto memantau tempahan musim puncak di kaunter.',
          tag: 'Operasi puncak',
          category: 'bts',
          image: '/previews/stitch.webp',
          imagePosition: 'object-[50%_50%]',
        },
        {
          id: 'filltheframe',
          studio: 'Fill The Frame Studio',
          location: 'Cyberjaya, Selangor',
          caption: 'Set studio minimalis cerah dan kemas untuk sesi potret keluarga.',
          tag: 'Set minimalis',
          category: 'sets',
          image: '/previews/filltheframestudio.webp',
          imagePosition: 'object-left-top',
        },
        {
          id: 'vd',
          studio: 'Visual Diaries',
          location: 'Selangor',
          caption: 'Sesi potret keluarga berlangsung lancar seiring semakan jadual slot harian.',
          tag: 'Jadual langsung',
          category: 'bts',
          image: '/previews/vd.webp',
          imagePosition: 'object-[50%_48%]',
        },
        {
          id: 'recce',
          studio: 'Recce Studio',
          location: 'Shah Alam, Selangor',
          caption: 'Latar klasik bilik warisan yang dipaparkan terus di laman tempahan mereka.',
          tag: 'Set warisan',
          category: 'sets',
          image: '/previews/reccestudio.webp',
          imagePosition: 'object-top',
        },
        {
          id: 'memora',
          studio: 'Memora Studio',
          location: 'Putrajaya',
          caption: 'Konsep potret editorial monokrom dengan laman tempahan layan diri yang kemas.',
          tag: 'Editorial monokrom',
          category: 'sets',
          image: '/previews/memorastudio.webp',
          imagePosition: 'object-left-top',
        },
        {
          id: 'ohsnap',
          studio: 'Studio by Oh Snap',
          location: 'Sepang, Selangor',
          caption: 'Latar ruang tamu klasik penuh nostalgia untuk himpunan seisi keluarga.',
          tag: 'Set klasik',
          category: 'sets',
          image: '/previews/studiobyohsnappictures.webp',
          imagePosition: 'object-top',
        },
      ],
    },
    tagline: {
      lines: [
        'Slot sentiasa dikunci automatik.',
        'Bayaran terus ke bank anda.',
        'Pasukan fokus menghasilkan gambar terbaik.',
      ],
    },
    pricing: {
      heading: 'Harga yang telus dan lengkap.',
      subtitle: 'Semua fungsi disertakan. Pilih tempoh langganan yang sesuai dengan musim anda.',
      planName: 'Pelan Studio',
      intervals: [
        { months: 1, label: '1 bulan', total: 149, compareTotal: 149, perMonth: 149, saving: 0 },
        { months: 3, label: '3 bulan', total: 399, compareTotal: 447, perMonth: 133, saving: 48 },
        { months: 12, label: '12 bulan', total: 1188, compareTotal: 1788, perMonth: 99, saving: 600 },
      ],
      saveLabel: 'Jimat',
      perMonthSuffix: '/ anggaran sebulan',
      cta: 'Daftar sekarang',
      zeroCommissionNote: '0% komisen setiap tempahan · Perbaharui bila perlu',
      included: [
        'Tempahan sesi tanpa had',
        'Bayaran FPX & kad melalui CHIP',
        'Resit emel & pas QR kaunter',
        'Segerak Google Calendar',
        'Peringatan WhatsApp 24 jam',
        'Jadual jurugambar & upah',
        'Baucar diskaun & rujukan',
        'Laporan jualan & eksport CSV',
      ],
      roi: {
        heading: 'Tiada komisen atas jualan musim puncak',
        subtitle: 'Anggaran penjimatan pada purata sesi RM180 berbanding caj platform 5%.',
        volumeOptions: [50, 150, 400],
        avgSession: 180,
        bookingsLabel: 'Tempahan semusim',
        grossLabel: 'Anggaran jualan kasar',
        savedLabel: 'Caj 5% dijimatkan',
        commissionLabel: 'Komisen Sesifoto',
      },
      customTitle: 'Pelan Khas & Cawangan',
      customDesc: 'Penyesuaian khusus untuk studio berbilang bilik atau domain jenama putih.',
      customItems: [
        'Domain tempahan jenama putih khas',
        'Peraturan khas berbilang bilik',
        'Sokongan integrasi API luar',
        'Bimbingan persediaan WhatsApp',
      ],
      customCta: 'Hubungi kami',
    },
    faq: {
      heading: 'Soalan lazim.',
      subtitle: 'Jawapan ringkas mengenai persediaan akaun, bayaran CHIP dan sokongan tempatan.',
      items: [
        {
          q: 'Bagaimana cara mula menggunakan Sesifoto?',
          a: 'Daftar akaun, lengkapkan maklumat studio serta pakej sesi, kemudian sambungkan akaun CHIP yang disahkan sebelum berkongsi pautan tempahan.',
        },
        {
          q: 'Bolehkah pelanggan tempah dan bayar tanpa menunggu balasan WhatsApp?',
          a: 'Boleh. Pelanggan memilih slot kosong, mengisi butiran dan membayar dalam talian sebelum sistem mengunci slot kalendar secara automatik.',
        },
        {
          q: 'Bagaimanakah Sesifoto mengelakkan pertindihan tempahan?',
          a: 'Bayaran disahkan dan proses daftar keluar aktif mengunci slot serta merta supaya pelanggan lain tidak boleh mengambil masa yang sama.',
        },
        {
          q: 'Ke mana duit bayaran pelanggan dimasukkan?',
          a: 'Semua bayaran diproses melalui CHIP dan dimasukkan terus ke akaun bank studio yang telah disahkan. Sesifoto tidak memegang wang pelanggan.',
        },
        {
          q: 'Bolehkah admin menjadualkan semula slot pelanggan kemudian?',
          a: 'Boleh. Admin studio boleh mengemaskini tarikh dan masa tempahan di dashboard mengikut polisi penjadualan semula studio anda.',
        },
        {
          q: 'Apa yang berlaku apabila langganan tamat?',
          a: 'Rekod sedia ada kekal selamat untuk semakan sementara laman tempahan baharu dijeda sehingga diperbaharui.',
        },
        {
          q: 'Siapa yang membantu jika pasukan perlukan bantuan persediaan?',
          a: 'Pasukan sokongan kami di Malaysia sedia membantu terus di WhatsApp bagi semakan persediaan, panduan CHIP dan operasi harian.',
        },
      ],
    },
    footer: {
      ctaHeading: 'Bersedia untuk musim\npenggambaran seterusnya.',
      ctaSub: 'Buka laman tempahan studio dan terima bayaran sah dalam beberapa minit.',
      ctaBtn: 'Tuntut pautan',
      linkPrompt: 'Tempah pautan laman studio',
      linkPlaceholder: 'studiokamu',
      linkHelper: 'Subdomain khas disertakan pada setiap pelan.',
      demoBtn: 'Lihat demo langsung',
      productCol: 'Platform',
      companyCol: 'Teroka',
      supportCol: 'Akaun',
      backToTop: 'Kembali ke atas',
      tagline: 'Perisian tempahan dibina khas untuk studio fotografi di Malaysia.',
      classicLink: 'Laman asal',
      directoryLink: 'Direktori',
      newsLink: 'Berita',
      supportLink: 'Bantuan WhatsApp',
      privacyLink: 'Dasar Privasi',
      termsLink: 'Terma Perkhidmatan',
      rights: 'Sesifoto Malaysia. Hak cipta terpelihara.',
    },
  },
};
