import { test, expect } from '@playwright/test';

/**
 * Seed for the Playwright Test Agents (planner, generator, healer).
 * Runs in the chromium project, so it starts with the saved "standard" session from tests/ui/auth.setup.ts.
 */

test.describe('Test group', () => {
  test('seed', { tag: ['@smoke', '@roles'] }, async ({ page }) => {
    await page.goto('/homepage');
    await expect(page.getByTestId('nav-sidebar-home')).toBeVisible();
  });
});
