import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hafidzfatahkj.github.io',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'id', locales: ['id', 'en'] },
  integrations: [
    sitemap({ i18n: { defaultLocale: 'id', locales: { id: 'id', en: 'en' } } }),
  ],
});
