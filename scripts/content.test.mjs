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

test('rejects newer start dates after older ones, even across an undated entry', () => {
  const olderStart = { year: 2025, month: 11 }
  const older = { id: 'older', period: { start: olderStart, end: start } }
  const newer = { id: 'newer', period: { start: { year: 2026, month: 1 }, end: null } }
  assert.throws(
    () => validateContent([older, { id: 'summary' }, newer], []),
    /newer starts after older; list dated roles newest first/,
  )
})

test('orders dated roles by start month, allowing ties and overlapping roles', () => {
  const sameMonth = { id: 'same-month', period: { start, end: start } }
  const overlaps = {
    id: 'overlap',
    period: { start: { year: 2025, month: 11 }, end: { year: 2026, month: 1 } },
  }
  validateContent([job, sameMonth, overlaps, { id: 'summary' }], [])
})
