import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { canonicalPagePath, PAGES, type PagePath } from './src/data/site';

const paths = Object.keys(PAGES) as PagePath[];

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function seo(siteUrl: string, noindex: boolean): Plugin {
  const robots = noindex ? '<meta name="robots" content="noindex, nofollow" />' : '';

  function pageHtml(html: string, path: PagePath) {
    const { title, description } = PAGES[path];
    return html
      .replaceAll('%SITE_URL%', siteUrl)
      .replaceAll('%PAGE_URL%', escapeHtml(siteUrl + canonicalPagePath(path)))
      .replaceAll('%PAGE_TITLE%', escapeHtml(title))
      .replaceAll('%PAGE_DESCRIPTION%', escapeHtml(description))
      .replace('<!--ROBOTS-->', robots);
  }

  return {
    name: 'agd3-seo',
    transformIndexHtml(html, { server }) {
      return server ? pageHtml(html, '/') : html;
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html'];
        if (index?.type !== 'asset' || typeof index.source !== 'string') {
          this.error('Expected Vite to generate index.html before generating SEO pages.');
        }

        // Share Vite's built assets and keep a single Netlify Forms declaration in index.html.
        const shell = index.source.replace(/<!--\s*Hidden copy of the inquiry form[\s\S]*?<\/form>\s*/, '');
        index.source = pageHtml(index.source, '/');
        for (const path of paths) {
          if (path === '/') continue;
          this.emitFile({ type: 'asset', fileName: path.slice(1) + '/index.html', source: pageHtml(shell, path) });
        }

        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: 'User-agent: *\nAllow: /\n' + (noindex ? '' : '\nSitemap: ' + siteUrl + '/sitemap.xml\n'),
        });
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source:
            '<?xml version="1.0" encoding="UTF-8"?>\n' +
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
            paths.map((path) => '  <url><loc>' + escapeHtml(siteUrl + canonicalPagePath(path)) + '</loc></url>').join('\n') +
            '\n</urlset>\n',
        });
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const siteUrl = (env.VITE_SITE_URL || 'https://agd3corporation.com').replace(/\/+$/, '');
  const noindex = env.VITE_NOINDEX !== 'false';
  return {
    define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl) },
    plugins: [react(), tailwindcss(), seo(siteUrl, noindex)],
  };
});
