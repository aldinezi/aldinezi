import assert from 'node:assert/strict'
import { setTimeout as delay } from 'node:timers/promises'
import { profile, siteUrl } from '../src/data/profile.ts'

const checks = [
  [
    '',
    /text\/html/i,
    (body) => {
      assert.ok(body.includes(`<link rel="canonical" href="${siteUrl}"`), 'canonical URL missing')
      assert.match(body, /<div id="root">\s*<[^/][\s\S]*?<h1\b/, 'prerendered heading missing')
    },
  ],
  [
    'resume.json',
    /application\/json/i,
    (body) => {
      const resume = JSON.parse(body)
      assert.equal(resume.url, siteUrl)
      assert.equal(resume.name, profile.name)
      assert.ok(
        Array.isArray(resume.experience) && resume.experience.length > 0,
        'experience missing',
      )
    },
  ],
  [
    'llms.txt',
    /text\/plain/i,
    (body) => {
      assert.ok(body.includes(`# ${profile.name}`), 'profile heading missing')
      assert.ok(body.includes(`(${siteUrl}resume.json)`), 'JSON CV link missing')
    },
  ],
  [
    'sitemap.xml',
    /(?:application|text)\/xml/i,
    (body) => {
      assert.match(body, /<urlset\b/, 'sitemap root missing')
      assert.ok(body.includes(`<loc>${siteUrl}</loc>`), 'CV URL missing')
    },
  ],
]

async function checkPage([route, contentType, verify]) {
  const url = new URL(route, siteUrl)
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(10_000) })
      if (response.status !== 200) {
        await response.body?.cancel()
        throw new Error(`HTTP ${response.status}`)
      }
      assert.match(response.headers.get('content-type') ?? '', contentType)
      verify(await response.text())
      console.log(`Verified ${url}`)
      return
    } catch (error) {
      if (attempt === 5) throw new Error(`${url}: ${error.message}`, { cause: error })
      console.warn(`${url} (attempt ${attempt}/5): ${error.message}; retrying`)
      await delay(5_000)
    }
  }
}

await Promise.all(checks.map(checkPage))
