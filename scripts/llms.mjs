import { stat, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { profile } from '../src/data/profile.ts'

const optionalResources = [
  ['resume.md', 'resume.md', 'Markdown CV', 'Text version of the CV.'],
  ['resume.json', 'resume.json', 'JSON CV', 'Structured CV data.'],
  ['case-studies/index.html', 'case-studies/', 'Case studies', 'Selected project case studies.'],
]

async function isFile(path) {
  try {
    return (await stat(path)).isFile()
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return false
    throw error
  }
}

export async function writeLlmsIndex(outputDir, siteUrl) {
  if (!(await isFile(join(outputDir, 'index.html')))) {
    throw new Error('Cannot write llms.txt without a built CV (index.html)')
  }

  const base = new URL(siteUrl)
  if (!base.pathname.endsWith('/')) base.pathname += '/'

  const lines = [
    `# ${profile.name}`,
    '',
    `> Professional CV of ${profile.name}, ${profile.profession} and ${profile.leadership}.`,
    '',
    '## CV resources',
    '',
    `- [CV](${new URL('.', base)}): Canonical HTML version of the CV.`,
  ]
  for (const [file, route, title, description] of optionalResources) {
    if (await isFile(join(outputDir, file))) {
      lines.push(`- [${title}](${new URL(route, base)}): ${description}`)
    }
  }
  await writeFile(join(outputDir, 'llms.txt'), `${lines.join('\n')}\n`, 'utf8')
}
