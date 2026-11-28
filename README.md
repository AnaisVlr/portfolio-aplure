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
