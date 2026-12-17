import assert from 'node:assert/strict'
import test from 'node:test'
import { renderReadme } from './readme.mjs'
import { validateContent } from './validate-content.mjs'

const start = { year: 2025, month: 12 }
const job = { id: 'a', period: { start, end: null } }
const category = { id: 'tools', skills: ['Git'] }

test('sync updates only marked facts and clears old employment when no role is active', () => {
  const text =
    '<!-- profile:start --><!-- profile:end -->\nMy prose\n<!-- role:start --><!-- role:end -->'
  const person = { name: 'Test', profession: 'Engineer', leadership: 'Lead' }
  const role = { title: 'New title', company: 'Example' }
  const updated = renderReadme(text, person, role)
  assert.equal(updated.match(/New title/g).length, 2)
  assert.equal(renderReadme(updated, person, role), updated)
  const inactive = renderReadme(updated, person, undefined)
  assert.match(inactive, /\nMy prose\n/)
  assert.doesNotMatch(inactive, /Current Role|Example|New title/)
  assert.throws(() => renderReadme(text.slice(1), person, role), /Restore/)
})

test('rejects duplicate IDs and normalized duplicates within one category', () => {
  assert.throws(() => validateContent([job, job], []), /duplicate role ID/)
  assert.throws(() => validateContent([], [category, category]), /duplicate category ID/)
  assert.throws(() => validateContent([], [{ ...category, skills: ['Git', ' git '] }]), /tools/)
})

test('rejects invalid dates, reversed periods and multiple current roles', () => {
  for (const end of [
    { year: 0, month: 1 },
    { ...start, month: 13 },
    { ...start, month: 11 },
  ]) {
    assert.throws(
      () => validateContent([{ id: 'invalid', period: { start, end } }], []),
      /invalid:/,
    )
  }
  assert.throws(() => validateContent([job, { ...job, id: 'b' }], []), /Multiple current roles/)
})

test('allows undated summaries, same-month roles, no current role and shared skills', () => {
  validateContent(
    [{ id: 'summary' }, { id: 'short', period: { start, end: start } }],
    [category, { ...category, id: 'other' }],
  )
})
