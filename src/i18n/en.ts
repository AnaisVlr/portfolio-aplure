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
        label: 'Right now · SaaS company',
        since: 'Since 2024',
        title: 'Product designer and front-end engineer, now product owner too',
        text: "I joined half design, half dev. I quickly realised you can't design a product well if you don't know its users. So I made my place on the product side, and today I also wear the product owner hat.",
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
              'Devs spend <strong>half as much time</strong> on the UI, and no longer write CSS',
          },
        ],
      },
      alsoTitle: 'Also on the drawing board',
      also: [
        {
          title: 'Health · ERIOS project',
          text: 'With Montpellier University Hospital, Dedalus and the University of Montpellier: designing an AI chatbot built into the patient record, to help care teams find the information they need faster.',
        },
        {
          title: 'Agriculture · Bali',
          text: 'A full-stack web app that brings farmers and the government together in one place, to make ordering and shipping fertiliser simpler.',
        },
        {
          title: "National winner, Nuit de l'Info 2022",
          text: "With my team: an online escape game to raise young people's awareness of STIs, and HIV in particular.",
        },
      ],
      note: 'Full case studies: being written',
    },
    ai: {
      title: "Yes, I use AI. <em>Here's how.</em>",
      intro:
        "I work with Claude, connected to my Figma. Not to think for me: to move faster on what doesn't need judgement, and finally finish what I never had time for.",
      exampleTitle: 'A concrete example',
      example:
        "My design system needed proper documentation. I decided what to document and how; Claude helped me format it and cover all the fiddly, precise edge cases I'd been putting off for months.",
      columns: [
        {
          title: 'What I hand over',
          items: [
            'Formatting and documentation',
            'Edge cases and repetitive work',
            'Proofreading and structuring',
          ],
        },
        {
          title: 'What I keep',
          items: ['Listening to your users', 'Decisions and trade-offs', 'Final sign-off'],
        },
        {
          title: 'What you get',
          items: ['More time for what really matters', 'Shorter timelines', 'A fairer price'],
        },
        {
          title: 'My rules',
          items: [
            'I always tell you where AI is involved',
            'No confidential data without your consent',
            "I only use it when it's worth the cost, environmental cost included",
          ],
        },
      ],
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
      },
      hiring: {
        title: 'Hiring?',
        text: 'A great project could also change my plans.',
        cta: 'My LinkedIn',
      },
    },
  },
};
