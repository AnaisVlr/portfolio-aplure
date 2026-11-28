// @ts-check
import { defineConfig } from 'astro/config';

// URL publique du site : à remplacer par le nom de domaine définitif.
const site = process.env.SITE_URL ?? 'https://portfolio-aplure.pages.dev';

export default defineConfig({
  site,
  trailingSlash: 'always',
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'always' },
});
