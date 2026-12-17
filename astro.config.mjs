// @ts-check
import { readdirSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// URL publique du site (canonical, hreflang, sitemap, Open Graph). Surchargeable via SITE_URL.
const site = process.env.SITE_URL ?? 'https://aplure-studio.com';

// Vrai dès qu'un article publié (hors modèles « _ ») existe.
const hasPosts = readdirSync('src/content/blog', { recursive: true }).some((file) =>
  /(^|\/)[^_/][^/]*\.mdx?$/.test(String(file)),
);

export default defineConfig({
  site,
  trailingSlash: 'always',
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'always' },
  // CSP générée au build : Astro calcule les empreintes des scripts et styles inline et les écrit
  // dans une balise <meta>. frame-ancestors, ignorée dans une balise meta, est dans public/_headers.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      // Les attributs style="--tilt: …" du collage photo ne peuvent pas être couverts par une empreinte.
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-GB' } },
      // Le blog vide n'est pas indexé tant qu'aucun article n'est publié.
      filter: (page) => !/\/blog\/$/.test(page) || hasPosts,
    }),
  ],
});
