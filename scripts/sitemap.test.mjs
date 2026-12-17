import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { writeSitemap } from './sitemap.mjs'

const siteUrl = 'https://example.test/project/'
const caseUrl = `${siteUrl}case-studies/`
const cv = '<div id="root"><div><h1>CV</h1></div></div>'
const canonical = (url) => `<link href='${url}' rel="canonical">`
const page = (head, body) => `<!doctype html><html><head>${head}</head><body>${body}</body></html>`

async function fixture(t) {
  const dir = await mkdtemp(join(tmpdir(), 'cv-sitemap-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  return dir
}

test('lists only built canonical pages under the Pages project base URL', async (t) => {
  const dir = await fixture(t)
  await writeFile(join(dir, 'index.html'), page(canonical(siteUrl), cv))
  await writeFile(join(dir, 'resume.html'), page(canonical(siteUrl), cv))
  await writeFile(join(dir, 'llms.txt'), 'Profile summary')

  await writeSitemap(dir, siteUrl)
  const sitemap = join(dir, 'sitemap.xml')
  const cvOnly = await readFile(sitemap, 'utf8')
  assert.equal(
    cvOnly,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}</loc>\n  </url>\n</urlset>\n`,
  )

  await mkdir(join(dir, 'case-studies'))
  await writeFile(
    join(dir, 'case-studies/index.html'),
    page(canonical(caseUrl), '<main id="cases"><article><h1>Project</h1></article></main>'),
  )
  await writeSitemap(dir, siteUrl)
  assert.equal(
    await readFile(sitemap, 'utf8'),
    cvOnly.replace('</urlset>', `  <url>\n    <loc>${caseUrl}</loc>\n  </url>\n</urlset>`),
  )
})

test('requires a built CV with text inside its React root', async (t) => {
  const dir = await fixture(t)
  await assert.rejects(writeSitemap(dir, siteUrl), {
    code: 'ENOENT',
    path: join(dir, 'index.html'),
  })
  await writeFile(
    join(dir, 'index.html'),
    page(canonical(siteUrl), '<div id="root"><div><!-- empty --></div></div><div>Footer</div>'),
  )
  await assert.rejects(writeSitemap(dir, siteUrl), /index\.html: missing prerendered content/)
  await assert.rejects(readFile(join(dir, 'sitemap.xml')), { code: 'ENOENT' })
})

test('rejects optional case studies with missing, wrong or duplicate canonicals or empty main', async (t) => {
  const dir = await fixture(t)
  await writeFile(join(dir, 'index.html'), page(canonical(siteUrl), cv))
  await mkdir(join(dir, 'case-studies'))
  const path = join(dir, 'case-studies/index.html')
  for (const head of [
    `<!-- ${canonical(caseUrl)} -->`,
    canonical(siteUrl),
    `${canonical(caseUrl)}<link rel=canonical href=${caseUrl}>`,
  ]) {
    await writeFile(path, page(head, '<main><h1>Project</h1></main>'))
    await assert.rejects(
      writeSitemap(dir, siteUrl),
      /case-studies\/index\.html: expected exactly one canonical link/,
    )
  }
  await writeFile(path, page(canonical(caseUrl), '<main><script>void 0</script></main>Outside'))
  await assert.rejects(
    writeSitemap(dir, siteUrl),
    /case-studies\/index\.html: missing prerendered content/,
  )
  await assert.rejects(readFile(join(dir, 'sitemap.xml')), { code: 'ENOENT' })
})
