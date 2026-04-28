import { defineConfig, devices } from '@playwright/test'

export default defineConfig({

  // 📁 Where your test files live
  testDir: './tests',

  // 🔁 Retry failed tests (great for flaky tests in CI)
  retries: 0, // 0 for local, set to 2 for CI/CD

  // ⚡ How many tests run at the same time
  workers: 4, // Run 4 tests in parallel

  // 📊 Report format
  reporter: 'html', // Creates beautiful HTML report

  // ⚙️ Settings shared across ALL tests
  use: {
    // Base URL — so you don't repeat it in every test
    baseURL: 'https://practicetestautomation.com',

    // Take screenshot only when test fails
    screenshot: 'only-on-failure',

    // Record video only when test fails
    video: 'retain-on-failure',

    // Save trace on first retry (for debugging)
    trace: 'on-first-retry',

    // See the browser while running (set false for CI)
    headless: false,
  },

  // 🌐 Which browsers to test on
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
})