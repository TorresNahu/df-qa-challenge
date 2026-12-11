import { test, expect } from '../support/fixtures/login-fixture';

/**
 * Seed for the Playwright Test Agents (planner, generator, healer).
 * Runs in the chromium project, so it starts with the saved "standard" session from tests/ui/auth.setup.ts.
 * Page objects come from fixtures (support/fixtures/login-fixture.ts or an area fixture), never with `new`.
 */

test.describe('Test group', () => {
  test('seed', { tag: ['@smoke', '@roles'] }, async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.navSidebarHome).toBeVisible();
  });
});
