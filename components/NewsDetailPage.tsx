import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Footer from './Footer';
import StudioBackground from './StudioBackground';
import Reveal from './ui/Reveal';
import { VISIBLE_NEWS_DATA } from '../data/news';
import { ArrowLeft, Calendar } from 'lucide-react';

import NotFound from './NotFound';

import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../translations';
import { useSeoMeta } from '../utils/seo';
import { useClassicFont } from '../utils/useClassicFont';

const toIsoDate = (dateText: string): string | undefined => {
    const parsed = new Date(`${dateText} UTC`);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().split('T')[0];
};

const NewsDetailPage: React.FC = () => {
    useClassicFont();
    const { slug } = useParams<{ slug: string }>();
    const { language } = useLanguage();
    const t = useTranslations();
    const newsItem = VISIBLE_NEWS_DATA.find(item => item.slug === slug);
    const isoDate = newsItem ? toIsoDate(newsItem.date) : undefined;

    const customSeoTitles: Record<string, { bm: string; en: string }> = {
        'sesifoto-continuity-3-months': {
            bm: 'Pelan 3 Bulan Baharu Sesifoto | Berita Sesifoto',
            en: 'New 3-Month Studio Plans | Sesifoto News',
        },
        'studio-directory': {
            bm: 'Panduan Penyenaraian Direktori Studio | Berita Sesifoto',
            en: 'Public Studio Directory Listing Guide | Sesifoto News',
        },
        'whatsapp-update': {
            bm: 'Integrasi WhatsApp API Rasmi Sesifoto | Berita Sesifoto',
            en: 'Official Meta WhatsApp API Integration | Sesifoto News',
        },
    };

    useSeoMeta(
        newsItem
            ? {
                  title: customSeoTitles[newsItem.slug]?.[language] ?? `${newsItem.title[language]} | Sesifoto`,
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
                              { '@type': 'ListItem', position: 2, name: language === 'bm' ? 'Berita' : 'News', item: 'https://sesifoto.my/news' },
                              { '@type': 'ListItem', position: 3, name: newsItem.title[language], item: `https://sesifoto.my/news/${newsItem.slug}` },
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

    return (
        <div className="min-h-screen overflow-x-hidden font-sans bg-slate-50 dark:bg-black">
            <StudioBackground />
            <div className="relative z-10 flex flex-col min-h-screen">
                <main id="main-content" className="flex-grow container mx-auto px-4 py-24 md:py-32">

                    {/* Back Button */}
                    <Reveal width="100%">
                        <Link to="/news" className="inline-flex items-center text-slate-500 dark:text-zinc-400 hover:text-orange-400 transition-colors mb-8 group">
                            <ArrowLeft size={20} className="mr-2 transform group-hover:-translate-x-1 transition-transform" />
                            {t.news.backToNews || "Back to News"}
                        </Link>
                    </Reveal>

                    {/* Article Header */}
                    <article className="max-w-3xl mx-auto">
                        <Reveal width="100%">
                            <div className="flex items-center gap-4 mb-6 text-sm">
                                <span className={`px-3 py-1 rounded-full font-semibold uppercase tracking-wider text-xs border ${newsItem.category === 'announcement' ? 'bg-orange-500/15 text-orange-300 border-orange-500/30' :
                                    newsItem.category === 'feature' ? 'bg-blue-500/15 text-blue-300 border-blue-500/30' :
                                        'bg-white/10 text-zinc-300 border-white/15'
                                    }`}>
                                    {t.news.categories[newsItem.category as keyof typeof t.news.categories]}
                                </span>
                                <span className="flex items-center text-slate-500 dark:text-zinc-400">
                                    <Calendar size={14} className="mr-1.5" />
                                    {newsItem.date}
                                </span>
                            </div>

                            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white mb-8 leading-tight">
                                {newsItem.title[language]}
                            </h1>
                        </Reveal>

                        {/* Content Body */}
                        <Reveal width="100%" delay={100}>
                            <div className="max-w-none text-base md:text-lg leading-relaxed text-slate-700 dark:text-zinc-300 [&>p]:mb-5 [&>h2]:mt-10 [&>h2]:mb-3 [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:tracking-tight [&>h2]:text-slate-900 dark:[&>h2]:text-white [&>h3]:mt-7 [&>h3]:mb-2 [&>h3]:text-lg [&>h3]:font-semibold [&>h3]:text-slate-900 dark:[&>h3]:text-white [&>ul]:my-5 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2 [&>ol]:my-5 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-2 [&_a]:text-orange-400 [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-orange-300 [&_strong]:font-semibold [&_strong]:text-slate-900 dark:[&_strong]:text-white">
                                {newsItem.content[language]}
                            </div>
                        </Reveal>
                    </article>

                </main>
                <Footer hideCtaBanner={true} />
            </div>
        </div>
    );
};

export default NewsDetailPage;
