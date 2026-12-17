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
    themeDark: 'Passer en thème sombre',
    themeLight: 'Passer en thème clair',
    newTab: '(nouvel onglet)',
    switchLang: 'English version',
    currentLang: 'Langue actuelle :',
  },
  header: {
    cta: 'On en parle ?',
    navLabel: 'Navigation principale',
    nav: [
      { label: 'Accueil', path: '/' },
      { label: 'Parcours', path: '/parcours/' },
      { label: 'Blog', path: '/blog/' },
    ],
  },
  blog: {
    title: 'Notes de chantier',
    description:
      'Articles sur le product design, le développement sobre et accessible, et la façon de construire des outils numériques utiles.',
    empty: 'Les premières notes arrivent bientôt.',
    published: 'Publié le',
    updated: 'Mis à jour le',
    back: 'Toutes les notes',
  },
  footer: {
    tagline: 'Je dis non aux projets qui abîment le monde.',
    taglineEm: "Et oui à plein d'autres.",
    sobriety: 'Site sobre et accessible : moins de 300 Ko, contrastes AA, thème sombre disponible.',
    linkedin: 'LinkedIn',
    copyright: (year: number) => `© Aplure Studio ${year}`,
  },
  careerPage: {
    meta: {
      title: 'Mon parcours · Anaïs Velcker',
      description:
        'Ingénieure de formation, product designer et développeuse front : mon parcours étape par étape, de la prépa à Aplure Studio.',
    },
    eyebrow: 'Parcours',
    title: 'Mon parcours, <em>étape par étape.</em>',
    lead: "Un parcours un peu hors des cases, et qui me ressemble : ingénieure de formation, j'ai trouvé ma place là où le design, le produit et le code se croisent.",
    listLabel: 'Les étapes de mon parcours, de la plus récente à la plus ancienne',
    until: 'à',
    steps: [
      {
        status: 'next',
        from: 'Bientôt',
        title: 'Designeuse produit freelance',
        org: 'Aplure Studio',
        text: "Pour accompagner les assos, les collectivités et les structures engagées, de l'idée à la mise en ligne.",
        aside: {
          title: 'Pourquoi un studio ?',
          text: "Pour choisir mes projets. Je veux mettre le design et le code au service de structures qui font du bien autour d'elles, et les suivre de l'idée jusqu'à la mise en ligne.",
        },
        cta: { label: 'Lancer un projet ensemble', path: '/#contact' },
        note: "Et la suite ? Elle s'écrit en ce moment.",
      },
      {
        status: 'current',
        from: 'Depuis 2024',
        title: 'Product designer & product owner · Ingénieure front',
        org: 'AB+ Software, PME SaaS · Montpellier',
        text: "Arrivée moitié design, moitié dev. J'y ai mis en place un design system d'environ 20 composants, de Figma jusqu'au code, utilisé sur 4 applications.",
      },
      {
        status: 'past',
        from: 'Sept. 2023',
        to: 'sept. 2024',
        title: 'Designeuse UX/UI',
        org: 'Dedalus × CHU × Université de Montpellier · Projet ERIOS · Contrat de professionnalisation',
        text: "Le prototype d'un outil de notes médicales avec une IA intégrée, et une vraie initiation à la recherche.",
        link: { label: 'Voir le projet', path: '/parcours/erios/' },
      },
      {
        status: 'past',
        from: 'Juin',
        to: 'août 2023',
        title: 'Développeuse full stack',
        org: 'Denpasar, Bali, Indonésie · Stage',
        text: "Une application full stack qui réunit les fermiers et l'État au même endroit, pour simplifier la commande et l'envoi des engrais.",
      },
      {
        status: 'past',
        from: '2022',
        title: 'Lauréate nationale',
        org: "Nuit de l'Info",
        text: 'Avec mon équipe : un escape game en ligne pour sensibiliser les jeunes aux IST, et en particulier au VIH.',
      },
      {
        status: 'past',
        from: '2021',
        to: '2024',
        title: "École d'ingénieurs, spécialité informatique et gestion",
        org: 'Polytech Montpellier',
        text: 'Pour la première fois, presque tous les cours me plaisaient.',
      },
      {
        status: 'past',
        from: '2019',
        to: '2021',
        title: 'Prépa intégrée',
        org: 'Polytech Marseille',
        text: "Après un bac S, une école d'ingé pour garder des portes ouvertes.",
      },
    ],
  },
  home: {
    hero: {
      hello: "Salut, moi c'est Anaïs !",
      lines: ["J'écoute", 'Je traduis', 'Je construis'],
      lead: 'Product owner, product designer et ingénieure informatique, je transforme des besoins flous en outils numériques utiles aux gens et sobres pour la planète.',
      cta: 'On en parle ?',
      photoAlt: "Portrait d'Anaïs Velcker, souriante",
    },
    hats: {
      title: ['Trois casquettes,', 'une seule personne.'],
      lead: "Trois métiers dans une seule tête : rien ne se perd entre l'idée et l'écran.",
      diagram: {
        label:
          'Trois cercles qui se recoupent, Produit, Design et Code, avec moi à leur intersection.',
        me: 'moi',
      },
      hats: [
        {
          circle: 'Produit.',
          title: "J'écoute",
          tone: 'rose',
          text: 'Je comprends le vrai besoin avant de dessiner quoi que ce soit, puis je le transforme en priorités, en backlog et en roadmap.',
        },
        {
          circle: 'Design.',
          title: 'Je traduis',
          tone: 'violet',
          text: 'Je transforme ce besoin en parcours et en écrans clairs. Et quand le projet le justifie, en design system.',
        },
        {
          circle: 'Code.',
          title: 'Je construis',
          tone: 'green',
          text: 'Je code ce que je conçois : le front surtout, le back quand il le faut.',
        },
      ],
      note: 'Je parle designer et je parle dev. Couramment.',
    },
    career: {
      title: 'Jeune, oui. <em>Débutante, non.</em>',
      lead: "Peu d'années au compteur, mais déjà de vrais chantiers.",
      current: {
        label: 'En ce moment · Product designer, ingénieure front et product owner · PME SaaS',
        title:
          "Quand je suis arrivée, il n'y avait aucun designer. Aujourd'hui, le design fait partie du process.",
        text: "Arrivée moitié design, moitié dev, j'ai aussi pris ma place côté produit. On conçoit maintenant avant de coder.",
        figures: [
          { value: '20', label: 'composants dans le design system, de Figma au code' },
          { value: '4', label: "applications qui l'utilisent" },
          {
            value: '÷2',
            valueLabel: 'Divisé par deux :',
            label: "de temps passé sur l'interface par les devs",
          },
        ],
        hatsLabel: 'trois casquettes :',
        hats: ['Design', 'Front', 'Produit'],
      },
      erios: {
        label: 'UX/UI Designer · ERIOS · 2023 → 2024',
        note: 'du papier au prototype',
        title: 'Faire de la place aux récits des soignants',
        text: [
          'CHU de Montpellier × Dedalus × Université de Montpellier.',
          'Un outil de notes médicales avec une IA intégrée.',
        ],
      },
      more: [
        {
          label: 'Agriculture · Bali · 2023',
          title: 'Développeuse full stack',
          text: "Une application qui réunit les fermiers et l'État au même endroit, pour simplifier la commande et l'envoi des engrais.",
        },
        {
          label: "Nuit de l'Info · 2022",
          title: 'Lauréate nationale',
          text: 'Avec mon équipe : un escape game en ligne pour sensibiliser les jeunes aux IST, et en particulier au VIH.',
        },
      ],
    },
    ai: {
      title: "Oui, j'utilise l'IA. Voilà comment.",
      intro:
        "Je travaille avec Claude, branché à mon Figma. Pas pour penser à ma place : pour aller plus vite sur ce qui ne demande pas de jugement, et finir enfin ce que je n'avais jamais le temps de faire.",
      exampleTitle: 'Un exemple concret',
      example:
        "Mon design system avait besoin d'une vraie documentation. J'ai décidé quoi documenter et comment ; Claude m'a aidée à la mettre en forme et à couvrir tous les cas particuliers, précis et pénibles, que je repoussais depuis des mois.",
      steps: [
        {
          who: "L'IA",
          title: 'Je lui confie',
          items: [
            'La mise en forme et la documentation',
            'Les cas particuliers et le travail répétitif',
            'La relecture et la structuration',
          ],
        },
        {
          who: 'Moi',
          title: 'Je garde pour moi',
          items: [
            "L'écoute de tes utilisateurs",
            'Les décisions et les arbitrages',
            'La validation finale',
          ],
        },
        {
          who: 'Toi',
          title: 'Ce que tu y gagnes',
          items: [
            'Plus de temps sur ce qui compte vraiment',
            'Des délais plus courts',
            'Un prix plus juste',
          ],
        },
      ],
      rules: {
        title: 'Mes règles :',
        items: [
          "Je te dis toujours où l'IA intervient",
          'Aucune donnée confidentielle sans ton accord',
          "Je m'en sers quand elle vaut son coût, écologique compris",
        ],
      },
      label: {
        title: 'Fiche transparence',
        subtitle: 'de ce site',
        rows: [
          { key: 'Design', value: 'moi' },
          { key: 'Textes', value: 'mes idées et ma voix, travaillés avec Claude' },
          { key: 'Code', value: 'principalement écrit par Claude' },
          { key: 'Poids', value: 'moins de 300 Ko' },
        ],
      },
      note: 'La version longue arrive dans mes notes de chantier.',
    },
    offstage: {
      title: 'Hors plan.',
      photoAlt: 'Anaïs en train de grimper une falaise',
      intro:
        'Ceux qui me connaissent disent : déterminée, curieuse, créative, bienveillante. Ceux qui bossent avec moi ajoutent : rigoureuse, impliquée, entreprenante, spontanée.',
      thingsTitle: '3 choses que mon CV ne dit pas',
      things: [
        "<strong>Je rassemble.</strong> Dans ma bande, c'est moi qui repère les événements, qui embarque tout le monde, et qui fais se rencontrer des gens qui ne se seraient jamais parlé. Au boulot, je fais pareil : designers, devs et métier autour de la même table.",
        "<strong>Je grimpe.</strong> Du bloc ou de la falaise, dès que je peux. En bloc, une voie s'appelle un « problème ». Ça explique peut-être pas mal de choses.",
        "<strong>J'ai un pied au Royaume-Uni.</strong> J'y ai beaucoup voyagé, je m'y sens étrangement chez moi, et j'adore son identité visuelle. Y vivre et y travailler un temps, c'est dans mon plan.",
      ],
      note: 'Et sinon : des livres, et une liste de restos à tester qui ne raccourcit jamais.',
      manualTitle: "Mon mode d'emploi",
      manual: [
        "Je pose beaucoup de questions. C'est comme ça que je trouve le vrai besoin.",
        "Je suis pointilleuse, parce que j'aime les choses bien faites.",
        "J'ai besoin de sens. Quand un projet en a, j'y mets toute mon énergie.",
      ],
      yes: '<strong>Oui</strong> aux équipes où chaque métier compte, design compris.',
      no: "<strong>Non</strong> aux plannings qui tiennent sur l'épuisement des équipes.",
    },
    worksite: {
      title: "Ce site est en chantier. <em>Et c'est voulu.</em>",
      lead: 'Je suis product owner : je livre petit, mais bien. Voici le tableau de bord de cette page.',
      columns: [
        {
          title: 'À faire',
          tone: 'rose',
          cards: [
            { text: 'Aplure Studio et ses offres' },
            { text: "Note : « Comment j'utilise l'IA, en vrai »" },
          ],
        },
        {
          title: 'En cours',
          tone: 'violet',
          cards: [
            { text: 'Les études de cas (CHU, PME SaaS, répertoire des marques engagées)' },
            { text: 'Note : retour sur la journée TechPourToutes' },
          ],
        },
        { title: 'Livré', tone: 'green', done: true, cards: [{ text: 'Landing page' }] },
      ],
      count: (n: number) => `${n} carte${n > 1 ? 's' : ''}`,
      doneLabel: 'terminé',
      note: 'Oui, je mets à jour mon propre kanban. Déformation professionnelle.',
    },
    contact: {
      title: 'On travaille ensemble ?',
      lead: 'Je prépare <strong>Aplure Studio</strong>, mon studio de design produit. Les premières missions arrivent bientôt, et on peut déjà en parler.',
      project: {
        title: 'Tu as un projet ?',
        audience: 'Asso, collectivité, structure engagée, startup…',
        items: [
          '<strong>Cadrer et piloter ton produit :</strong> besoins, priorités, roadmap, suivi.',
          '<strong>Concevoir tes parcours et tes écrans,</strong> et ton design system si ton projet en a besoin.',
          '<strong>Développer ton outil,</strong> du front au back.',
          "<strong>Ou tout porter,</strong> de l'idée à la mise en ligne.",
        ],
        honesty: 'Et si une partie dépasse mes compétences, je te le dis.',
        cta: 'Écris-moi',
        note: "Ton idée est floue ? Parfait, c'est là que je commence.",
        copy: 'Copier',
        copyLabel: "Copier l'adresse e-mail",
        copied: 'Adresse copiée',
      },
      hiring: {
        title: 'Tu recrutes ?',
        text: 'Un beau projet peut aussi me faire changer de plan.',
        availability: 'Disponibilité : 3 mois de préavis.',
        cta: 'Mon LinkedIn',
      },
    },
  },
};

export type Dictionary = typeof fr;
