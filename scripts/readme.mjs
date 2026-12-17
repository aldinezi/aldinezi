import { readFileSync, writeFileSync } from 'node:fs'
import { currentRole, profile } from '../src/data/profile.ts'

function link(name, url) {
  return url ? `[${name}](${url})` : name
}

export function renderReadme(text, person, role) {
  const intro = `Hi, I'm **${person.name}**, a passionate **${person.profession} & ${person.leadership}** from Bosnia and Herzegovina 🇧🇦.`
  const blocks = { profile: intro, role: '' }
  if (role) {
    const { title, company, companyUrl, client, clientUrl, stack, focus, summary } = role
    const employer = company ? ` via ${link(`**${company}**`, companyUrl)}` : ''
    const customer = client ? ` for **${client}**` : ''
    blocks.profile += `\nCurrently working as a **${title}**${employer}${customer}${summary ? ` — ${summary}` : ''}.`
    const companies = [company && link(company, companyUrl), client && link(client, clientUrl)]
      .filter(Boolean)
      .join(' / ')
    blocks.role = [
      '### 💼 Current Role\n',
      `**${title}**${companies ? ` @ ${companies}` : ''}`,
      stack?.length && `🔧 ${stack.join(' · ')}`,
      focus && `👥 ${focus}`,
      '\n---',
    ]
      .filter(Boolean)
      .join('\n')
  }

  const markers = Object.keys(blocks).flatMap((key) => [
    `<!-- ${key}:start -->`,
    `<!-- ${key}:end -->`,
  ])
  let offset = 0
  for (const marker of markers) {
    const index = text.indexOf(marker)
    if (index < offset || index !== text.lastIndexOf(marker)) {
      throw new Error(`Restore a single correctly ordered ${marker} in README.md`)
    }
    offset = index + marker.length
  }
  for (const [key, content] of Object.entries(blocks)) {
    const start = `<!-- ${key}:start -->`
    const end = `<!-- ${key}:end -->`
    text = `${text.slice(0, text.indexOf(start) + start.length)}\n${content}\n${text.slice(text.indexOf(end))}`
  }
  return text
}

if (import.meta.main) {
  const original = readFileSync('README.md', 'utf8')
  const updated = renderReadme(original, profile, currentRole)
  if (updated !== original) {
    if (!process.argv.includes('--write')) throw new Error('README.md is stale. Run npm run sync.')
    writeFileSync('README.md', updated)
  }
}
