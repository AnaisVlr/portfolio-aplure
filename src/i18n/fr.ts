/** Textes français : source de vérité pour la structure des traductions. */
export const fr = {
  meta: {
    title: 'Anaïs Velcker · Product owner, product designer et développeuse',
    description:
      'Product owner, product designer et ingénieure informatique : je transforme des besoins flous en outils numériques utiles aux gens et sobres pour la planète.',
  },
  a11y: {
    skipLink: 'Aller au contenu',
    home: 'Anaïs Velcker, accueil',
    themeDark: 'Activer le thème sombre',
    themeLight: 'Activer le thème clair',
    newTab: '(nouvel onglet)',
  },
  header: { cta: 'On en parle ?' },
  footer: {
    tagline: 'Je dis non aux projets qui abîment le monde.',
    taglineEm: "Et oui à plein d'autres.",
    sobriety: 'Site sobre et accessible : moins de 1 Mo, contrastes AA, thème sombre disponible.',
    linkedin: 'LinkedIn',
    copyright: (year: number) => `© Aplure Studio ${year}`,
  },
};

export type Dictionary = typeof fr;
