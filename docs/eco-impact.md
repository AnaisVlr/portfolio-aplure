# Impact et poids du site

Mesures du 28/11/2026 sur la page d'accueil (`/`), après build de production.

## Poids transféré

| Ressource                           | Poids (compressé)                                     |
| ----------------------------------- | ----------------------------------------------------- |
| HTML + CSS + JS (inline, Brotli)    | 10 Ko                                                 |
| Polices (4 fichiers WOFF2)          | 175 Ko                                                |
| Image eucalyptus (WebP, responsive) | 19 à 46 Ko                                            |
| **Total**                           | **≈ 204 Ko (écran standard) à 231 Ko (écran Retina)** |

- **6 requêtes**, aucune ressource tierce (pas de traqueur, pas de CDN de polices, pas de cookie).
- JavaScript : environ 1 Ko (bascule de thème), inclus dans le HTML.
- Visites suivantes : polices et image servies depuis le cache (`public/_headers`), seul le HTML (~10 Ko) est retéléchargé.

## Indicateurs

| Indicateur                              | Valeur                                                              |
| --------------------------------------- | ------------------------------------------------------------------- |
| EcoIndex (368 éléments DOM, 6 requêtes) | **80 / 100 (A)** · 1,4 g eq. CO₂ · 2,1 cl d'eau                     |
| Sustainable Web Design v4 (CO2.js)      | **≈ 0,03 g eq. CO₂ par visite**                                     |
| Lighthouse (mobile simulé)              | Performance 99 · Accessibilité 100 · Bonnes pratiques 100 · SEO 100 |
| axe-core (WCAG 2.2 AA)                  | 0 erreur, en clair et en sombre, sur mobile et desktop              |

Pour comparaison, une page web médiane pèse environ 2,3 Mo (HTTP Archive, 2025) : ce site est **environ 10 fois plus léger**.

## Choix qui allègent le site

- **Zéro framework JavaScript** côté navigateur : Astro génère du HTML statique.
- **Polices auto-hébergées et allégées** (`scripts/build-fonts.sh`) : sous-ensemble latin, axes variables figés (Fraunces `SOFT=0`, `WONK=1`), graisses limitées. 392 Ko → 175 Ko.
- **Image décorative** détourée puis servie en WebP à la bonne taille selon l'écran (11 à 46 Ko au lieu d'un PNG de 1,3 Mo).
- **CSS inline** et limité à la page : aucune requête bloquante supplémentaire.
- **Hébergement statique** sur Cloudflare Pages : pas de serveur applicatif ni de base de données.

## Pistes pour aller plus loin

- Les polices représentent 86 % du poids : supprimer Fraunces italique (63 Ko) ou Caveat (36 Ko) ferait baisser le total de 15 à 30 %, au prix d'un écart avec la maquette.
- Les photos à venir (portrait, falaise) devront rester sous 40 Ko chacune (WebP/AVIF, noir et blanc).

## Refaire les mesures

```bash
npm run build
npm run test:lighthouse   # scores et budget (≤ 350 Ko, ≤ 15 requêtes)
```

EcoIndex : extension [GreenIT-Analysis](https://github.com/cnumr/GreenIT-Analysis) ou [ecoindex.fr](https://www.ecoindex.fr/) une fois le site en ligne.
