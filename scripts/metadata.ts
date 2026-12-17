import type { Plugin } from 'vite'
import { currentRole, profile, siteUrl } from '../src/data/profile.ts'
import { skillCategories } from '../src/data/skills.ts'
import manifest from './manifest.json' with { type: 'json' }

const { name, profession } = profile
const title = `${name} | Full-Stack Engineering, AI Products & Technical Leadership`
const role = currentRole?.company
  ? `${currentRole.title} at ${currentRole.company}`
  : currentRole?.title
const description = `${name}${role ? `, ${role}` : ''}. CV covering full-stack software engineering, AI product development, and technical leadership.`
const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: siteUrl,
  name: title,
  description,
  mainEntity: {
    '@type': 'Person',
    '@id': `${siteUrl}#person`,
    name,
    givenName: 'Aldin',
    familyName: 'Nezirić',
    jobTitle: currentRole?.title,
    url: siteUrl,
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
        .replaceAll('__CV_SITE_URL__', () => escapeHtml(siteUrl))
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
