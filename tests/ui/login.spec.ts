import { test, expect } from '@playwright/test';

/** Runs with the saved "standard" session from tests/ui/auth.setup.ts (chromium project storageState). */

test.describe('Login session', () => {
  test('saved session opens the homepage without asking to log in', { tag: ['@smoke', '@roles'] }, async ({ page }) => {
    await page.goto('/homepage');

    await expect(page).toHaveURL(/\/homepage$/);
    await expect(page.getByRole('heading', { name: 'Homepage' })).toBeVisible();
    await expect(page.getByTestId('nav-sidebar-home')).toBeVisible();
  });
});
