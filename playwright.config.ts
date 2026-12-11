import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';
import { uiSessionPath } from './fixtures/roles';
// Environment: TEST_ENV (default dev) selects config/.env.<env>. Values already set (for example in CI) win over the file.
const testEnv = process.env.TEST_ENV ?? 'dev';
dotenv.config({ path: path.resolve(__dirname, 'config', `.env.${testEnv}`), quiet: true });

const missing = ['BASE_URL', 'BASE_API_URL', 'STANDARD_USER', 'STANDARD_PASSWORD'].filter((name) => !process.env[name]);
if (missing.length) {
  throw new Error(`TEST_ENV=${testEnv}: ${missing.join(', ')} not set. Fill in config/.env.${testEnv} (template: config/.env.example).`);
}

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Traces store request headers (bearer token), so none on CI, where the report is uploaded. */
    trace: process.env.CI ? 'off' : 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    /* API health checks: no browser, no login. Run with `npm run test:api`. */
    {
      name: 'api-health',
      testDir: './tests/api',
      testMatch: 'health.spec.ts',
      // A retry would turn a slow response (the 3 s limit) into a green "flaky" result.
      retries: 0,
      use: {
        baseURL: process.env.BASE_API_URL,
      },
    },

    /*
     * Authenticated API tests. api-setup logs in once per role (tests/api/auth.setup.ts)
     * and saves the token to playwright/.auth/<role>.json.
     * Traces are off: they would store the password and the bearer token, and CI uploads the report.
     */
    {
      name: 'api-setup',
      testDir: './tests/api',
      testMatch: /.*\.setup\.ts/,
      use: {
        baseURL: process.env.BASE_API_URL,
        trace: 'off',
      },
    },

    {
      name: 'api',
      testDir: './tests/api',
      testIgnore: 'health.spec.ts',
      dependencies: ['api-setup'],
      use: {
        baseURL: process.env.BASE_API_URL,
        trace: 'off',
      },
    },

    /* UI: ui-setup logs in once per role (tests/ui/auth.setup.ts); traces off because it types the password. */
    {
      name: 'ui-setup',
      testDir: './tests/ui',
      testMatch: /.*\.setup\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.BASE_URL,
        trace: 'off',
      },
    },

    /* Chromium only during the challenge (Firefox and WebKit removed on purpose). */
    {
      name: 'chromium',
      testIgnore: '**/api/**',
      // api-setup too: UI tests create and delete test data through apiAs().
      dependencies: ['ui-setup', 'api-setup'],
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.BASE_URL,
        storageState: uiSessionPath('standard'),
      },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
