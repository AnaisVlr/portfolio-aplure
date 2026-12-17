import type { Dictionary } from './fr';

export const en: Dictionary = {
  meta: {
    title: 'Anaïs Velcker · Product owner, product designer and developer',
    description:
      'Product owner, product designer and software engineer: I turn fuzzy needs into digital tools that are useful to people and light on the planet.',
  },
  a11y: {
    skipLink: 'Skip to content',
    home: 'Anaïs Velcker, home',
    themeDark: 'Switch to dark theme',
    themeLight: 'Switch to light theme',
    newTab: '(new tab)',
    switchLang: 'Version française',
    currentLang: 'Current language:',
  },
  header: {
    cta: "Let's talk",
    navLabel: 'Main navigation',
    nav: [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/parcours/' },
      { label: 'Blog', path: '/blog/' },
    ],
  },
  blog: {
    title: 'Worksite notes',
    description:
      'Articles about product design, lean and accessible development, and how to build useful digital tools.',
    empty: 'The first notes are coming soon.',
    published: 'Published on',
    updated: 'Updated on',
    back: 'All notes',
  },
  footer: {
    tagline: 'I say no to projects that harm the world.',
    taglineEm: 'And yes to plenty of others.',
    sobriety: 'Lightweight, accessible site: under 300 KB, AA contrast, dark mode available.',
    linkedin: 'LinkedIn',
    legal: 'Legal notice',
    accessibility: 'Accessibility',
    copyright: (year: number) => `© Aplure Studio ${year}`,
  },
  legalPage: {
    meta: {
      title: 'Legal notice · Anaïs Velcker',
      description:
        'Publisher, host and personal data of aplure-studio.com: who publishes the site, where it is hosted and what is collected.',
    },
    title: 'Legal notice',
    sections: [
      {
        title: 'Publisher',
        body: [
          'aplure-studio.com is published by Anaïs Velcker, as an individual.',
          'Contact: {email}',
          'Publication director: Anaïs Velcker.',
        ],
      },
      {
        title: 'Hosting',
        body: [
          'Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, United States. Website: <a href="https://www.cloudflare.com/">cloudflare.com</a>.',
        ],
      },
      {
        title: 'Personal data and cookies',
        body: [
          'This site sets no cookies, uses no audience measurement tool and has no forms.',
          'The only setting stored in your browser is your theme choice (light or dark), which never leaves your device.',
          'Like any host, Cloudflare processes technical connection data (including IP addresses) to deliver pages and protect the site from attacks.',
          'If you write by email, your message is only used to reply to you. You can ask for access to your data or its deletion at any time at the same address.',
        ],
      },
      {
        title: 'Intellectual property',
        body: [
          'Texts, photos and illustrations on this site belong to Anaïs Velcker unless stated otherwise. Logos of the tools mentioned belong to their respective owners.',
        ],
      },
    ],
  },
  a11yPage: {
    meta: {
      title: 'Accessibility · Anaïs Velcker',
      description:
        'Accessibility commitment of aplure-studio.com: the standard followed, the tests run and how to report a problem.',
    },
    title: 'Accessibility',
    sections: [
      {
        title: 'Commitment',
        body: [
          'This site is designed to be usable by everyone, whatever their device, software or disability. It follows the French RGAA 4.1 accessibility standard, based on WCAG 2.1 level AA.',
        ],
      },
      {
        title: 'Compliance status',
        body: [
          'This site has not yet been through a full RGAA audit by an external body. Under the standard, it is therefore declared <strong>non-compliant</strong> until that audit takes place, even though no defect is currently known.',
        ],
      },
      {
        title: 'Tests',
        body: [
          'On every change, each page is tested automatically with axe-core (WCAG 2.2 level AA and best practices), in light and dark themes, on mobile and desktop. The HTML is validated automatically.',
          'Manual checks are added on top: full keyboard navigation, a skip link to the content, AA contrast, and respect for the system “reduce motion” setting.',
          'Technologies used: HTML, CSS, JavaScript (content stays available without JavaScript).',
        ],
      },
      {
        title: 'Report a problem',
        body: [
          'If some content is inaccessible or hard to use, write to {email} describing the page and the problem: I will reply and send you the content in another format if needed.',
        ],
      },
    ],
    updated: 'Page updated on 17 December 2026.',
  },
  careerPage: {
    meta: {
      title: 'About · Anaïs Velcker',
      description:
        'Who I am, how I work and my career step by step: engineer by training, product owner, product designer and front-end developer.',
    },
    eyebrow: 'About',
    title: 'Who I am, <em>where I come from.</em>',
    lead: 'A path a little outside the boxes, and one that suits me: an engineer by training, I found my place where design, product and code meet.',
    timelineTitle: 'My career, <em>step by step.</em>',
    offstage: {
      title: 'Off the plan.',
      photoAlt: 'Anaïs climbing a rock face',
      intro:
        'People who know me say: determined, curious, creative, caring. People who work with me add: rigorous, committed, entrepreneurial, spontaneous.',
      thingsTitle: "3 things my CV doesn't say",
      things: [
        "<strong>I bring people together.</strong> In my group of friends, I'm the one who spots the events, gets everyone on board, and introduces people who'd never have met otherwise. At work, I do the same: designers, devs and business teams around the same table.",
        '<strong>I climb.</strong> Bouldering or outdoor routes, whenever I can. In bouldering, a route is called a “problem”. That might explain a lot.',
        "<strong>I have one foot in the UK.</strong> I've travelled there a lot, I feel strangely at home there, and I love its visual identity. Living and working there for a while is part of my plan.",
      ],
      note: 'Otherwise: books, and a list of restaurants to try that never gets shorter.',
      manualTitle: 'My user manual',
      manual: [
        "I ask a lot of questions. That's how I find the real need.",
        "I'm a stickler for detail, because I like things done well.",
        'I need meaning. When a project has it, I put all my energy into it.',
      ],
      yes: '<strong>Yes</strong> to teams where every role counts, design included.',
      no: '<strong>No</strong> to schedules that run on burnt-out teams.',
    },
    listLabel: 'The steps of my career, from the most recent to the oldest',
    until: 'to',
    steps: [
      {
        status: 'next',
        from: 'Coming soon',
        title: 'Freelance product designer',
        org: 'Aplure Studio',
        text: 'To support non-profits, local authorities and committed organisations, from the first idea to going live.',
        aside: {
          title: 'Why a studio?',
          text: 'To choose my projects. I want to put design and code at the service of organisations that do good around them, and follow them from the idea all the way to launch.',
        },
        cta: { label: "Let's start a project", path: '/#contact' },
        note: "What's next? It's being written right now.",
      },
      {
        status: 'current',
        from: 'Since 2024',
        title: 'Product designer & product owner · Front-end engineer',
        org: 'AB+ Software, SaaS SME · Montpellier',
        text: 'I joined half designer, half developer. I set up a design system of about 20 components, from Figma to code, used across 4 applications.',
      },
      {
        status: 'past',
        from: 'Sept. 2023',
        to: 'Sept. 2024',
        title: 'UX/UI designer',
        org: 'Dedalus × CHU × University of Montpellier · ERIOS project · Work-study contract',
        text: 'The prototype of a medical notes tool with built-in AI, and a real introduction to research.',
        link: { label: 'See the project', path: '/parcours/erios/' },
      },
      {
        status: 'past',
        from: 'June',
        to: 'Aug. 2023',
        title: 'Full stack developer',
        org: 'Denpasar, Bali, Indonesia · Internship',
        text: 'A full stack application that brings farmers and the government together in one place, to simplify ordering and shipping fertiliser.',
      },
      {
        status: 'past',
        from: '2022',
        title: 'National winner',
        org: "Nuit de l'Info",
        text: 'With my team: an online escape game to raise awareness of STIs among young people, HIV in particular.',
      },
      {
        status: 'past',
        from: '2021',
        to: '2024',
        title: 'Engineering school, computer science and management',
        org: 'Polytech Montpellier',
        text: 'For the first time, I enjoyed almost every class.',
      },
      {
        status: 'past',
        from: '2019',
        to: '2021',
        title: 'Integrated prep school',
        org: 'Polytech Marseille',
        text: 'After a science baccalaureate, an engineering school to keep my options open.',
      },
    ],
  },
  home: {
    hero: {
      hello: "Hi, I'm Anaïs!",
      lines: ['I listen', 'I translate', 'I build'],
      lead: 'I design and build accessible, lightweight web services, from the first need to launch. Product owner, product designer and developer: one person, so nothing gets lost along the way.',
      cta: "Let's talk",
      offersCta: 'See what I offer',
      photoAlt: 'Portrait of Anaïs Velcker, smiling',
    },
    offers: {
      title: 'What I can do <em>for you.</em>',
      lead: 'For non-profits, small businesses and purpose-driven organisations. Accessibility (RGAA, DSFR) and sobriety included, every time.',
      families: [
        {
          tone: 'rose',
          title: 'Understand',
          offers: [
            {
              title: 'Accessibility and sobriety review',
              text: 'I put your site through its paces: measurement tools, keyboard navigation, screen reader, contrast, page weight. You get a clear report and a prioritised action plan.',
            },
            {
              title: 'Workshops',
              text: 'Scoping the need, co-design with your users, prioritisation or accessibility awareness: I prepare, facilitate and report back.',
            },
          ],
        },
        {
          tone: 'violet',
          title: 'Build',
          offers: [
            {
              title: 'Turnkey website or web tool',
              text: 'From scoping to launch: mockups, development, testing. An accessible, lightweight tool that is easy to keep alive.',
            },
            {
              title: 'Design system',
              text: 'I take stock of what exists, then create or tidy up a library of accessible components, from Figma to code, fully documented.',
            },
          ],
        },
        {
          tone: 'green',
          title: 'Reinforce',
          offers: [
            {
              title: 'Product reinforcement',
              text: 'I join your team as product owner, product designer or front-end developer, a few days a week or on a longer assignment.',
            },
          ],
        },
      ],
      note: "Every project is different: let's talk, and I'll send you a clear quote.",
      cta: "Let's talk",
    },
    hats: {
      title: ['Three hats,', 'one person.'],
      lead: 'Three jobs in one head: nothing gets lost between the idea and the screen.',
      diagram: {
        label: 'Three overlapping circles, Product, Design and Code, with me where they meet.',
        me: 'me',
      },
      hats: [
        {
          circle: 'Product.',
          title: 'I listen',
          tone: 'rose',
          text: 'I get to the real need before drawing anything, then turn it into priorities, a backlog and a roadmap.',
        },
        {
          circle: 'Design.',
          title: 'I translate',
          tone: 'violet',
          text: 'I turn that need into clear flows and screens. And when the project calls for it, into a design system.',
        },
        {
          circle: 'Code.',
          title: 'I build',
          tone: 'green',
          text: 'I code what I design: mostly front end, back end when needed.',
        },
      ],
      note: 'I speak designer and I speak dev. Fluently.',
    },
    career: {
      title: 'Young, yes. <em>Beginner, no.</em>',
      lead: 'Not many years on the clock, but real projects already.',
      current: {
        label: 'Right now · Product designer, front-end engineer and product owner · SaaS company',
        title: 'When I arrived, there was no designer. Today, design is part of the process.',
        text: 'I joined half design, half dev, and made my place on the product side too. We now design before we code.',
        figures: [
          { value: '20', label: 'components in the design system, from Figma to code' },
          { value: '4', label: 'applications using it' },
          {
            value: '÷2',
            valueLabel: 'Halved:',
            label: 'time devs spend on the UI',
          },
        ],
        hatsLabel: 'three hats:',
        hats: ['Design', 'Front end', 'Product'],
      },
      erios: {
        label: 'UX/UI Designer · ERIOS · 2023 → 2024',
        note: 'from paper to prototype',
        title: "Making room for care teams' stories",
        text: [
          'Montpellier University Hospital × Dedalus × University of Montpellier.',
          'A medical notes tool with built-in AI.',
        ],
        link: 'See the project',
      },
      all: 'My whole career, from prep school to Aplure',
      allCta: 'See my career',
      more: [
        {
          label: 'Agriculture · Bali · 2023',
          title: 'Full-stack developer',
          text: 'An app that brings farmers and the government together in one place, to make ordering and shipping fertiliser simpler.',
        },
        {
          label: "Nuit de l'Info · 2022",
          title: 'National winner',
          text: "With my team: an online escape game to raise young people's awareness of STIs, and HIV in particular.",
        },
      ],
    },
    ai: {
      title: "Yes, I use AI. Here's how.",
      intro:
        "I work with Claude, connected to my Figma. Not to think for me: to move faster on what doesn't need judgement, and finally finish what I never had time for.",
      exampleTitle: 'A concrete example',
      example:
        "My design system needed proper documentation. I decided what to document and how; Claude helped me format it and cover all the fiddly, precise edge cases I'd been putting off for months.",
      steps: [
        {
          who: 'AI',
          title: 'What I hand over',
          items: [
            'Formatting and documentation',
            'Edge cases and repetitive work',
            'Proofreading and structuring',
          ],
        },
        {
          who: 'Me',
          title: 'What I keep',
          items: ['Listening to your users', 'Decisions and trade-offs', 'Final sign-off'],
        },
        {
          who: 'You',
          title: 'What you get',
          items: ['More time for what really matters', 'Shorter timelines', 'A fairer price'],
        },
      ],
      rules: {
        title: 'My rules:',
        items: [
          'I always tell you where AI is involved',
          'No confidential data without your consent',
          "I only use it when it's worth the cost, environmental cost included",
        ],
      },
      label: {
        title: 'Transparency label',
        subtitle: 'for this site',
        rows: [
          { key: 'Design', value: 'me' },
          { key: 'Copy', value: 'my ideas and my voice, refined with Claude' },
          { key: 'Code', value: 'mostly written by Claude' },
          { key: 'Weight', value: 'under 300 KB' },
        ],
      },
      note: 'The long version is coming in my build notes.',
    },
    contact: {
      title: 'Shall we work together?',
      lead: "I'm launching <strong>Aplure Studio</strong>, my product design studio. The first projects are on their way, and we can already talk.",
      project: {
        title: 'Got a project?',
        audience: 'Non-profit, local authority, purpose-driven organisation, startup…',
        items: [
          '<strong>Understand:</strong> an accessibility and sobriety review, or a workshop to scope your need.',
          '<strong>Build:</strong> your website, your tool or your design system, from idea to launch.',
          '<strong>Reinforce:</strong> your team, as product owner, designer or front-end developer.',
        ],
        honesty: "And if part of it is beyond my skills, I'll tell you.",
        cta: 'Write to me',
        note: "Your idea is fuzzy? Perfect, that's where I start.",
        copy: 'Copy',
        copyLabel: 'Copy the email address',
        copied: 'Address copied',
        copyFailed: 'Copy failed: please select the address manually',
      },
      hiring: {
        title: 'Hiring?',
        text: 'A great project could also change my plans.',
        availability: 'Availability: 3 months’ notice.',
        cta: 'My LinkedIn',
      },
    },
  },
  eriosPage: {
    meta: {
      title: "ERIOS, caregivers' stories · Anaïs Velcker",
      description:
        'Case study: the prototype of a medical notes tool with built-in AI, designed with Dedalus, Montpellier University Hospital and the University of Montpellier.',
    },
    back: 'My career',
    dates: { from: 'Sept. 2023', to: 'Sept. 2024' },
    until: 'to',
    title: "Making room for caregivers' stories.",
    titleEm: 'In a patient record built for checkboxes.',
    lead: "During my final year of engineering school, I was lucky enough to take part in ERIOS (a research and integration space for digital health tools), a consortium between Dedalus, a European leader in healthcare software, Montpellier University Hospital and the University of Montpellier. Its goal: build tomorrow's electronic patient record together with caregivers, by testing new tools, AI included, in real conditions.",
    tagsLabel: 'Topics',
    tags: ['UX/UI design', 'Research', 'Health'],
    problem: {
      title: 'The starting point',
      quote: '“In our job, we spend our time telling stories.”',
      quoteSource: 'A doctor on the team, the day the project was born',
      text: "Except healthcare software prefers structured data. Free-text notes have no real place there: they get scattered across the record, copied from one screen to another, and finding them takes time. That time spent documenting weighs heavily on caregivers' exhaustion, and on the quality of the care patients receive.",
      idea: 'That is where the idea came from: what if all the notes lived in one place, with an AI to help read them?',
    },
    process: {
      title: 'The main stages of the project',
      toolLabel: 'Tool',
      steps: [
        {
          title: 'Understand',
          text: 'Literature review, analysis of existing tools, conversations with the caregivers on the team. I learned to do real research, academic research included: reading, sorting and citing scientific papers.',
          tool: 'Zotero',
        },
        {
          title: 'Explore',
          text: 'Sketches, wireframes, several versions of each component. For every idea, I write down why we keep it or why we drop it.',
          tool: 'Miro',
        },
        {
          title: 'Prototype',
          text: "An interactive prototype in Figma, built with atomic design and faithful to the vendor's design system. The missing components, like the chatbot ones, I created myself.",
          tool: 'Figma',
        },
        {
          title: 'Present',
          text: 'Demos for R&D, healthcare institutions and caregivers, in French and in English. That is where the project found its supporters.',
          tool: 'Canva',
        },
      ],
    },
    result: {
      title: 'From sketch to prototype',
      sketch: {
        title: '1. The sketch',
        text: 'On paper first. Four variants to place the three areas of the screen, the summary, the notes and the AI assistant, and discuss them with the team.',
        alt: 'Four hand-drawn sketches of the screen, numbered 1 to 4: each one places the summary, the notes and the AI assistant differently.',
      },
      wireframe: {
        title: '2. The wireframe',
        text: 'In Figma, in grey: structure before style. We agree on how the screen is organised before talking about colours and components.',
      },
      prototype: {
        title: '3. The prototype',
        text: "The vendor's design system, real interactions, realistic data. Three choices make the difference:",
        caption:
          'Screen redrawn for this portfolio, with a made-up patient and notes. The real mockups stay at Dedalus, and no patient data appears here.',
        points: [
          {
            title: 'A summary you can read two ways',
            text: 'By date to follow the stay, by type to quickly find a specific note.',
          },
          {
            title: 'All the notes in one place',
            text: 'A marker follows your reading and moves along with the summary. You never lose your place.',
          },
          {
            title: 'An AI assistant right next to them',
            text: "Favourite prompts in one click: sum up the patient's situation in two lines, explain a report in plain words.",
          },
        ],
        note: 'Every choice relies on principles of perception (Gestalt)',
      },
      after: {
        title: 'What came next',
        text: 'The project carried on after I left. It led to ERIOS Assistant, the generative AI that Montpellier University Hospital develops and hosts itself: the data never leaves the hospital. It helps caregivers structure their notes and write reports and letters. It is now being trialled, notably for paediatric emergency reports.',
        link: {
          label: 'Read the article about ERIOS Assistant (in French)',
          href: 'https://www.chu-montpellier.fr/fr/alliance-sante-ia',
          lang: 'fr',
        },
      },
    },
    learnings: {
      title: 'What I take away',
      items: [
        {
          title: 'Research is a skill you learn.',
          text: 'Literature review, scientific papers, Zotero: I learned to carry out real research, academic research included, and to design from what it teaches me.',
        },
        {
          title: 'A design choice has to be justified.',
          text: 'I learned to rely on Gestalt and cognitive psychology to defend my mockups in front of the different stakeholders.',
        },
        {
          title: 'A prototype is built like code.',
          text: 'Components, variables, interactions: everything is planned from the start. I started over several times before I understood it.',
        },
        {
          title: 'Design is where I want to be.',
          text: 'I came from web development. This project made me change course.',
        },
      ],
      note: "It was during this project that I moved from code to design. I haven't changed my mind since.",
    },
    contact: {
      title: 'An idea you want to bring to life?',
      titleEm: "Let's talk.",
      text: 'Just like with ERIOS, I can help you go from idea to prototype: understand the need, explore options, then build something you can show and test.',
      write: 'Write to me',
      career: 'See my whole career',
    },
  },
};
