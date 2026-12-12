import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  // e2e/built/ runs against the production build (playwright.built.config.ts).
  testIgnore: 'built/**',
  timeout: 30_000,
  retries: process.env['CI'] ? 2 : 0,
  reporter: process.env['CI'] ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env['CI'],
    // Lets the contact form call HubSpot in this dev server; e2e/contact-form.spec.ts
    // intercepts every request, so nothing reaches HubSpot. A reused `pnpm dev` started
    // without this variable previews submissions instead, and the form tests fail.
    env: { VITE_HUBSPOT_SUBMISSIONS: 'on' },
    timeout: 120_000,
  },
});
