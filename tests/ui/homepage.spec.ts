import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test.describe('Homepage tests', () => {
  test('shows the Homepage heading and the Home link in the sidebar', { tag: ['@smoke', '@roles'] }, async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    await expect(homePage.homepageHeading).toBeVisible();
    await expect(homePage.navSidebarHome).toBeVisible();
  });
});
