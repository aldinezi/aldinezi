import { expect, test } from '@playwright/test'
import { profile } from '../../src/data/profile.ts'
import { skillCategories } from '../../src/data/skills.ts'

const category = skillCategories[0]

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('serves the prerendered CV and exposes skills', async ({ page }) => {
    const response = await page.goto('./')
    expect(response?.ok()).toBe(true)
    await expect(page.getByRole('heading', { name: profile.name, level: 1 })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Skills', exact: true })).toBeVisible()
    await expect(page.getByText(category.skills[0], { exact: true })).toBeVisible()
  })
})

test('hydrates the mobile skills toggle without browser errors', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })

  await page.goto('./')
  const skill = page.getByText(category.skills[0], { exact: true })
  const toggle = page.getByRole('button', { name: category.title })
  await expect(skill).toBeHidden()
  await toggle.click()
  await expect(skill).toBeVisible()
  await toggle.click()
  await expect(skill).toBeHidden()
  expect(errors).toEqual([])
})
