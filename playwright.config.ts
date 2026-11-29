import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';
import { roles } from './config/roles';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 5_000 },

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results', environmentInfo: { TEST_ENV: env.name } }],
  ],

  use: {
    baseURL: env.uiBaseUrl,
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    // 1. Logs in once per role and saves the session to .auth/
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },

    // 2. UI tests, one project per role, reusing the saved sessions
    {
      name: roles.standardUser.key,
      testDir: './tests/ui',
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], storageState: roles.standardUser.storageState },
    },
    {
      name: roles.performanceUser.key,
      testDir: './tests/ui',
      dependencies: ['setup'],
      grep: /@all-roles/,
      use: { ...devices['Desktop Chrome'], storageState: roles.performanceUser.storageState },
    },

    // 3. Cross-browser run for the standard user (enable with --project)
    {
      name: 'firefox',
      testDir: './tests/ui',
      dependencies: ['setup'],
      grep: /@smoke/,
      use: { ...devices['Desktop Firefox'], storageState: roles.standardUser.storageState },
    },
    {
      name: 'webkit',
      testDir: './tests/ui',
      dependencies: ['setup'],
      grep: /@smoke/,
      use: { ...devices['Desktop Safari'], storageState: roles.standardUser.storageState },
    },

    // 4. Login/logout tests start from a signed-out browser
    {
      name: 'auth',
      testDir: './tests/auth',
      use: { ...devices['Desktop Chrome'] },
    },

    // 5. API tests, no browser needed
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: env.apiBaseUrl },
    },
  ],
});
