import React, { useState } from 'react';
import Footer from './Footer';
import StudioBackground from './StudioBackground';
import NewsCard from './NewsCard';
import Reveal from './ui/Reveal';

import { VISIBLE_NEWS_DATA } from '../data/news';

import { useLanguage } from '../contexts/LanguageContext';
import { useSeoMeta } from '../utils/seo';
import { Filter as FilterIcon } from 'lucide-react';

const NewsPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'announcement' | 'feature' | 'article'>('all');
  const { language, t } = useLanguage();

  useSeoMeta({
    title:
      language === 'bm'
        ? 'Berita & Kemas Kini Studio | Sesifoto'
        : 'News & Product Updates | Sesifoto',
    description:
      language === 'bm'
        ? 'Ikuti pengumuman produk, panduan musim puncak dan kemas kini platform tempahan studio Sesifoto.'
        : 'Read product announcements, seasonal studio operations guides, and updates from Sesifoto.',
    canonicalPath: '/news',
    language,
    jsonLd: [
      {
        '@type': 'Blog',
        name: language === 'bm' ? 'Berita Sesifoto' : 'Sesifoto News',
        url: 'https://sesifoto.my/news',
        blogPost: VISIBLE_NEWS_DATA.map((item) => ({
          '@type': 'BlogPosting',
          headline: item.title[language],
          url: `https://sesifoto.my/news/${item.slug}`,
          description: item.summary[language],
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: 'https://sesifoto.my/' },
          { '@type': 'ListItem', position: 2, name: language === 'bm' ? 'Berita' : 'News', item: 'https://sesifoto.my/news' },
        ],
      },
    ],
  });

  const filteredNews = filter === 'all'
    ? VISIBLE_NEWS_DATA
    : VISIBLE_NEWS_DATA.filter(news => news.category === filter);

  return (
    <div className="min-h-screen overflow-x-hidden font-sans bg-slate-50 dark:bg-black">
      <StudioBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <main id="main-content" className="flex-grow container mx-auto px-4 py-24 md:py-32">

          {/* Header Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <Reveal width="100%">
              <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-slate-900 dark:text-white mb-6">
                {t.news.title.split('&')[0] || "News"} & <span className="text-orange-400">{t.news.title.split('&')[1] || "Updates"}</span>
              </h1>
            </Reveal>
            <Reveal width="100%" delay={100}>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                {t.news.subtitle}
              </p>
            </Reveal>
          </div>

          {/* Filter Tabs */}
          <Reveal width="100%" delay={200}>
            <div className="flex justify-center mb-12">
              <div className="inline-flex bg-white dark:bg-[#141416] p-1.5 rounded-full border border-slate-200 dark:border-white/10 overflow-x-auto max-w-full">
                {['all', 'announcement', 'feature', 'article'].map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item as any)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold capitalize transition-colors duration-300 ${filter === item
                      ? 'bg-[#C2410C] text-white'
                      : 'text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/5'
                      }`}
                  >
                    {t.news.categories[item as keyof typeof t.news.categories]}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
            {filteredNews.length > 0 ? (
              filteredNews.map((news, index) => (
                <Reveal key={news.id} delay={index * 100} width="100%" className="h-full">
                  <NewsCard {...news} />
                </Reveal>
              ))
            ) : (
              <div className="col-span-full text-center py-20 opacity-60">
                <FilterIcon className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                <p className="text-slate-500">{t.news.empty}</p>
              </div>
            )}
          </div>

        </main>
        <Footer hideCtaBanner={true} />
      </div>
    </div>
  );
};

export default NewsPage;
