import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL, BASE_PATH } from './src/config';
import { legalPlaceholders } from './src/plugins/legal-placeholders';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  markdown: { smartypants: false, remarkPlugins: [legalPlaceholders] },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404') && !page.endsWith('/404.html'),
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', pt: 'pt-BR' } },
    }),
  ],
});
