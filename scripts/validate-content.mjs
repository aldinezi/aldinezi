import { experience } from '../src/data/experience.ts'
import { skillCategories } from '../src/data/skills.ts'

function unique(values, label) {
  const seen = new Set()
  for (const value of values) {
    const key = value.trim().toLowerCase()
    if (!key || seen.has(key)) throw new Error(`Empty or duplicate ${label}: "${value}"`)
    seen.add(key)
  }
}

function monthIndex({ year, month }, id) {
  if (!Number.isInteger(year) || year < 1 || !Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error(`${id}: invalid year/month ${year}-${month}`)
  }
  return year * 12 + month
}

export function validateContent(jobs, categories) {
  unique(
    jobs.map((job) => job.id),
    'role ID',
  )
  unique(
    categories.map((category) => category.id),
    'category ID',
  )
  for (const category of categories) unique(category.skills, `skill in ${category.id}`)

  let current
  let previous
  for (const { id, period } of jobs) {
    if (!period) continue
    const start = monthIndex(period.start, id)
    if (period.end === null) {
      if (current) throw new Error(`Multiple current roles: ${current}, ${id}`)
      current = id
    } else if (monthIndex(period.end, id) < start) {
      throw new Error(`${id}: end date precedes start date`)
    }

    if (previous && start > previous.start) {
      throw new Error(`${id} starts after ${previous.id}; list dated roles newest first`)
    }
    previous = { id, start }
  }
}

if (import.meta.main) validateContent(experience, skillCategories)
