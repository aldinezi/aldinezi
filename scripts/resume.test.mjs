import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { experience } from '../src/data/experience.ts'
import { headline, profile } from '../src/data/profile.ts'
import { skillCategories } from '../src/data/skills.ts'
import { writeResumeExports } from './resume.mjs'

const siteUrl = 'https://example.org/project/'

async function readExports(t) {
  const dir = await mkdtemp(join(tmpdir(), 'resume-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  await writeResumeExports(dir, siteUrl)
  const json = await readFile(join(dir, 'resume.json'), 'utf8')
  const markdown = await readFile(join(dir, 'resume.md'), 'utf8')
  return { resume: JSON.parse(json), markdown }
}

test('both exports preserve the project URL, public identity and grouped skills without contacts', async (t) => {
  const { resume, markdown } = await readExports(t)
  assert.equal(resume.name, profile.name)
  assert.equal(resume.headline, headline)
  assert.equal(resume.url, siteUrl)
  assert.deepEqual(resume.skills, skillCategories)
  for (const value of [profile.name, headline, `](${siteUrl})`]) {
    assert.ok(markdown.includes(value), value)
  }
  for (const { title, skills } of skillCategories) {
    assert.ok(markdown.includes(`### ${title}\n\n${skills.join(', ')}`), title)
  }
  for (const text of [JSON.stringify(resume), markdown]) {
    assert.doesNotMatch(text, /mailto:|tel:|\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b|\+\d[\d ()-]{7,}/i)
  }
})

test('exports preserve job order and distinguish ongoing, completed and undated entries', async (t) => {
  const { resume, markdown } = await readExports(t)
  const jobs = markdown.split('## Skills')[0].split('\n### ').slice(1)
  assert.equal(jobs.length, experience.length)
  assert.equal(resume.experience.length, experience.length)
  for (const [index, source] of experience.entries()) {
    const job = resume.experience[index]
    const section = jobs[index]
    assert.equal(job.id, source.id)
    assert.equal(job.title, source.title)
    assert.ok(section.startsWith(`${source.title}\n`))
    assert.deepEqual(job.responsibilities, source.responsibilities)
    for (const item of source.responsibilities) assert.ok(section.includes(`- ${item}`))
    if (!source.period) {
      assert.ok(!Object.hasOwn(job, 'period'))
      assert.doesNotMatch(section, /Present|\d{4}-\d{2}/)
      continue
    }
    for (const key of ['start', 'end']) {
      const date = source.period[key]
      const value = job.period[key]
      if (date === null) {
        assert.equal(value, null)
      } else {
        assert.match(value, /^\d{4}-\d{2}$/)
        assert.deepEqual(value.split('-').map(Number), [date.year, date.month])
      }
    }
    assert.ok(section.includes(`${job.period.start} – ${job.period.end ?? 'Present'}`))
  }
})
