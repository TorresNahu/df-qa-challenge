import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test.describe('Login session', () => {
  test('saved session opens the homepage without asking to log in', { tag: ['@smoke', '@roles'] }, async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    await expect(page).toHaveURL(/\/homepage$/);
    await expect(homePage.homepageHeading).toBeVisible();
    await expect(homePage.navSidebarHome).toBeVisible();
  });
});
