import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

/**
 * Seed for the Playwright Test Agents (planner, generator, healer).
 * Runs in the chromium project, so it starts with the saved "standard" session from tests/ui/auth.setup.ts.
 */

test.describe('Test group', () => {
  test('seed', { tag: ['@smoke', '@roles'] }, async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await expect(homePage.navSidebarHome).toBeVisible();
  });
});
