import type { Plugin } from 'vite'
import { currentRole, headline, profile } from '../src/data/profile.ts'
import { skillCategories } from '../src/data/skills.ts'
import manifest from './manifest.json' with { type: 'json' }

const { name, profession, leadership } = profile
const title = `${name} - ${headline}`
const description = `Professional CV of ${name}, ${profession} and ${leadership} with 10+ years of experience in Vue.js, Nuxt 3, React, and TypeScript`
const url = 'https://aldinezi.github.io/aldinezi/'
const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url,
  name: title,
  mainEntity: {
    '@type': 'Person',
    '@id': `${url}#person`,
    name,
    givenName: 'Aldin',
    familyName: 'Nezirić',
    jobTitle: currentRole?.title,
    url,
    address: { '@type': 'PostalAddress', addressLocality: 'Jablanica', addressCountry: 'BA' },
    worksFor: currentRole?.company && {
      '@type': 'Organization',
      name: currentRole.company,
      url: currentRole.companyUrl,
    },
    sameAs: ['https://github.com/aldinezi', 'https://www.linkedin.com/in/aldinneziric'],
    knowsAbout: skillCategories.flatMap((category) => category.skills),
  },
}

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
}

export function profileMetadata(): Plugin {
  const fileName = 'site.webmanifest'
  const source = JSON.stringify({ ...manifest, name: `${name} - ${profession}`, short_name: name })
  return {
    name: 'cv-metadata',
    transformIndexHtml(html) {
      return html
        .replaceAll('__CV_NAME__', () => escapeHtml(name))
        .replaceAll('__CV_TITLE__', () => escapeHtml(title))
        .replaceAll('__CV_DESCRIPTION__', () => escapeHtml(description))
        .replace('__CV_SCHEMA__', () => JSON.stringify(schema).replaceAll('<', '\\u003c'))
    },
    configureServer(server) {
      server.middlewares.use(`${server.config.base}${fileName}`, (_, res) => {
        res.setHeader('Content-Type', 'application/manifest+json')
        res.end(source)
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName, source })
    },
  }
}
