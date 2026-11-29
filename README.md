# Portfolio — Anaïs Velcker

Portfolio personnel : sobre, accessible (RGAA) et bilingue (FR / EN), construit avec [Astro](https://astro.build).

## Démarrer

```bash
npm install
npm run dev      # http://localhost:4321
```

| Commande          | Rôle                                 |
| ----------------- | ------------------------------------ |
| `npm run build`   | Génère le site statique dans `dist/` |
| `npm run preview` | Sert le build localement             |
| `npm run check`   | Vérifie les types (`astro check`)    |
| `npm run lint`    | ESLint + Stylelint                   |
| `npm run format`  | Formate le code avec Prettier        |

## Conventions

- **Commits** : [convention Angular](https://www.conventionalcommits.org/) (`feat`, `fix`, `docs`, `chore`, `ci`…).
- **Branches** : une branche par sujet (`feat/…`, `fix/…`, `chore/…`), fusionnée par **squash merge**.
  Le titre de la PR devient le message du commit : il est vérifié par la CI.

## Publier un article

1. Copier `src/content/blog/fr/_modele.md` vers `src/content/blog/fr/mon-article.md` (le nom du fichier devient l'URL).
2. Remplir le titre, la description (50 à 160 caractères, utilisée par Google) et la date.
3. Pour une traduction, créer `src/content/blog/en/my-article.md` avec la même `translationKey`.
4. Passer `draft: false` : l'article apparaît sur `/blog/`, dans le flux RSS et dans le sitemap.

Le blog n'est pas indexé tant qu'aucun article n'est publié.

## SEO

- `canonical`, `hreflang` (FR / EN), Open Graph et données structurées JSON-LD (`Person`, `WebSite`, `BlogPosting`).
- `sitemap-index.xml` et `robots.txt` générés au build.
- Image de partage : `public/og.jpg` (régénérer avec `node scripts/generate-og.mjs`).
- L'URL du site se règle via la variable `SITE_URL` (par défaut `https://portfolio-aplure.pages.dev`).

## Déploiement (Cloudflare Workers)

1. Sur [dash.cloudflare.com](https://dash.cloudflare.com) : **Workers & Pages → Create → Import a repository**, choisir ce dépôt. La configuration (nom du Worker, dossier `dist`, aperçus) est dans `wrangler.jsonc`.
2. Réglages de build : framework **Astro**, commande `npm run build`, dossier `dist`, variable `NODE_VERSION=22`.
3. Chaque merge sur `main` est déployé ; chaque PR reçoit une URL d'aperçu.
4. Nom de domaine : **Custom domains → Set up a domain**, puis définir `SITE_URL=https://votre-domaine.fr` dans les variables d'environnement et relancer un déploiement.

## Sobriété

Poids, EcoIndex et empreinte carbone : voir [docs/eco-impact.md](docs/eco-impact.md).
