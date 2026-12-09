import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://retro099.github.io',
  base: '/preview-yl8ksvu5',
  integrations: [sitemap({
    filter: (page) => !page.includes('/404') && !page.includes('/advice'),
  })],
  i18n: { locales: ['en','ja','fr'], defaultLocale: 'en', routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false } },
  build: { inlineStylesheets: 'always' },
});
