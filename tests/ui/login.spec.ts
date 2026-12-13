import { test, expect } from '../../support/fixtures/login-fixture';

test.describe('Login session', () => {
  test('saved session opens the homepage without asking to log in', { tag: ['@smoke', '@roles'] }, async ({ page, homePage }) => {
    await homePage.goto();

    await expect(page).toHaveURL(/\/homepage$/);
    await expect(homePage.homepageHeading).toBeVisible();
    await expect(homePage.navSidebarHome).toBeVisible();
  });
});
