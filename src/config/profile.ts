/**
 * Everything shown on the profile card that isn't live GitHub data.
 * Edit this file to change texts or technologies; the layout adapts on its own.
 */
export const profile = {
  username: 'kev289',
  name: 'Kevin Uribe',
  windowTitle: '~/kev - zsh',
  subtitle: 'Software Engineer · Medellin · Colombia',
  tagline: 'Full-Stack Developer & Automation',

  about: {
    headline: [
      'I build end-to-end web apps and automate',
      'the work nobody should do twice.',
    ],
    // Each bullet is a list of lines; lines after the first are indented.
    bullets: [
      ['Full-Stack: from UI to APIs and databases.'],
      ['Automation: workflows with n8n, Power', 'Automate and Copilot Studio agents.'],
      ['Connecting systems, AI and business', 'processes into clean, scalable solutions.'],
    ],
  },

  techStack: [
    { title: 'Frontend Development', items: ['TypeScript', 'React', 'Next.js', 'Astro', 'Tailwind CSS'] },
    { title: 'Backend & Databases', items: ['Node.js', 'Python', 'Nest.js', 'PostgreSQL', 'MongoDB'] },
    { title: 'Tools & DevOps', items: ['Docker', 'Azure', 'Vercel'] },
    { title: 'Automation & AI', items: ['n8n', 'Power Automate', 'Copilot Studio', 'PCF'] },
  ],

  footer: { prompt: 'kev289@github:~$', command: 'exit 0' },
};

export type Profile = typeof profile;
