/** Textes français : source de vérité pour la structure des traductions. */
export const fr = {
  meta: {
    title: 'Anaïs Velcker · Product owner, product designer et développeuse',
    description:
      'Product owner, product designer et ingénieure informatique : je transforme des besoins flous en outils numériques utiles aux gens et sobres pour la planète.',
  },
  a11y: {
    skipLink: 'Aller au contenu',
    home: 'Aplure Studio, accueil',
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
      { label: 'À propos', path: '/parcours/' },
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
    legal: 'Mentions légales',
    accessibility: 'Accessibilité',
    copyright: (year: number) => `© Aplure Studio ${year}`,
  },
  /** Pages « Mentions légales » et « Accessibilité » : sections de texte simple (HTML autorisé). */
  legalPage: {
    meta: {
      title: 'Mentions légales · Anaïs Velcker',
      description:
        'Éditrice, hébergeur et données personnelles du site aplure-studio.com : qui publie le site, où il est hébergé et ce qui est collecté.',
    },
    title: 'Mentions légales',
    sections: [
      {
        title: 'Éditrice du site',
        body: [
          'Le site aplure-studio.com est édité par Anaïs Velcker, à titre personnel.',
          'Contact : {email}',
          'Directrice de la publication : Anaïs Velcker.',
        ],
      },
      {
        title: 'Hébergement',
        body: [
          'Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis. Site : <a href="https://www.cloudflare.com/" hreflang="en">cloudflare.com</a>.',
        ],
      },
      {
        title: 'Données personnelles et cookies',
        body: [
          "Ce site ne dépose aucun cookie, n'utilise aucun outil de mesure d'audience et ne contient aucun formulaire.",
          'Le seul réglage enregistré dans votre navigateur est votre choix de thème (clair ou sombre), qui ne quitte jamais votre appareil.',
          "Comme tout hébergeur, Cloudflare traite des données techniques de connexion (dont l'adresse IP) pour acheminer les pages et protéger le site contre les attaques.",
          "Si vous écrivez par e-mail, votre message sert uniquement à vous répondre. Vous pouvez demander à tout moment l'accès à vos données ou leur suppression à la même adresse.",
        ],
      },
      {
        title: 'Propriété intellectuelle',
        body: [
          "Les textes, photos et illustrations de ce site appartiennent à Anaïs Velcker, sauf mention contraire. Les logos d'outils cités appartiennent à leurs éditeurs respectifs.",
        ],
      },
    ],
  },
  a11yPage: {
    meta: {
      title: 'Accessibilité · Anaïs Velcker',
      description:
        "Engagement d'accessibilité du site aplure-studio.com : référentiel suivi, tests réalisés et moyen de signaler un problème.",
    },
    title: 'Accessibilité',
    sections: [
      {
        title: 'Engagement',
        body: [
          "Ce site est conçu pour être utilisable par tout le monde, quels que soient le matériel, le logiciel ou le handicap. Il suit les règles du RGAA 4.1 (Référentiel général d'amélioration de l'accessibilité), qui reprend les critères WCAG 2.1 de niveau AA.",
        ],
      },
      {
        title: 'État de conformité',
        body: [
          "Ce site n'a pas encore fait l'objet d'un audit RGAA complet réalisé par un organisme externe. Au sens du référentiel, il est donc déclaré <strong>non conforme</strong> tant que cet audit n'a pas eu lieu, même si aucun défaut n'est connu à ce jour.",
        ],
      },
      {
        title: 'Tests réalisés',
        body: [
          'À chaque modification, chaque page est testée automatiquement avec axe-core (WCAG 2.2 niveau AA et bonnes pratiques), en thème clair et sombre, sur mobile et sur ordinateur. Le code HTML est validé automatiquement.',
          "S'y ajoutent des vérifications manuelles : navigation complète au clavier, lien d'évitement vers le contenu, contrastes AA, respect du réglage « réduire les animations » du système.",
          'Technologies utilisées : HTML, CSS, JavaScript (le contenu reste accessible sans JavaScript).',
        ],
      },
      {
        title: 'Signaler un problème',
        body: [
          'Si un contenu vous est inaccessible ou difficile à utiliser, écrivez à {email} en décrivant la page et le problème : je vous répondrai et vous transmettrai le contenu sous une autre forme si besoin.',
        ],
      },
    ],
    updated: 'Page mise à jour le 17 décembre 2026.',
  },
  careerPage: {
    meta: {
      title: 'À propos · Anaïs Velcker',
      description:
        'Qui je suis, comment je travaille et mon parcours étape par étape : ingénieure de formation, product owner, product designer et développeuse front.',
    },
    eyebrow: 'À propos',
    title: "Qui je suis, <em>d'où je viens.</em>",
    lead: "Un parcours un peu hors des cases, et qui me ressemble : ingénieure de formation, j'ai trouvé ma place là où le design, le produit et le code se croisent.",
    timelineTitle: 'Mon parcours, <em>étape par étape.</em>',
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
      lead: 'Je conçois et développe des services web accessibles et sobres, du besoin jusqu’à la mise en ligne. Product owner, product designer et développeuse : une seule personne pour que rien ne se perde en route.',
      cta: 'On en parle ?',
      offersCta: 'Voir ce que je propose',
      photoAlt: "Portrait d'Anaïs Velcker, souriante",
    },
    offers: {
      title: 'Ce que je peux faire <em>pour toi.</em>',
      lead: 'Pour les associations, les TPE, les PME et les structures engagées. Accessibilité (RGAA, DSFR) et sobriété comprises, à chaque fois.',
      families: [
        {
          tone: 'rose',
          title: 'Comprendre',
          offers: [
            {
              title: 'Diagnostic accessibilité et sobriété',
              text: 'Je passe ton site au crible : outils de mesure, navigation au clavier, lecteur d’écran, contrastes, poids des pages. Tu reçois un rapport clair et un plan d’action priorisé.',
            },
            {
              title: 'Ateliers',
              text: 'Cadrage du besoin, co-conception avec tes utilisateurs, priorisation ou sensibilisation à l’accessibilité : je prépare, j’anime et je restitue.',
            },
          ],
        },
        {
          tone: 'violet',
          title: 'Construire',
          offers: [
            {
              title: 'Site ou outil web clé en main',
              text: 'Du cadrage à la mise en ligne : maquettes, développement, tests. Un outil accessible, léger et facile à faire vivre.',
            },
            {
              title: 'Design system',
              text: 'Je fais l’inventaire de l’existant, puis je crée ou je remets en ordre une bibliothèque de composants accessibles, de Figma jusqu’au code, documentée.',
            },
          ],
        },
        {
          tone: 'green',
          title: 'Renforcer',
          offers: [
            {
              title: 'Renfort produit',
              text: 'Je rejoins ton équipe comme product owner, product designer ou développeuse front, quelques jours par semaine ou sur une mission plus longue.',
            },
          ],
        },
      ],
      note: 'Chaque projet est différent : on en parle, et je te fais un devis clair.',
      cta: 'On en parle ?',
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
        link: 'Voir le projet',
      },
      all: 'Tout mon parcours, de la prépa à Aplure',
      allCta: 'Voir le parcours',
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
    contact: {
      title: 'On travaille ensemble ?',
      lead: 'Je lance <strong>Aplure Studio</strong>, mon studio de design produit. Les premières missions arrivent, et on peut déjà en parler.',
      project: {
        title: 'Tu as un projet ?',
        audience: 'Asso, collectivité, structure engagée, startup…',
        items: [
          '<strong>Comprendre :</strong> un diagnostic accessibilité et sobriété, ou un atelier pour cadrer ton besoin.',
          '<strong>Construire :</strong> ton site, ton outil ou ton design system, de l’idée à la mise en ligne.',
          '<strong>Renforcer :</strong> ton équipe, comme product owner, designer ou développeuse front.',
        ],
        honesty: 'Et si une partie dépasse mes compétences, je te le dis.',
        cta: 'Écris-moi',
        note: "Ton idée est floue ? Parfait, c'est là que je commence.",
        copy: 'Copier',
        copyLabel: "Copier l'adresse e-mail",
        copied: 'Adresse copiée',
        copyFailed: "Copie impossible : sélectionnez l'adresse à la main",
      },
      hiring: {
        title: 'Tu recrutes ?',
        text: 'Un beau projet peut aussi me faire changer de plan.',
        availability: 'Disponibilité : 3 mois de préavis.',
        cta: 'Mon LinkedIn',
      },
    },
  },
  eriosPage: {
    meta: {
      title: 'ERIOS, les récits des soignants · Anaïs Velcker',
      description:
        "Étude de cas : le prototype d'un outil de notes médicales avec une IA intégrée, conçu avec Dedalus, le CHU et l'Université de Montpellier.",
    },
    back: 'Mon parcours',
    dates: { from: 'Sept. 2023', to: 'sept. 2024' },
    until: 'à',
    title: 'Faire de la place aux récits des soignants.',
    titleEm: 'Dans un dossier pensé pour les cases à cocher.',
    lead: "Pendant ma dernière année d'école d'ingé, j'ai eu la chance de participer à ERIOS (Espace de Recherche et d'Intégration des Outils numériques en Santé), un consortium entre Dedalus, leader européen des logiciels de santé, le CHU de Montpellier et l'Université de Montpellier. Son but : construire avec les soignants le dossier patient informatisé de demain, en testant les nouveaux outils, dont l'IA, en conditions réelles.",
    tagsLabel: 'Thèmes',
    tags: ['UX/UI design', 'Recherche', 'Santé'],
    problem: {
      title: 'Le constat',
      quote: '« Dans notre métier, on passe notre temps à raconter des histoires. »',
      quoteSource: "Un médecin de l'équipe, le jour où le projet est né",
      text: "Sauf que les logiciels de santé préfèrent des données structurées. Les notes libres n'y ont pas de vraie place : elles s'éparpillent dans le dossier, se recopient d'un écran à l'autre, et on perd du temps à les retrouver. Ce temps passé à documenter pèse lourd dans l'épuisement des soignants, et dans la qualité des soins apportés aux patients.",
      idea: "C'est là que l'idée vient : et si toutes les notes vivaient au même endroit, avec une IA pour aider à les lire ?",
    },
    process: {
      title: 'Les grandes étapes du projet',
      toolLabel: 'Outil',
      steps: [
        {
          title: 'Comprendre',
          text: "Revue de la littérature, analyse des outils existants, échanges avec les soignants de l'équipe. J'y ai appris à faire de la vraie recherche, y compris académique : lire, trier et citer des articles scientifiques.",
          tool: 'Zotero',
        },
        {
          title: 'Explorer',
          text: 'Sketchs, wireframes, plusieurs versions de chaque composant. Pour chaque idée, je note pourquoi on la garde ou pourquoi on la jette.',
          tool: 'Miro',
        },
        {
          title: 'Prototyper',
          text: "Un prototype interactif dans Figma, en atomic design, fidèle au design system de l'éditeur. Les composants qui manquaient, comme ceux du chatbot, je les ai créés.",
          tool: 'Figma',
        },
        {
          title: 'Présenter',
          text: "Des démos devant la R&D, des institutions de santé et des soignants, en français et en anglais. C'est là que le projet a trouvé ses soutiens.",
          tool: 'Canva',
        },
      ],
    },
    result: {
      title: 'Du sketch au prototype',
      sketch: {
        title: '1. Le sketch',
        text: "Sur papier d'abord. Quatre variantes pour placer les trois zones de l'écran, le sommaire, les notes et l'assistant IA, et en discuter avec l'équipe.",
        alt: "Quatre croquis à main levée de l'écran, numérotés de 1 à 4 : chacun place autrement le sommaire, les notes et l'assistant IA.",
      },
      wireframe: {
        title: '2. Le wireframe',
        text: "Dans Figma, en gris : la structure avant le style. On se met d'accord sur l'organisation de l'écran avant de parler couleurs et composants.",
      },
      prototype: {
        title: '3. Le prototype',
        text: "Le design system de l'éditeur, de vraies interactions, des données réalistes. Trois choix font la différence :",
        caption:
          "Écran redessiné pour ce portfolio, avec une patiente et des notes inventées. Les vraies maquettes restent chez Dedalus, et aucune donnée patient n'apparaît ici.",
        points: [
          {
            title: 'Un sommaire qui se lit de deux façons',
            text: 'Par date pour suivre le séjour, par type pour retrouver vite une note précise.',
          },
          {
            title: 'Toutes les notes au même endroit',
            text: "Un repère suit ta lecture et s'anime en même temps que le sommaire. On ne perd jamais sa place.",
          },
          {
            title: 'Un assistant IA juste à côté',
            text: 'Des prompts favoris en un clic : résumer la situation du patient en deux lignes, vulgariser un compte rendu.',
          },
        ],
        note: "Chaque choix s'appuie sur des principes de perception (Gestalt)",
      },
      after: {
        title: 'Et après',
        text: "Le projet a continué après mon départ. Il est à l'origine d'ERIOS Assistant, l'IA générative que le CHU de Montpellier développe et héberge lui-même : les données ne sortent pas de l'hôpital. Elle aide les soignants à structurer leurs notes et à rédiger comptes rendus et courriers. Elle est aujourd'hui en expérimentation, notamment pour les comptes rendus des urgences pédiatriques.",
        link: {
          label: "Lire l'article sur ERIOS Assistant",
          href: 'https://www.chu-montpellier.fr/fr/alliance-sante-ia',
          lang: 'fr',
        },
      },
    },
    learnings: {
      title: "Ce que j'en garde",
      items: [
        {
          title: "La recherche, ça s'apprend.",
          text: "Revue de littérature, articles scientifiques, Zotero : j'ai appris à mener une vraie recherche, y compris académique, et à concevoir à partir de ce qu'elle m'apprend.",
        },
        {
          title: 'Un choix de design, ça se justifie.',
          text: "J'ai appris à m'appuyer sur la Gestalt et la psychologie cognitive pour défendre mes maquettes face aux différentes parties prenantes.",
        },
        {
          title: 'Un prototype se construit comme du code.',
          text: "Composants, variables, interactions : tout se prévoit dès le départ. J'ai recommencé plusieurs fois avant de le comprendre.",
        },
        {
          title: "Le design, c'est là que je veux être.",
          text: "Je venais du développement web. Ce projet m'a fait changer de cap.",
        },
      ],
      note: "C'est pendant ce projet que je suis passée du code au design. Je n'ai pas changé d'avis depuis.",
    },
    contact: {
      title: 'Une idée à faire exister ?',
      titleEm: 'Parlons-en.',
      text: "Comme pour ERIOS, je peux t'aider à passer de l'idée au prototype : comprendre le besoin, explorer des pistes, puis construire quelque chose qu'on peut montrer et tester.",
      write: 'Écris-moi',
      career: 'Voir tout mon parcours',
    },
  },
};

export type Dictionary = typeof fr;
