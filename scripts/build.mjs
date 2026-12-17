import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { build } from 'vite'
import { experience } from '../src/data/experience.ts'
import { siteUrl } from '../src/data/profile.ts'
import { skillCategories } from '../src/data/skills.ts'
import { writeLlmsIndex } from './llms.mjs'
import { writeResumeExports } from './resume.mjs'
import { writeSitemap } from './sitemap.mjs'
import { validateContent } from './validate-content.mjs'

validateContent(experience, skillCategories)
const { values } = parseArgs({ options: { outDir: { type: 'string', default: 'docs' } } })
const define = { __CV_YEAR__: new Date().getUTCFullYear() }
await build({ define, build: { outDir: values.outDir } })
await build({
  define,
  publicDir: false,
  build: {
    ssr: 'src/App.tsx',
    outDir: 'node_modules/.cv-ssr',
    rollupOptions: { output: { entryFileNames: 'app.mjs' } },
  },
})
// Load the renderer after Vite sets production mode so it matches the compiled JSX runtime.
const { createElement } = await import('react')
const { renderToStaticMarkup, renderToString } = await import('react-dom/server')
const { default: App } = await import('../node_modules/.cv-ssr/app.mjs')
const markup = renderToString(createElement(App))
const index = join(values.outDir, 'index.html')
const template = await readFile(index, 'utf8')
const root = '<div id="root"></div>'
if (!template.includes(root)) throw new Error('Missing empty React root in built index.html')
const html = template.replace(root, () => `<div id="root">${markup}</div>`)
await writeFile(index, html)

const content = html.split('<div id="root">')[1].split('</body>')[0]
const expected = [
  ...experience.map((job) => job.title),
  ...skillCategories.flatMap((category) => category.skills),
]
for (const value of expected) {
  if (!content.includes(renderToStaticMarkup(value))) {
    throw new Error(`Missing prerendered CV content: ${value}`)
  }
}

await writeResumeExports(values.outDir, siteUrl)
await writeSitemap(values.outDir, siteUrl)
await writeLlmsIndex(values.outDir, siteUrl)
