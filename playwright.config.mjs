import { defineConfig, devices } from '@playwright/test'
import { siteUrl } from './src/data/profile.ts'

const origin = 'http://127.0.0.1:4173'
const baseURL = new URL(new URL(siteUrl).pathname, origin).href

export default defineConfig({
  testDir: './tests/browser',
  use: { ...devices['Pixel 7'], baseURL },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
  },
})
