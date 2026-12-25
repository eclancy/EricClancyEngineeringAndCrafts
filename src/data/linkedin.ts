export interface Skill {
  title: string
  mantra: string
}

export interface Job {
  company: string
  role: string
  from: string
  to: string
  summary: string
}

export interface Profile {
  name: string
  headline: string
  summary: string
  skills: Skill[]
  jobs: Job[]
  education: string
  experienceBlurb: string
  linkedinUrl: string
  githubUrl: string
}

// Curated by hand from Eric's own LinkedIn content (pasted directly, never
// scraped — LinkedIn's ToS prohibits automated scraping) and, for the jobs,
// from Eric's own résumé; the current title is newer than the résumé and came from
// Eric in December 2026. Update via the content-updater agent when role/skills change.
export const profile: Profile = {
  name: 'Eric Clancy',
  headline: 'AI Solution Architect & Full Stack Developer',
  summary:
    'AI solution architect and full-stack developer who builds end-to-end with AI ' +
    'as a core part of the workflow, across web apps, games, and the infrastructure ' +
    'that deploys them. Comfortable owning a project from architecture through ' +
    'production.',
  skills: [
    {
      title: 'JavaScript + TypeScript',
      mantra: 'Clean, typed code today saves everyone a headache tomorrow.',
    },
    {
      title: '.NET + C# + Angular',
      mantra: 'Reliable, battle-tested tools for the systems people actually depend on.',
    },
    {
      title: 'React + Vite + Tailwind',
      mantra: "A fast, polished interface makes everyone's day a little easier.",
    },
    {
      title: 'AI-assisted development',
      mantra:
        'Let AI handle the busywork so people can focus on what users actually need.',
    },
    {
      title: 'Agile facilitation',
      mantra:
        'A good meeting is short, has a clear point, and actually changes what happens next.',
    },
    {
      title: 'Team leadership',
      mantra:
        'Growing other developers scales further than any one contribution I could make alone.',
    },
    {
      title: 'Stakeholder comms',
      mantra:
        'Turning engineer-speak into plain English keeps everyone on the same page.',
    },
    {
      title: 'Accessible delivery',
      mantra: "If it doesn't work for everyone, it isn't actually done.",
    },
    {
      title: 'DevOps & delivery',
      mantra: 'Automate the repetitive work, free up time for the important decisions.',
    },
  ],
  // Newest first.
  jobs: [
    {
      company: 'Booz Allen Hamilton',
      role: 'AI Solution Architect, previously Full Stack Developer',
      from: '2021',
      to: 'now',
      summary:
        'Modernizing telehealth tools for the U.S. Department of Veterans Affairs, ' +
        'with React front ends taken from design through to production. I also look ' +
        'after federal accessibility and automated testing standards, and train ' +
        'other developers on both.',
    },
    {
      company: 'EVO Payments',
      role: '.NET Developer',
      from: '2019',
      to: '2021',
      summary:
        'Rewrote a large CRM web application from AngularJS to Angular, and built the ' +
        'customer and management dashboards that went with it.',
    },
    {
      company: 'Tyler Technologies',
      role: 'Full Stack Developer',
      from: '2018',
      to: '2019',
      summary:
        'Built desktop and mobile tools that local governments use to manage city-wide ' +
        'repairs and building projects, and ran the agile ceremonies for two teams.',
    },
    {
      company: 'IBM',
      role: 'Full Stack Developer',
      from: '2015',
      to: '2017',
      summary:
        'Developed web tools that automate license detection. Led UX for the team, ' +
        'interviewing users and steering the design with what they told us.',
    },
  ],
  education: 'B.S. in Computer Science, University of Southern Maine, 2014',
  experienceBlurb:
    '11+ years shipping software across healthcare, payments, local government, ' +
    'and enterprise platforms.',
  linkedinUrl: 'https://www.linkedin.com/in/ericclancy/',
  githubUrl: 'https://github.com/eclancy',
}
