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
  header: { cta: "Let's talk?" },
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
    sobriety: 'Lean, accessible website: about 230 KB, AA contrast, dark theme available.',
    linkedin: 'LinkedIn',
    copyright: (year: number) => `© Aplure Studio ${year}`,
  },
  home: {
    hero: {
      hello: "Hi, I'm Anaïs!",
      lines: ['I listen', 'I translate', 'I build'],
      lead: 'Product owner, product designer and software engineer, I turn fuzzy needs into digital tools that are useful to people and light on the planet.',
      cta: "Let's talk?",
      photoAlt: 'Portrait of Anaïs Velcker, smiling',
    },
    hats: {
      title: ['Three hats,', 'one single person.'],
      lead: 'Three jobs in one head: nothing gets lost between the idea and the screen.',
      cards: [
        {
          title: 'I listen.',
          role: 'Product',
          text: 'I understand the real need before drawing anything. Then I turn it into priorities, a backlog and a roadmap.',
        },
        {
          title: 'I translate.',
          role: 'Product design · UX/UI',
          text: 'I turn that need into clear journeys and screens. And when the project calls for it, into a design system that holds up.',
        },
        {
          title: 'I build.',
          role: 'Software engineer',
          text: "I code what I design: mostly front end, back end when needed. A full project doesn't scare me.",
        },
      ],
      note: 'I speak designer and I speak dev. Fluently.',
    },
    career: {
      title: 'Young, yes. <em>Beginner, no.</em>',
      lead: 'Not many years on the clock, but already some real projects.',
      current: {
        label: 'Right now · SaaS company',
        since: 'Since 2024',
        title: 'Product designer and front-end engineer, who also became product owner',
        text: "I joined half designer, half developer. I quickly understood that you can't design a good product without knowing its users. So I took my place on the product side, where I now also wear the product owner hat.",
        scale: 'Before → after',
        before: 'Before',
        after: 'After',
        rows: [
          {
            before: 'No designer',
            after: '<strong>Design built into the process</strong>: we design before we code',
          },
          {
            before: '1 application',
            after: '<strong>1 design system</strong> of about 20 components, from Figma to code',
          },
          { before: null, after: 'Used across <strong>4 applications</strong>' },
          {
            before: null,
            after:
              '<strong>Half the time</strong> spent on the interface by developers, who no longer write CSS',
          },
        ],
      },
      alsoTitle: 'Also on the map',
      also: [
        {
          title: 'Healthcare · ERIOS project',
          text: 'With Montpellier University Hospital, Dedalus and the University of Montpellier: designing an AI chatbot built into patient records, to help caregivers find the information they need faster.',
        },
        {
          title: 'Agriculture · Bali',
          text: 'A full-stack web application bringing farmers and the government together in one place, to simplify ordering and shipping fertiliser.',
        },
        {
          title: "National winner of the Nuit de l'Info 2022",
          text: 'With my team: an online escape game raising awareness of STIs among young people, especially HIV.',
        },
        {
          title: 'Speaking · TechPourToutes 2026',
          text: 'I run a workshop to make girls want to work in tech.',
        },
      ],
      note: 'Full case studies: being written',
    },
    ai: {
      title: 'Yes, I use AI. <em>Here is how.</em>',
      intro:
        "I work with Claude, connected to my Figma. Not to think for me: to go faster on what doesn't need judgement, and to finally finish what I never had time for.",
      exampleTitle: 'A concrete example',
      example:
        'My design system needed proper documentation. I decided what to document and how; Claude helped me format it and cover all the precise, tedious edge cases I had been putting off for months.',
      columns: [
        {
          title: 'I hand over',
          items: [
            'Formatting and documentation',
            'Edge cases and repetitive work',
            'Proofreading and structuring',
          ],
        },
        {
          title: 'I keep for myself',
          items: ['Listening to your users', 'Decisions and trade-offs', 'Final approval'],
        },
        {
          title: 'What you gain',
          items: ['More time on what really matters', 'Shorter timelines', 'A fairer price'],
        },
        {
          title: 'My rules',
          items: [
            'I always tell you where AI is involved',
            'No confidential data without your consent',
            "I use it when it's worth its cost, environmental cost included",
          ],
        },
      ],
      label: {
        title: 'Transparency label',
        subtitle: 'for this website',
        rows: [
          { key: 'Design', value: 'me' },
          { key: 'Copy', value: 'my ideas and my voice, refined with Claude' },
          { key: 'Code', value: 'co-written with Claude' },
          { key: 'Weight', value: 'about 230 KB' },
        ],
      },
      note: 'The long version is coming in my worksite notes.',
    },
    offstage: {
      title: 'Off the map.',
      photoAlt: 'Anaïs climbing a rock face',
      intro:
        'People who know me say: determined, curious, creative, caring. People who work with me add: rigorous, committed, enterprising, spontaneous.',
      thingsTitle: "3 things my CV doesn't say",
      things: [
        "<strong>I bring people together.</strong> In my group of friends, I'm the one who spots the events, gets everyone on board, and introduces people who would never have met. At work, I do the same: designers, developers and business around the same table.",
        '<strong>I climb.</strong> Bouldering or crags, whenever I can. In bouldering, a route is called a “problem”. That might explain a few things.',
        "<strong>I have one foot in the UK.</strong> I've travelled there a lot, I feel strangely at home there, and I love its visual identity. Living and working there for a while is part of my plan.",
      ],
      note: 'Otherwise: books, and a list of restaurants to try that never gets shorter.',
      manualTitle: 'My user manual',
      manual: [
        "I ask a lot of questions. That's how I find the real need.",
        'I am meticulous, because I like things done well.',
        'I need meaning. When a project has it, I give it all my energy.',
      ],
      yes: '<strong>Yes</strong> to teams where every discipline counts, design included.',
      no: '<strong>No</strong> to schedules that rely on burning teams out.',
    },
    worksite: {
      title: "This site is under construction. <em>And that's on purpose.</em>",
      lead: "I'm a product owner: I ship small, but well. Here is this page's board.",
      columns: [
        {
          title: 'To do',
          tone: 'rose',
          cards: [
            { text: 'Aplure Studio and its offers' },
            { text: 'Note: “How I really use AI”' },
          ],
        },
        {
          title: 'In progress',
          tone: 'violet',
          cards: [
            { text: 'Case studies (hospital, SaaS company, directory of committed brands)' },
            { text: 'My workshop at TechPourToutes' },
            { text: 'Note: what my workshop taught me about girls and tech' },
          ],
        },
        { title: 'Done', tone: 'green', done: true, cards: [{ text: 'This page' }] },
      ],
      count: (n: number) => `${n} card${n > 1 ? 's' : ''}`,
      doneLabel: 'done',
      note: 'Yes, I keep my own kanban up to date. Occupational hazard.',
    },
    contact: {
      title: 'Shall we work together?',
      lead: "I'm setting up <strong>Aplure Studio</strong>, my product design studio. The first projects are coming soon, and we can already talk about yours.",
      project: {
        title: 'Got a project?',
        audience: 'Non-profit, local authority, purpose-driven organisation, startup…',
        items: [
          '<strong>Framing and steering your product:</strong> needs, priorities, roadmap, follow-up.',
          '<strong>Designing your journeys and screens,</strong> and your design system if your project needs one.',
          '<strong>Building your tool,</strong> front end to back end.',
          '<strong>Or carrying it all,</strong> from idea to launch.',
        ],
        honesty:
          "And if part of it is beyond my skills, I'll tell you, and I know who to point you to.",
        cta: 'Write to me',
        note: "Your idea is fuzzy? Perfect, that's where I start.",
      },
      hiring: {
        title: 'Hiring?',
        text: 'A great team project could also change my plans.',
        cta: 'My LinkedIn',
      },
    },
  },
};
