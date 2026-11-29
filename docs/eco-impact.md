# Impact et poids du site

Mesures du 29/11/2026 sur la page d'accueil (`/`), build de production, après l'ajout des photos.

## Poids transféré

| Ressource                                  | Poids (compressé)                                                          |
| ------------------------------------------ | -------------------------------------------------------------------------- |
| HTML + CSS + JS (inline, Brotli)           | 11 Ko                                                                      |
| Polices (4 fichiers WOFF2)                 | 175 Ko                                                                     |
| Portrait (AVIF, taille adaptée à l'écran)  | 8 à 30 Ko                                                                  |
| Photo d'escalade (AVIF, chargée au besoin) | 18 à 74 Ko                                                                 |
| **Total**                                  | **≈ 215 Ko (mobile, au chargement) à 290 Ko (écran Retina, page entière)** |

- **7 requêtes**, aucune ressource tierce (pas de traqueur, pas de CDN de polices, pas de cookie).
- JavaScript : environ 1 Ko (bascule de thème), inclus dans le HTML.
- Visites suivantes : polices et images servies depuis le cache (`public/_headers`), seul le HTML (~11 Ko) est retéléchargé.

## Indicateurs

| Indicateur                              | Valeur                                                              |
| --------------------------------------- | ------------------------------------------------------------------- |
| EcoIndex (373 éléments DOM, 7 requêtes) | **80 / 100 (limite A/B)** · 1,4 g eq. CO₂ · 2,1 cl d'eau            |
| Sustainable Web Design v4 (CO2.js)      | **0,03 à 0,04 g eq. CO₂ par visite**                                |
| Lighthouse (mobile simulé)              | Performance 99 · Accessibilité 100 · Bonnes pratiques 100 · SEO 100 |
| axe-core (WCAG 2.2 AA)                  | 0 erreur, en clair et en sombre, sur mobile et desktop              |

Pour comparaison, une page web médiane pèse environ 2,3 Mo (HTTP Archive, 2025) : ce site est **environ 8 à 10 fois plus léger**.

## Choix qui allègent le site

- **Zéro framework JavaScript** côté navigateur : Astro génère du HTML statique.
- **Polices auto-hébergées et allégées** (`scripts/build-fonts.sh`) : sous-ensemble latin, axes variables figés (Fraunces `SOFT=0`, `WONK=1`), graisses limitées. 392 Ko → 175 Ko.
- **Photos en AVIF** (WebP en secours), à la bonne taille selon l'écran : 8 à 74 Ko au lieu de 0,3 à 0,8 Mo pour les originaux.
- **CSS inline** et limité à la page : aucune requête bloquante supplémentaire.
- **Hébergement statique** sur Cloudflare Workers (fichiers statiques) : pas de serveur applicatif ni de base de données.

## Pistes pour aller plus loin

- Les polices représentent 60 à 80 % du poids : supprimer Fraunces italique (63 Ko) ou Caveat (36 Ko) ferait baisser le total de 15 à 30 %, au prix d'un écart avec la maquette.
- Toute nouvelle photo : passer par `<Picture>` (AVIF + WebP) comme dans `PhotoCollage.astro`.

## Refaire les mesures

```bash
npm run build
npm run test:lighthouse   # scores et budget (≤ 350 Ko, ≤ 15 requêtes)
```

EcoIndex : extension [GreenIT-Analysis](https://github.com/cnumr/GreenIT-Analysis) ou [ecoindex.fr](https://www.ecoindex.fr/) une fois le site en ligne.
