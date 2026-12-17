import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { experience } from '../src/data/experience.ts'
import { headline, profile } from '../src/data/profile.ts'
import { skillCategories } from '../src/data/skills.ts'

function yearMonth({ year, month }) {
  return `${year}-${String(month).padStart(2, '0')}`
}

function markdown(resume) {
  const sections = [
    `# ${resume.name}`,
    resume.headline,
    `[Canonical CV](${resume.url})`,
    '## Experience',
  ]
  for (const job of resume.experience) {
    sections.push(`### ${job.title}`)
    const details = [
      job.company && `Company: ${job.company}`,
      job.client && `Client: ${job.client}`,
      job.location && `Location: ${job.location}`,
      job.period && `${job.period.start} – ${job.period.end ?? 'Present'}`,
      job.stack?.length && `Stack: ${job.stack.join(', ')}`,
    ].filter(Boolean)
    if (details.length) sections.push(details.join(' · '))
    sections.push(job.responsibilities.map((item) => `- ${item}`).join('\n'))
  }
  sections.push('## Skills')
  for (const category of resume.skills) {
    sections.push(`### ${category.title}`, category.skills.join(', '))
  }
  return `${sections.join('\n\n')}\n`
}

export async function writeResumeExports(outputDir, siteUrl) {
  const resume = {
    name: profile.name,
    headline,
    url: siteUrl,
    experience: experience.map(
      ({ id, title, company, client, location, stack, period, responsibilities }) => ({
        id,
        title,
        company,
        client,
        location,
        stack,
        // Omit period for undated entries; only an ongoing role has a null end.
        period: period && {
          start: yearMonth(period.start),
          end: period.end === null ? null : yearMonth(period.end),
        },
        responsibilities,
      }),
    ),
    skills: skillCategories.map(({ id, title, skills }) => ({ id, title, skills })),
  }
  await Promise.all([
    writeFile(join(outputDir, 'resume.json'), `${JSON.stringify(resume, null, 2)}\n`),
    writeFile(join(outputDir, 'resume.md'), markdown(resume)),
  ])
}
