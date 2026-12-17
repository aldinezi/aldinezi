import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { profile } from '../src/data/profile.ts'
import { writeLlmsIndex } from './llms.mjs'

const siteUrl = 'https://example.github.io/project/'

async function makeOutputDir(t) {
  const outputDir = await mkdtemp(join(tmpdir(), 'cv-llms-'))
  t.after(() => rm(outputDir, { recursive: true, force: true }))
  return outputDir
}

function links(text) {
  return Array.from(text.matchAll(/\]\(([^)]+)\)/g), ([, url]) => url)
}

test('indexes the built CV and all available exports under the Pages project path', async (t) => {
  const outputDir = await makeOutputDir(t)
  await mkdir(join(outputDir, 'case-studies'))
  const contact = 'person@example.test / +1 202 555 0142'
  for (const file of ['index.html', 'resume.md', 'resume.json', 'case-studies/index.html']) {
    await writeFile(join(outputDir, file), contact)
  }

  await writeLlmsIndex(outputDir, siteUrl)

  const text = await readFile(join(outputDir, 'llms.txt'), 'utf8')
  assert.ok(text.startsWith(`# ${profile.name}\n`))
  assert.doesNotMatch(text, /person@example\.test|202 555 0142/)
  assert.deepEqual(links(text), [
    siteUrl,
    `${siteUrl}resume.md`,
    `${siteUrl}resume.json`,
    `${siteUrl}case-studies/`,
  ])
})

test('skips missing or non-file exports and preserves a base path without a trailing slash', async (t) => {
  const outputDir = await makeOutputDir(t)
  await writeFile(join(outputDir, 'index.html'), 'CV')
  await writeFile(join(outputDir, 'resume.md'), 'CV')
  await mkdir(join(outputDir, 'resume.json'))
  await mkdir(join(outputDir, 'case-studies'))

  await writeLlmsIndex(outputDir, siteUrl.slice(0, -1))

  const text = await readFile(join(outputDir, 'llms.txt'), 'utf8')
  assert.deepEqual(links(text), [siteUrl, `${siteUrl}resume.md`])
})

test('refuses to write an index without the built canonical CV', async (t) => {
  const outputDir = await makeOutputDir(t)
  await writeFile(join(outputDir, 'resume.md'), 'CV')

  await assert.rejects(writeLlmsIndex(outputDir, siteUrl), /without a built CV/)
  await assert.rejects(readFile(join(outputDir, 'llms.txt'), 'utf8'), { code: 'ENOENT' })
})
