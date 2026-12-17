export type SkillCategoryId = 'languages-frameworks' | 'tooling' | 'platforms' | 'other'

export interface SkillCategory {
  id: SkillCategoryId
  title: string
  skills: readonly string[]
}

export const skillCategories: readonly SkillCategory[] = [
  {
    id: 'languages-frameworks',
    title: 'Languages & Frameworks',
    skills: [
      'Vue.js (2 & 3)',
      'Nuxt 3',
      'Node',
      'React',
      'TypeScript',
      'GoLang',
      'JavaScript',
      'Java',
      'HTML5',
      'CSS3',
      'Sass',
      'Jest',
      'Vitest',
    ],
  },
  {
    id: 'tooling',
    title: 'Tooling',
    skills: [
      'Vite',
      'Biome',
      'Webpack',
      'Lerna',
      'Vuex',
      'Pinia',
      'Tiptap',
      'Git',
      'GitHub Actions',
      'Cypress',
      'Sentry',
      'SonarCloud',
      'DebugBear',
    ],
  },
  {
    id: 'platforms',
    title: 'Platforms',
    skills: [
      'AWS Amplify',
      'Oracle Cloud',
      'Netlify',
      'Cloudflare Workers',
      'Cloudflare CDN',
      'Cloudflare R2',
    ],
  },
  {
    id: 'other',
    title: 'Other',
    skills: [
      'Agile/Scrum',
      'Code Reviews',
      'Team Mentoring',
      'Accessibility',
      'SSR',
      'CI/CD',
      'OAuth',
      'SEO',
      'i18n',
      'State management (Vuex, complex shared state, real-time sync)',
    ],
  },
]
