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
      { label: 'Career', path: '/parcours/' },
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
    copyright: (year: number) => `© Aplure Studio ${year}`,
  },
  careerPage: {
    meta: {
      title: 'My career · Anaïs Velcker',
      description:
        'Engineer by training, product designer and front-end developer: my career step by step, from prep school to Aplure Studio.',
    },
    eyebrow: 'Career',
    title: 'My career, <em>step by step.</em>',
    lead: 'A path a little outside the boxes, and one that suits me: an engineer by training, I found my place where design, product and code meet.',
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
      lead: 'Product owner, product designer and software engineer, I turn fuzzy needs into digital tools that are useful to people and light on the planet.',
      cta: "Let's talk",
      photoAlt: 'Portrait of Anaïs Velcker, smiling',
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
      },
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
    worksite: {
      title: 'This site is under construction. <em>On purpose.</em>',
      lead: "I'm a product owner: I ship small, but well. Here's this page's board.",
      columns: [
        {
          title: 'To do',
          tone: 'rose',
          cards: [
            { text: 'Aplure Studio and its services' },
            { text: 'Note: “How I really use AI”' },
          ],
        },
        {
          title: 'In progress',
          tone: 'violet',
          cards: [
            { text: 'Case studies (hospital, SaaS company, ethical brands directory)' },
            { text: 'Note: looking back on the TechPourToutes day' },
          ],
        },
        { title: 'Done', tone: 'green', done: true, cards: [{ text: 'Landing page' }] },
      ],
      count: (n: number) => `${n} card${n > 1 ? 's' : ''}`,
      doneLabel: 'done',
      note: 'Yes, I update my own kanban. Occupational hazard.',
    },
    contact: {
      title: 'Shall we work together?',
      lead: "I'm setting up <strong>Aplure Studio</strong>, my product design studio. The first projects are coming soon, and we can already talk.",
      project: {
        title: 'Got a project?',
        audience: 'Non-profit, local authority, purpose-driven organisation, startup…',
        items: [
          '<strong>Shape and steer your product:</strong> needs, priorities, roadmap, follow-up.',
          '<strong>Design your flows and screens,</strong> and your design system if your project needs one.',
          '<strong>Build your tool,</strong> front end to back end.',
          '<strong>Or carry it all,</strong> from idea to launch.',
        ],
        honesty: "And if part of it is beyond my skills, I'll tell you.",
        cta: 'Write to me',
        note: "Your idea is fuzzy? Perfect, that's where I start.",
        copy: 'Copy',
        copyLabel: 'Copy the email address',
        copied: 'Address copied',
      },
      hiring: {
        title: 'Hiring?',
        text: 'A great project could also change my plans.',
        availability: 'Availability: 3 months’ notice.',
        cta: 'My LinkedIn',
      },
    },
  },
};
