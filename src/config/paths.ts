export const paths = {
  home: {
    getHref: () => '/',
  },
  telemetry: {
    getHref: () => '/#telemetry',
  },
  stack: {
    getHref: () => '/#stack',
  },
  experience: {
    getHref: () => '/#timeline',
  },
  timeline: {
    getHref: () => '/#timeline',
  },
  skills: {
    getHref: () => '/#architecture',
  },
  architecture: {
    getHref: () => '/#architecture',
  },
  contact: {
    getHref: () => '/#connect',
  },
  connect: {
    getHref: () => '/#connect',
  },
  social: {
    github: 'https://github.com/l3-h6',
    linkedin: 'https://www.linkedin.com/in/lordhendrix40',
    email: 'pratikneupane@proton.me',
  },
} as const;
