export interface YearMonth {
  year: number
  /** 1-based month (1 = January). */
  month: number
}

export interface EmploymentPeriod {
  start: YearMonth
  /** `null` means the role is ongoing. */
  end: YearMonth | null
}

export interface ExperienceEntry {
  id: string
  title: string
  company?: string
  companyUrl?: string
  client?: string
  clientUrl?: string
  stack?: readonly string[]
  focus?: string
  summary?: string
  about?: { work: string; detail: string }
  location?: string
  period?: EmploymentPeriod
  responsibilities: readonly string[]
}

export const experience: readonly ExperienceEntry[] = [
  {
    id: 'zendev-ica-gruppen',
    title: 'Senior Software Engineer',
    company: 'Zendev',
    companyUrl: 'https://zendev.se',
    client: 'ICA Gruppen',
    clientUrl: 'https://www.ica.se',
    stack: ['Vue 3', 'TypeScript', 'OAuth2', 'Oracle Cloud', 'Java microservices'],
    focus: 'Master Data Retail Team | Legacy app migrations | Search & filter components',
    summary: 'migrating legacy retail applications to a modern tech stack',
    about: {
      work: 'I work across the stack',
      detail:
        'modernizing legacy retail applications with Vue 3, TypeScript, Java microservices, and Oracle Cloud.',
    },
    location: 'Remote — Master Data Retail Team',
    period: { start: { year: 2026, month: 6 }, end: null },
    responsibilities: [
      'Migrating core legacy applications to a modern tech stack',
      'Designing and implementing store orderable item search and filter components',
      'Setting up OAuth2 authentication flows integrated with Oracle Cloud',
      'Collaborating across full-stack architecture with hands-on exposure to Java microservices',
    ],
  },
  {
    id: 'superthread',
    title: 'Lead Frontend Engineer',
    company: 'Superthread',
    location: 'Remote / London, UK',
    period: { start: { year: 2020, month: 9 }, end: { year: 2026, month: 6 } },
    responsibilities: [
      'Led a team of 10 engineers delivering a complex real-time collaboration platform, driving consistent improvements across performance, UX, and developer velocity',
      'Orchestrated the migration from Vue 2 to Vue 3 with Nuxt 3 SSR, improving client-side render times by ~55% and significantly enhancing perceived responsiveness',
      'Designed and delivered a component architecture of 400+ reusable UI building blocks (cards, boards, editor UI), establishing clear conventions and contributing to a ~2× increase in development throughput, supported by improved AI-assisted workflows',
      'Delivered robust real-time editing experiences by implementing Tiptap + Codox, later migrating to Tiptap + Yjs, resulting in more stable collaborative sessions and higher user engagement',
      'Built and shipped the platform’s AI Chat feature end-to-end, including frontend interaction models and backend orchestration logic for request routing, context handling, security, and rate-limiting',
      'Architected Agents V2 — built agent interaction layer via comment system with user source attribution, enabling structured human-agent collaboration workflows',
      'Led migration of frontend build tooling from Vue CLI/webpack to Vite, integrating modern linting, pre-commit hooks, and CI improvements to boost developer velocity',
      'Implemented structured data, Cloudflare caching strategies, and hydration optimizations to strengthen performance and SEO foundations',
      'Integrated CI/CD pipelines (GitHub Actions), observability (Sentry, SonarCloud, DebugBear), improving release stability and error visibility',
      'Owned Cypress e2e suite covering full signup and core workflow regressions, replacing third-party test infrastructure and triggering on every production deploy',
      'Established and maintained Jest test suites, later migrating to Vitest',
      'Improved unit test coverage to 65%, increasing confidence in refactoring and reducing production defects',
      'Reduced deployment time in AWS Amplify from 12 minutes to 4.5 minutes',
      'Owned major onboarding flow optimizations that increased hard-activated users by 60%, directly supporting growth and retention goals',
      'Managed OAuth, i18n, role-based access, and advanced deployment flows',
      'Worked on GoLang backend for multiple microservices',
    ],
  },
  {
    id: 'nsoft',
    title: 'Frontend Developer',
    company: 'NSoft d.o.o.',
    location: 'Mostar, Bosnia and Herzegovina',
    period: { start: { year: 2017, month: 10 }, end: { year: 2020, month: 9 } },
    responsibilities: [
      'Developed scalable SPAs using Vue.js, React, and AngularJS',
      'Built responsive UIs from Sketch/PSD, optimized for mobile and web',
      'Consumed RESTful APIs and handled complex component state logic',
      'Mentored junior developers and introduced modern dev tooling',
    ],
  },
  {
    id: 'mezet-agency',
    title: 'Web Developer',
    company: 'Mezet Agency',
    location: 'Sarajevo, Bosnia and Herzegovina',
    period: { start: { year: 2016, month: 5 }, end: { year: 2017, month: 9 } },
    responsibilities: [
      'Delivered Shopify, Magento, WordPress and ASP.NET websites',
      'Ensured cross-browser compatibility and responsiveness',
    ],
  },
  {
    id: 'freelance',
    title: 'Freelance Developer',
    company: 'Remote',
    period: { start: { year: 2015, month: 1 }, end: { year: 2016, month: 5 } },
    responsibilities: [
      'Built 20+ websites with Joomla, WordPress, and pure HTML/CSS',
      'Maintained 5.0 average client rating on Freelancer.com',
    ],
  },
  {
    id: 'other-roles',
    title: 'Other Roles (Summary)',
    responsibilities: [
      'Project Manager at Mountaineering Club "Plasa" – Led UNDP-funded sustainability projects',
      'Regional Youth Mentor at OIA – Organized civic education workshops across Bosnia',
      'President of Jablanica Youth Council – Initiated reconciliation events and youth policy drafts',
      'Database Designer – Designed library system for local museum',
    ],
  },
]
