import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import viteCompression from 'vite-plugin-compression';
import { PRERENDER_SEO_ROUTES, SITE_URL, type PrerenderRouteMeta } from './utils/seoRoutes';

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const replaceMetaContent = (
  html: string,
  attr: 'name' | 'property',
  key: string,
  value: string
): string => {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(<meta\\s+${attr}="${escapedKey}"\\s+content=")[^"]*(")`, 'i');
  return html.replace(pattern, `$1${escapeHtml(value)}$2`);
};

const renderRouteHtml = (baseHtml: string, route: PrerenderRouteMeta): string => {
  const canonicalUrl =
    route.canonicalPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.canonicalPath}`;

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`)
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    )
    .replace(
      /(<noscript>[\s\S]*?<h1>)[\s\S]*?(<\/h1>\s*<p>)[\s\S]*?(<\/p>)/i,
      `$1${escapeHtml(route.heading)}$2${escapeHtml(route.description)}$3`
    );

  html = replaceMetaContent(html, 'name', 'description', route.description);
  html = replaceMetaContent(html, 'name', 'robots', route.robots);
  html = replaceMetaContent(html, 'property', 'og:type', route.ogType);
  html = replaceMetaContent(html, 'property', 'og:url', canonicalUrl);
  html = replaceMetaContent(html, 'property', 'og:title', route.title);
  html = replaceMetaContent(html, 'property', 'og:description', route.description);
  html = replaceMetaContent(html, 'property', 'og:image:alt', route.imageAlt ?? route.title);
  html = replaceMetaContent(html, 'name', 'twitter:url', canonicalUrl);
  html = replaceMetaContent(html, 'name', 'twitter:title', route.title);
  html = replaceMetaContent(html, 'name', 'twitter:description', route.description);
  html = replaceMetaContent(html, 'name', 'twitter:image:alt', route.imageAlt ?? route.title);

  if (route.jsonLd && route.jsonLd.length > 0) {
    const jsonLdTag = `<script id="sesifoto-route-jsonld" type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': route.jsonLd,
    }).replace(/</g, '\\u003c')}</script>`;
    html = html.replace('</head>', `  ${jsonLdTag}\n</head>`);
  }

  return html;
};

const seoPrerenderPlugin = (): Plugin => {
  let outDir = 'dist';
  return {
    name: 'sesifoto-seo-prerender',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      const resolvedOutDir = path.resolve(__dirname, outDir);
      const indexPath = path.join(resolvedOutDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf8');
      for (const route of PRERENDER_SEO_ROUTES) {
        const html = renderRouteHtml(baseHtml, route);
        if (route.path === '/') {
          fs.writeFileSync(indexPath, html, 'utf8');
          continue;
        }
        const relativeDir = route.path.replace(/^\/+/, '');
        const targetDir = path.join(resolvedOutDir, relativeDir);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
      }
    },
  };
};

export default defineConfig(() => {
  const securityHeaders = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Cross-Origin-Opener-Policy': 'same-origin',
  };

  return {
    assetsInclude: ['**/*.PNG'],
    server: {
      port: 3000,
      host: '0.0.0.0',
      headers: securityHeaders,
    },
    preview: {
      headers: securityHeaders,
    },
    plugins: [
      react(),
      seoPrerenderPlugin(),
      viteCompression({ algorithm: 'gzip' }),
      viteCompression({ algorithm: 'brotliCompress' }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    optimizeDeps: {
      include: ['@use-gesture/react', 'framer-motion', 'lucide-react'],
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (
              id.includes('framer-motion') ||
              id.includes('motion-dom') ||
              id.includes('motion-utils')
            ) {
              return 'vendor-motion';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (
              id.includes('react-dom') ||
              id.includes('react-router') ||
              id.includes('scheduler') ||
              /[/\\]node_modules[/\\](?:\.pnpm[/\\][^/\\]+[/\\]node_modules[/\\])?react[/\\]/.test(id)
            ) {
              return 'vendor-react';
            }
            return undefined;
          },
        },
      },
    },
    esbuild: {
      drop: ['console', 'debugger'] as ('console' | 'debugger')[],
    },
  };
});
