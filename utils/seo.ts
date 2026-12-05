import { useEffect } from 'react';
import type { Language } from '../translations';

export const SITE_URL = 'https://sesifoto.my';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/img/og_image.png`;

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath?: string;
  robots?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  language?: Language;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

const upsertCanonical = (href: string) => {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
};

export const useSeoMeta = ({
  title,
  description,
  canonicalPath = '/',
  robots = 'index, follow, max-image-preview:large',
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  language = 'bm',
  jsonLd,
}: SeoConfig) => {
  const jsonLdString = jsonLd
    ? JSON.stringify(
        Array.isArray(jsonLd)
          ? { '@context': 'https://schema.org', '@graph': jsonLd }
          : { '@context': 'https://schema.org', ...jsonLd }
      )
    : null;

  useEffect(() => {
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;

    document.title = title;
    upsertCanonical(canonicalUrl);

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:locale', language === 'bm' ? 'ms_MY' : 'en_MY');

    upsertMeta('name', 'twitter:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);

    const scriptId = 'sesifoto-route-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (jsonLdString) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = scriptId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = jsonLdString;
    } else if (scriptEl?.parentNode) {
      scriptEl.parentNode.removeChild(scriptEl);
    }

    return () => {
      const activeScript = document.getElementById(scriptId);
      if (activeScript?.parentNode) {
        activeScript.parentNode.removeChild(activeScript);
      }
    };
  }, [title, description, canonicalPath, robots, ogType, ogImage, language, jsonLdString]);
};
