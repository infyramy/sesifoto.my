import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { VISIBLE_NEWS_DATA } from '../data/news';
import NotFound from './NotFound';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../translations';
import { useSeoMeta } from '../utils/seo';
import { V2Navbar } from './redesign/V2Navbar';
import { V2Footer } from './redesign/V2Footer';
import { V2Reveal } from './redesign/V2Reveal';
import { ArrowRightIcon, ArrowUpRightIcon } from './redesign/Icons';

const toIsoDate = (dateText: string): string | undefined => {
  const parsed = new Date(`${dateText} UTC`);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().split('T')[0];
};

const NewsDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const t = useTranslations();
  const newsItem = VISIBLE_NEWS_DATA.find((item) => item.slug === slug);
  const isoDate = newsItem ? toIsoDate(newsItem.date) : undefined;

  const customSeoTitles: Record<string, { bm: string; en: string }> = {
    'system-uptime-high-traffic': {
      bm: 'Uptime 24/7 & Kunci Slot Waktu Puncak | Berita sesifoto',
      en: '24/7 Uptime & Peak-Season Slot Protection | Sesifoto News',
    },
    'direct-payouts-chip-guide': {
      bm: 'Bayaran FPX & Kad CHIP 0% Komisen | Berita sesifoto',
      en: 'Direct FPX & Card Payouts via CHIP | Sesifoto News',
    },
    'photographer-scheduling-payouts': {
      bm: 'Jadual Photographer & Kiraan Upah Automatik | Berita sesifoto',
      en: 'Photographer Scheduling & Auto-Payouts | Sesifoto News',
    },
    'automated-notifications-workflow': {
      bm: 'Resit E-mel, QR, WhatsApp & Telegram | Berita sesifoto',
      en: 'Automated Email, QR, WhatsApp & Telegram Flow | Sesifoto News',
    },
    'peak-season-studio-playbook': {
      bm: 'Panduan Urus Tempahan Musim Puncak | Berita sesifoto',
      en: 'Peak-Season Studio Playbook | Sesifoto News',
    },
    'sesifoto-continuity-3-months': {
      bm: 'Pelan Studio 1, 3 & 12 Bulan | Berita sesifoto',
      en: 'Flexible 1, 3 & 12-Month Studio Plans | Sesifoto News',
    },
    'founder-story-journey': {
      bm: 'Catatan Pengasas: Membina sesifoto dari Kosong | Berita sesifoto',
      en: "Founder's Note: How We Built Sesifoto | Sesifoto News",
    },
    'studio-directory': {
      bm: 'Panduan Direktori Studio Awam | Berita sesifoto',
      en: 'Public Studio Directory Guide | Sesifoto News',
    },
    'whatsapp-update': {
      bm: 'Integrasi WhatsApp API Rasmi Meta | Berita sesifoto',
      en: 'Official Meta WhatsApp API Integration | Sesifoto News',
    },
  };

  useSeoMeta(
    newsItem
      ? {
          title:
            customSeoTitles[newsItem.slug]?.[language] ?? `${newsItem.title[language]} | Sesifoto`,
          description: newsItem.summary[language],
          canonicalPath: `/news/${newsItem.slug}`,
          ogType: 'article',
          language,
          jsonLd: [
            {
              '@type': 'Article',
              headline: newsItem.title[language],
              description: newsItem.summary[language],
              ...(isoDate ? { datePublished: isoDate } : {}),
              author: { '@type': 'Organization', name: 'Sesifoto' },
              publisher: { '@id': 'https://sesifoto.my/#organization' },
              mainEntityOfPage: `https://sesifoto.my/news/${newsItem.slug}`,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: 'https://sesifoto.my/' },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: language === 'bm' ? 'Berita' : 'News',
                  item: 'https://sesifoto.my/news',
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: newsItem.title[language],
                  item: `https://sesifoto.my/news/${newsItem.slug}`,
                },
              ],
            },
          ],
        }
      : {
          title: '404 | Sesifoto',
          description: 'Requested article could not be found.',
          robots: 'noindex, nofollow',
          language,
        }
  );

  if (!newsItem) {
    return <NotFound />;
  }

  const categoryStyle =
    newsItem.category === 'announcement'
      ? 'border-[#EA580C]/35 bg-[#EA580C]/10 text-[#FF8A5C]'
      : newsItem.category === 'feature'
        ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300'
        : 'border-white/[0.1] bg-white/[0.04] text-[#D4D4D8]';

  return (
    <div id="v2-top" className="sf-redesign min-h-screen overflow-x-clip bg-[#09090B] text-[#F4F4F5]">
      <V2Navbar />

      <main id="main-content" className="mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-6 sm:pt-14 md:pt-20 md:pb-24">
        <article className="mx-auto max-w-3xl">
          <V2Reveal>
            <Link
              to="/news"
              className="group inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white"
            >
              <ArrowLeft
                size={16}
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              <span>{t.news.backToNews || (language === 'bm' ? 'Kembali ke Berita' : 'Back to News')}</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium ${categoryStyle}`}
              >
                {t.news.categories[newsItem.category]}
              </span>
              <time className="font-mono-v2 text-xs text-[#8E8E98]">{newsItem.date}</time>
            </div>

            <h1 className="mt-5 text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">
              {newsItem.title[language]}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {newsItem.summary[language]}
            </p>
          </V2Reveal>

          <V2Reveal delayMs={80}>
            <div className="mt-10 border-t border-white/[0.08] pt-8 text-[15px] leading-relaxed text-[#D4D4D8] sm:text-base [&>p]:mb-5 [&>h2]:mt-10 [&>h2]:mb-3 [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:tracking-tight [&>h2]:text-white [&>h3]:mt-7 [&>h3]:mb-2 [&>h3]:text-lg [&>h3]:font-semibold [&>h3]:text-white [&>ul]:my-5 [&>ul]:list-disc [&>ul]:space-y-2 [&>ul]:pl-6 [&>ol]:my-5 [&>ol]:list-decimal [&>ol]:space-y-2 [&>ol]:pl-6 [&_a:not([class*='sf-btn-'])]:text-[#FF8A5C] [&_a:not([class*='sf-btn-'])]:underline [&_a:not([class*='sf-btn-'])]:underline-offset-4 hover:[&_a:not([class*='sf-btn-'])]:text-[#FDBA74] [&_strong]:font-semibold [&_strong]:text-white">
              {newsItem.content[language]}
            </div>

            <div className="mt-12 rounded-2xl border border-white/[0.09] bg-[#111114] p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                    {language === 'bm'
                      ? 'Sedia urus tempahan studio dengan lebih tersusun?'
                      : 'Ready to run studio bookings without manual chat?'}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#A1A1AA]">
                    {language === 'bm'
                      ? 'Cuba demo langsung atau buka halaman booking studio anda.'
                      : 'Try a live demo studio or open your Sesifoto booking page.'}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
                  <a
                    href="https://office.sesifoto.my/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group sf-btn-primary inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A93709]"
                  >
                    <span>{language === 'bm' ? 'Mula sekarang' : 'Get started'}</span>
                    <ArrowRightIcon size={15} className="sf-arrow-right" />
                  </a>
                  <a
                    href="https://studio-demo.sesifoto.my"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group sf-btn-secondary inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/[0.12] bg-[#0B0B0D] px-5 py-2.5 text-sm font-medium text-[#E4E4E7] hover:border-white/[0.24] hover:text-white"
                  >
                    <span>{language === 'bm' ? 'Cuba demo' : 'View live demo'}</span>
                    <ArrowUpRightIcon size={13} className="sf-arrow-diag" />
                  </a>
                </div>
              </div>
            </div>
          </V2Reveal>
        </article>
      </main>

      <V2Footer />
    </div>
  );
};

export default NewsDetailPage;
