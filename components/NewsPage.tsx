import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { Filter as FilterIcon } from 'lucide-react';
import NewsCard from './NewsCard';
import { ArrowRightIcon } from './redesign/Icons';
import { VISIBLE_NEWS_DATA } from '../data/news';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../translations';
import { useSeoMeta } from '../utils/seo';
import { NEWS_SEO_COPY, SITE_URL } from '../utils/seoRoutes';
import { V2Navbar } from './redesign/V2Navbar';
import { V2Footer } from './redesign/V2Footer';
import { V2Reveal } from './redesign/V2Reveal';

const CATEGORIES = ['all', 'announcement', 'feature', 'article'] as const;
const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const NewsPage: React.FC = () => {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('all');
  const { language } = useLanguage();
  const t = useTranslations();
  const reducedMotion = Boolean(useReducedMotion());
  const tabGroupId = useId();

  const seoCopy = NEWS_SEO_COPY[language];

  useSeoMeta({
    title: seoCopy.title,
    description: seoCopy.description,
    canonicalPath: '/news',
    language,
    jsonLd: [
      {
        '@type': 'Blog',
        name: seoCopy.blogName,
        url: `${SITE_URL}/news`,
        description: seoCopy.description,
        blogPost: VISIBLE_NEWS_DATA.map((item) => ({
          '@type': 'BlogPosting',
          headline: item.title[language],
          url: `${SITE_URL}/news/${item.slug}`,
          description: item.summary[language],
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: seoCopy.breadcrumbLabel, item: `${SITE_URL}/news` },
        ],
      },
    ],
  });

  const filteredNews =
    filter === 'all'
      ? VISIBLE_NEWS_DATA
      : VISIBLE_NEWS_DATA.filter((news) => news.category === filter);

  const featuredNews = filter === 'all' && filteredNews.length > 1 ? filteredNews[0] : null;
  const gridNews = featuredNews ? filteredNews.slice(1) : filteredNews;

  const featuredCategoryStyle =
    featuredNews?.category === 'announcement'
      ? 'border-[#EA580C]/35 bg-[#EA580C]/10 text-[#FF8A5C]'
      : featuredNews?.category === 'feature'
        ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300'
        : 'border-white/[0.1] bg-white/[0.04] text-[#D4D4D8]';

  return (
    <div id="v2-top" className="sf-redesign min-h-screen overflow-x-clip bg-[#09090B] text-[#F4F4F5]">
      <V2Navbar />

      <main id="main-content" className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-6 sm:pt-16 md:pt-24 md:pb-28">
        {/* Clean Editorial Header */}
        <V2Reveal>
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="sf-hero-rise text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] text-white sm:text-5xl sm:tracking-[-0.04em] md:text-6xl lg:text-[68px] md:leading-[1.04]">
                <span className="block">{language === 'bm' ? 'Berita &' : 'News &'}</span>
                <span className="block">
                  <span className="inline-block pb-[0.06em] bg-[linear-gradient(90deg,#FFFFFF_0%,#FFFFFF_38%,#FDBA74_74%,#EA580C_100%)] bg-clip-text text-transparent">
                    {language === 'bm' ? 'kemas kini.' : 'updates.'}
                  </span>
                </span>
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-base leading-relaxed text-[#A1A1AA]">{t.news.subtitle}</p>
              <p className="mt-3 font-mono-v2 text-xs text-[#8E8E98] tabular-nums">
                {filteredNews.length}{' '}
                {language === 'bm'
                  ? filteredNews.length === 1
                    ? 'artikel diterbitkan'
                    : 'artikel diterbitkan'
                  : filteredNews.length === 1
                    ? 'article published'
                    : 'articles published'}
              </p>
            </div>
          </div>
        </V2Reveal>

        {/* Filter Tabs */}
        <div className="mt-10 border-t border-white/[0.08] pt-8 md:mt-12">
          <LayoutGroup id={`v2-news-tabs-${tabGroupId}`}>
            <div
              role="tablist"
              aria-label={language === 'bm' ? 'Kategori berita' : 'News categories'}
              className="no-scrollbar inline-flex max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto py-0.5 sm:rounded-full sm:border sm:border-white/[0.08] sm:bg-[#111114] sm:p-1"
            >
              {CATEGORIES.map((item) => {
                const selected = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={(e) => {
                      setFilter(item);
                      e.currentTarget.scrollIntoView({
                        behavior: reducedMotion ? 'auto' : 'smooth',
                        inline: 'center',
                        block: 'nearest',
                      });
                    }}
                    className={`relative isolate inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-4 text-xs font-medium capitalize leading-none transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-9 sm:border-transparent sm:text-sm ${
                      selected
                        ? 'border-transparent text-white'
                        : 'border-white/[0.08] bg-[#111114] text-[#A1A1AA] hover:text-white sm:bg-transparent'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId={reducedMotion ? undefined : `v2-news-pill-${tabGroupId}`}
                        aria-hidden="true"
                        transition={
                          reducedMotion ? { duration: 0 } : { duration: 0.3, ease: MOTION_EASE }
                        }
                        className="absolute inset-0 -z-10 rounded-full bg-[#C2410C]"
                      />
                    )}
                    <span>{t.news.categories[item]}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* News Grid */}
          <div className="mt-8 space-y-5">
            {featuredNews && (
              <V2Reveal>
                <Link
                  to={`/news/${featuredNews.slug}`}
                  className="group block focus-visible:outline-none"
                >
                  <article className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-white/[0.11] bg-[#111114] p-6 transition-colors duration-200 group-hover:border-white/[0.2] group-focus-visible:border-[#EA580C] sm:p-8 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-9">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center rounded-full border border-white/[0.12] bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-white">
                          {language === 'bm' ? 'Terkini' : 'Latest'}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium ${featuredCategoryStyle}`}
                        >
                          {t.news.categories[featuredNews.category]}
                        </span>
                        <time className="font-mono-v2 text-[11px] text-[#8E8E98]">
                          {featuredNews.date}
                        </time>
                      </div>

                      <h2 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
                        {featuredNews.title[language]}
                      </h2>

                      <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                        {featuredNews.summary[language]}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs font-medium text-[#FF8A5C] lg:col-span-3 lg:justify-end lg:gap-2 lg:border-t-0 lg:pt-0">
                      <span>{t.news.readMore}</span>
                      <ArrowRightIcon size={14} className="sf-arrow-right" />
                    </div>
                  </article>
                </Link>
              </V2Reveal>
            )}

            {gridNews.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {gridNews.map((news, index) => (
                  <V2Reveal key={news.id} delayMs={(index % 3) * 50} className="h-full">
                    <NewsCard {...news} />
                  </V2Reveal>
                ))}
              </div>
            ) : !featuredNews ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#0D0D10] py-16 text-center">
                <FilterIcon className="mx-auto mb-4 h-9 w-9 text-[#52525B]" />
                <p className="text-sm text-[#8E8E98]">{t.news.empty}</p>
              </div>
            ) : null}
          </div>
        </div>
      </main>

      <V2Footer />
    </div>
  );
};

export default NewsPage;
