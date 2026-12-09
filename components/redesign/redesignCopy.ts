import type { Language } from '../../translations';

export interface FlowStep {
  id: 'booking' | 'qr' | 'hours' | 'notifications' | 'dashboard';
  tabLabel: string;
  title: string;
  description: string;
  bullets: string[];
  videoSrc: string;
  videoWebmSrc?: string;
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
      logo: string;
      link: string;
      sourceUrl?: string;
    }[];
  };
  gallery: {
    heading: string;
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
          videoWebmSrc: '/remotion/AnimatedBookingCard.webm',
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
          videoWebmSrc: '/remotion/AnimatedOperatingHours.webm',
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
          videoWebmSrc: '/remotion/AnimatedNotificationViews.webm',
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
          videoWebmSrc: '/remotion/AnimatedDashboard.webm',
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
          logo: '/img/stitch shutter.svg',
          link: 'https://stitchshutter.sesifoto.my',
          owner: 'Faiz Firdaus · Semenyih',
          quote:
            'Borang tempahan lengkap semua butiran ada. Boleh ubah tarikh, agih jurugambar terus dikira, dan bangun pagi sudah ada tempahan masuk.',
          image: '/previews/stitchshutter.webp',
        },
        {
          studio: 'Sedetik Studio',
          logo: '/img/sedetik.png',
          link: 'https://sedetikstudio.sesifoto.my',
          owner: 'Shahrul Hazmi · Johor Bahru',
          quote:
            'Dua musim berjaya bersama Sesifoto menguruskan ribuan tempahan. Sokongan teknikal pantas memberi maklum balas bila ada isu.',
          image: '/previews/sedetikstudio.webp',
          sourceUrl: 'https://www.threads.com/@shrlsbrdn/post/DWRjue_j5ZG',
        },
        {
          studio: 'Enta Tajir Studio',
          logo: 'https://cdn.sesifoto.my/logos/485bab97-3117-4950-9635-793cea25ae23-fe07981350c5c8aeb0096da0eafbad48.webp',
          link: 'https://entatajir.sesifoto.my',
          owner: 'Wan Alif Asyraf · Ampang Jaya',
          quote:
            'Sejak menggunakan Sesifoto, hilang sakit kepala urus booking. Dari booking, admin, photographer hingga customer semua berfungsi lancar dan tiada double booking.',
          image: '/previews/entatajir.webp',
          sourceUrl: 'https://www.threads.com/@wanalifasyraf/post/DWRkTJfAWSP',
        },
        {
          studio: 'Visual Diaries',
          logo: '/img/vd.svg',
          link: 'https://www.instagram.com/the_visualdiaries/',
          owner: 'Visual Diaries Photography',
          quote:
            'Sesifoto bantu susun tempahan dengan lebih jelas. Pelanggan nampak slot, pasukan mudah semak jadual dan urusan jadi lebih kemas.',
          image: '/previews/vd.webp',
        },
      ],
    },
    gallery: {
      heading: 'Moments from real studios.',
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
      ctaHeading: 'Open your own\nstudio booking page.',
      ctaSub: 'Set up a booking website around your packages, schedule, and studio workflow.',
      ctaBtn: 'Get started',
      linkPrompt: 'Reserve your booking URL',
      linkPlaceholder: 'yourstudio',
      linkHelper: 'Custom subdomain included on every plan.',
      demoBtn: 'View live demo',
      productCol: 'Platform',
      companyCol: 'Explore',
      supportCol: 'Account',
      backToTop: 'Back to top',
      tagline: 'Booking software built for Malaysian photography studios.',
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
      cta: 'Mula sekarang',
      classicLabel: 'Asal',
      directoryLabel: 'Direktori',
    },
    hero: {
      badge: 'Musim Raya 2026',
      headline: 'Pelanggan booking sendiri.\nStudio fokus pada sesi foto.',
      subtitle:
        'Pelanggan pilih set, tempah slot dan buat bayaran sendiri. Team studio boleh fokus pada sesi foto.',
      primaryCta: 'Mula sekarang',
      secondaryCta: 'Cuba demo',
      snapshotAlt: 'Paparan dashboard Sesifoto menunjukkan jualan studio, tempahan, penggunaan slot dan tindakan pantas',
      metricsLine: '20k+ tempahan · RM3.16 juta+ jualan studio',
      compactMetricsLine: '20k+ tempahan · RM3.16 juta+ jualan studio',
      studiosLabel: 'Dipercayai studio fotografi di Malaysia.',
      directoryCta: 'Lihat direktori studio',
    },
    flow: {
      heading: 'Dari tempahan hingga sesi foto.',
      subtitle: 'Ikuti proses pelanggan, daripada memilih set hingga check-in di studio.',
      videoModeLabel: 'Cara ia berfungsi',
      interactiveModeLabel: 'Cuba sendiri',
      pauseLabel: 'Pause',
      playLabel: 'Main',
      bookingSim: {
        themeLabel: 'Pilih set',
        slotLabel: 'Slot tersedia',
        addOnLabel: 'Tambah pax',
        addOnPrice: 25,
        themes: [
          { name: 'Minimalist Raya', price: 180 },
          { name: 'Classic Kampung', price: 220 },
          { name: 'Family Studio', price: 280 },
        ],
        slots: ['10:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'],
        totalLabel: 'Jumlah bayaran',
        depositLabel: 'Deposit 50% hari ini',
        demoAction: 'Lihat booking penuh',
      },
      crewSim: {
        sessionLabel: 'Nilai pakej yang selesai',
        splitLabel: 'Tetapan upah photographer',
        rates: [180, 250, 350],
        splits: [
          { id: 'p40', label: 'Kadar 40%' },
          { id: 'p50', label: 'Kadar 50%' },
          { id: 'flat60', label: 'Tetap RM60' },
        ],
        photographerPayLabel: 'Upah jurugambar',
        studioNetLabel: 'Baki bersih studio',
        note: 'Upah dikira bagi setiap sesi yang selesai.',
      },
      steps: [
        {
          id: 'booking',
          tabLabel: 'Booking',
          title: 'Tempahan dibuka 24 jam.',
          description:
            'Pelanggan pilih set, tarikh dan slot, tentukan jumlah pax serta add-on, kemudian buat bayaran online.',
          bullets: [
            'Website booking dengan link sendiri',
            'Deposit atau bayaran penuh',
            'Tetapkan waktu operasi, rehat dan hari tutup',
          ],
          videoSrc: '/remotion/AntimatedBookingPage.mp4',
        },
        {
          id: 'qr',
          tabLabel: 'Slot & QR',
          title: 'Slot dan QR check-in.',
          description:
            'Selepas bayaran disahkan, slot ditempah dan QR check-in dijana secara automatik.',
          bullets: [
            'Slot ditempah selepas bayaran disahkan',
            'QR check-in untuk setiap tempahan',
            'Semak booking pelanggan di kaunter',
          ],
          videoSrc: '/remotion/AnimatedBookingCard.mp4',
          videoWebmSrc: '/remotion/AnimatedBookingCard.webm',
        },
        {
          id: 'hours',
          tabLabel: 'Jadual studio',
          title: 'Tetapkan jadual dan waktu rehat studio.',
          description:
            'Tetapkan waktu operasi mengikut cawangan, waktu rehat, tarikh tutup dan harga khas.',
          bullets: [
            'Jadual operasi bagi setiap cawangan',
            'Shared timing untuk ruang yang digunakan bersama',
            'Tetapkan tarikh studio tidak beroperasi',
          ],
          videoSrc: '/remotion/AnimatedOperatingHours.mp4',
          videoWebmSrc: '/remotion/AnimatedOperatingHours.webm',
        },
        {
          id: 'notifications',
          tabLabel: 'Notifikasi',
          title: 'Resit dan WhatsApp reminder automatik.',
          description:
            'Pelanggan menerima resit melalui e-mel dan WhatsApp reminder 24 jam sebelum sesi.',
          bullets: [
            'Resit dan QR check-in melalui e-mel',
            'WhatsApp reminder 24 jam sebelum sesi',
            'Notifikasi booking baharu melalui Telegram',
          ],
          videoSrc: '/remotion/AnimatedNotificationViews.mp4',
          videoWebmSrc: '/remotion/AnimatedNotificationViews.webm',
        },
        {
          id: 'dashboard',
          tabLabel: 'Analisa & kru',
          title: 'Semak jualan dan upah photographer.',
          description:
            'Pantau jualan, penggunaan slot dan tema pilihan. Semak pengiraan upah photographer tanpa hamparan manual.',
          bullets: [
            'Agih photographer atau buka slot untuk dituntut',
            'Kiraan upah mengikut sesi',
            'Eksport laporan dalam format CSV dan Excel',
          ],
          videoSrc: '/remotion/AnimatedDashboard.mp4',
          videoWebmSrc: '/remotion/AnimatedDashboard.webm',
        },
      ],
    },
    features: {
      heading: 'Setup ikut cara studio anda.',
      subtitle: 'Tetapkan pakej, jadual, harga dan operasi mengikut keperluan studio.',
      demoLinkLabel: 'Cuba demo',
      items: [
        {
          title: 'Waktu operasi & shared timing',
          detail: 'Tetapkan waktu rehat, berbuka puasa dan persediaan set. Elakkan double booking bagi tema yang berkongsi ruang.',
        },
        {
          title: 'Harga khas',
          detail: 'Tetapkan harga weekday, weekend, early bird atau tarikh tertentu.',
        },
        {
          title: 'Sync Google Calendar',
          detail: 'Tempahan yang disahkan terus masuk ke Google Calendar studio.',
        },
        {
          title: 'QR check-in',
          detail: 'Scan QR pelanggan, rekod walk-in atau semak maklumat booking di kaunter.',
        },
        {
          title: 'Voucher & referral',
          detail: 'Buat kod promosi dan track tempahan daripada ejen.',
        },
        {
          title: 'Upah photographer & laporan',
          detail: 'Kira upah photographer mengikut sesi selesai dan eksport rekod dalam format CSV.',
        },
      ],
      comparison: {
        heading: 'Booking manual atau sesifoto?',
        beforeTitle: 'Manual',
        afterTitle: 'Dengan sesifoto',
        rows: [
          {
            topic: 'Booking',
            before: 'Balas WhatsApp satu-satu.',
            after: 'Pelanggan semak slot dan booking sendiri, 24 jam.',
          },
          {
            topic: 'Bayaran',
            before: 'Semak resit transfer secara manual.',
            after: 'Bayaran disahkan automatik melalui CHIP.',
          },
          {
            topic: 'Check-in',
            before: 'Cari maklumat pelanggan secara manual.',
            after: 'Scan QR untuk check-in pelanggan.',
          },
          {
            topic: 'Upah photographer',
            before: 'Kira jumlah sesi photographer secara manual.',
            after: 'Upah dikira mengikut sesi yang telah disahkan.',
          },
        ],
      },
      chipTitle: 'Bayaran melalui CHIP',
      chipDesc:
        'Pelanggan bayar melalui FPX atau kad. Bayaran disahkan oleh CHIP dan disalurkan ke akaun bank studio. sesifoto tidak memegang duit pelanggan.',
      chipCta: 'Daftar akaun CHIP',
      chipSteps: ['Pelanggan buat bayaran', 'Pengesahan bayaran', 'Akaun bank studio'],
    },
    studios: {
      heading: 'Dari pengalaman studio sendiri.',
      subtitle: 'Apa kata studio yang menggunakan sesifoto.',
      cards: [
        {
          studio: 'Stitch & Shutter Studio',
          logo: '/img/stitch shutter.svg',
          link: 'https://stitchshutter.sesifoto.my',
          owner: 'Faiz Firdaus · Semenyih',
          quote:
            'Borang tempahan lengkap semua butiran ada. Boleh ubah tarikh, agih jurugambar terus dikira, dan bangun pagi sudah ada tempahan masuk.',
          image: '/previews/stitchshutter.webp',
        },
        {
          studio: 'Sedetik Studio',
          logo: '/img/sedetik.png',
          link: 'https://sedetikstudio.sesifoto.my',
          owner: 'Shahrul Hazmi · Johor Bahru',
          quote:
            'Dua musim berjaya bersama Sesifoto menguruskan ribuan tempahan. Sokongan teknikal pantas memberi maklum balas bila ada isu.',
          image: '/previews/sedetikstudio.webp',
          sourceUrl: 'https://www.threads.com/@shrlsbrdn/post/DWRjue_j5ZG',
        },
        {
          studio: 'Enta Tajir Studio',
          logo: 'https://cdn.sesifoto.my/logos/485bab97-3117-4950-9635-793cea25ae23-fe07981350c5c8aeb0096da0eafbad48.webp',
          link: 'https://entatajir.sesifoto.my',
          owner: 'Wan Alif Asyraf · Ampang Jaya',
          quote:
            'Sejak menggunakan Sesifoto, hilang sakit kepala urus booking. Dari booking, admin, photographer hingga customer semua berfungsi lancar dan tiada double booking.',
          image: '/previews/entatajir.webp',
          sourceUrl: 'https://www.threads.com/@wanalifasyraf/post/DWRkTJfAWSP',
        },
        {
          studio: 'Visual Diaries',
          logo: '/img/vd.svg',
          link: 'https://www.instagram.com/the_visualdiaries/',
          owner: 'Visual Diaries Photography',
          quote:
            'Sesifoto bantu susun tempahan dengan lebih jelas. Pelanggan nampak slot, pasukan mudah semak jadual dan urusan jadi lebih kemas.',
          image: '/previews/vd.webp',
        },
      ],
    },
    gallery: {
      heading: 'Momen dari studio sebenar.',
    },
    tagline: {
      lines: ['Fokus pada shoot, bukan urusan booking.'],
    },
    pricing: {
      heading: 'Satu pelan. Semua fungsi.',
      subtitle: 'Pilih tempoh langganan mengikut keperluan studio.',
      planName: 'Pelan Studio',
      intervals: [
        { months: 1, label: '1 bulan', total: 149, compareTotal: 149, perMonth: 149, saving: 0 },
        { months: 3, label: '3 bulan', total: 399, compareTotal: 447, perMonth: 133, saving: 48 },
        { months: 12, label: '12 bulan', total: 1188, compareTotal: 1788, perMonth: 99, saving: 600 },
      ],
      saveLabel: 'Jimat',
      perMonthSuffix: 'sebulan',
      cta: 'Mula sekarang',
      zeroCommissionNote: '0% komisen sesifoto setiap booking. Renew bila perlu.',
      included: [
        'Unlimited booking',
        'Bayaran FPX & kad',
        'Resit & QR check-in',
        'Sync Google Calendar',
        'WhatsApp reminder 24 jam sebelum sesi',
        'Jadual & upah photographer',
        'Voucher & referral',
        'Laporan jualan & eksport CSV',
      ],
      customTitle: 'Setup khas untuk studio',
      customDesc: 'Ceritakan cara studio urus tempahan. Kami boleh bantu sesuaikan setup ikut cara studio beroperasi.',
      customItems: [
        'Guna domain sendiri untuk website booking',
        'Urus jadual tempahan untuk beberapa bilik',
        'Sambung sistem lain melalui API',
        'Dapatkan bantuan untuk setup WhatsApp',
      ],
      customCta: 'Hubungi kami',
    },
    faq: {
      heading: 'Soalan lazim',
      subtitle: '',
      items: [
        {
          q: 'Macam mana nak mula guna sesifoto?',
          a: 'Daftar, isi maklumat studio dan tambah pakej. Sambungkan akaun CHIP yang dah disahkan, kemudian kongsi link booking dengan pelanggan.',
        },
        {
          q: 'Perlu balas WhatsApp untuk sahkan tempahan?',
          a: 'Tak perlu. Pelanggan boleh pilih slot kosong, isi maklumat dan bayar sendiri melalui website booking.',
        },
        {
          q: 'Kalau dua pelanggan cuba tempah slot yang sama?',
          a: 'Sistem pegang slot sementara pelanggan buat bayaran. Bila bayaran disahkan, slot itu kekal ditempah.',
        },
        {
          q: 'Ke mana bayaran pelanggan masuk?',
          a: 'CHIP sahkan bayaran dan salurkan duit ke akaun bank studio yang telah disahkan, ikut terma CHIP. sesifoto tidak pegang duit pelanggan.',
        },
        {
          q: 'Boleh tukar tarikh atau masa tempahan?',
          a: 'Boleh. Admin boleh tukar tarikh atau masa di dashboard, ikut polisi studio.',
        },
        {
          q: 'Apa jadi bila langganan tamat?',
          a: 'Studio masih boleh semak rekod lama. Website booking berhenti terima tempahan baharu sehingga langganan diperbaharui.',
        },
        {
          q: 'Kalau perlukan bantuan masa setup?',
          a: 'Mesej kami di WhatsApp. Kami boleh bantu semak setup studio, sambungkan CHIP atau jawab soalan tentang tempahan.',
        },
      ],
    },
    footer: {
      ctaHeading: 'Dah bersedia untuk buka booking?',
      ctaSub: 'Setup studio sendiri atau hubungi kami untuk bantuan terus.',
      ctaBtn: 'Mula sekarang',
      linkPrompt: 'Tempah pautan laman studio',
      linkPlaceholder: 'studiokamu',
      linkHelper: 'Subdomain khas disertakan pada setiap pelan.',
      demoBtn: 'Cuba demo',
      productCol: 'Platform',
      companyCol: 'Teroka',
      supportCol: 'Akaun',
      backToTop: 'Kembali ke atas',
      tagline: 'Perisian tempahan dibina khas untuk studio fotografi di Malaysia.',
      directoryLink: 'Direktori',
      newsLink: 'Berita',
      supportLink: 'Bantuan WhatsApp',
      privacyLink: 'Dasar Privasi',
      termsLink: 'Terma Perkhidmatan',
      rights: 'Sesifoto Malaysia. Hak cipta terpelihara.',
    },
  },
};
