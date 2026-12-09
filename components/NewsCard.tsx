import React from 'react';
import { Link } from 'react-router-dom';
import { NewsItem } from '../data/news';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../translations';
import { ArrowRightIcon } from './redesign/Icons';

const NewsCard: React.FC<NewsItem> = ({ title, date, category, summary, slug }) => {
  const { language } = useLanguage();
  const t = useTranslations();

  const categoryStyle = (cat: NewsItem['category']) => {
    if (cat === 'announcement') {
      return 'border-[#EA580C]/35 bg-[#EA580C]/10 text-[#FF8A5C]';
    }
    if (cat === 'feature') {
      return 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300';
    }
    return 'border-white/[0.1] bg-white/[0.04] text-[#D4D4D8]';
  };

  return (
    <Link to={`/news/${slug}`} className="group block h-full focus-visible:outline-none">
      <article className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111114] p-5 transition-colors duration-200 group-hover:border-white/[0.18] group-focus-visible:border-[#EA580C] sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium ${categoryStyle(
                category
              )}`}
            >
              {t.news.categories[category]}
            </span>
            <time className="shrink-0 font-mono-v2 text-[11px] text-[#8E8E98]">{date}</time>
          </div>

          <h2 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-[#F4F4F5] transition-colors group-hover:text-white">
            {title[language]}
          </h2>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#A1A1AA]">
            {summary[language]}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs font-medium text-[#FF8A5C]">
          <span>{t.news.readMore}</span>
          <ArrowRightIcon size={14} className="sf-arrow-right" />
        </div>
      </article>
    </Link>
  );
};

export default NewsCard;
