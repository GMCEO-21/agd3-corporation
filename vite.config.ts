import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * SEO helper. Two settings (in .env or Netlify environment variables):
 *   VITE_SITE_URL  the site's public address, used for share previews, canonical URL and sitemap
 *   VITE_NOINDEX   "true" keeps Google from listing the site (preview); set "false" at go-live
 */
// Pages listed in the sitemap (keep in sync with the routes in src/App.tsx)
const PAGES = ['/', '/communities', '/services', '/about', '/news', '/careers', '/contact'];

function seo(siteUrl: string, noindex: boolean): Plugin {
  const url = siteUrl.replace(/\/+$/, '');
  return {
    name: 'agd3-seo',
    transformIndexHtml(html) {
      const robots = noindex ? '<meta name="robots" content="noindex, nofollow" />' : '';
      return html.replaceAll('%SITE_URL%', url).replace('<!--ROBOTS-->', robots);
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: noindex ? 'User-agent: *\nAllow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          PAGES.map((p) => `  <url><loc>${url}${p}</loc><lastmod>${today}</lastmod></url>\n`).join('') +
          '</urlset>\n',
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const siteUrl = env.VITE_SITE_URL || 'https://agd3-corporation.netlify.app';
  const noindex = env.VITE_NOINDEX !== 'false';
  return {
    plugins: [react(), tailwindcss(), seo(siteUrl, noindex)],
  };
});
