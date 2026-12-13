import { test, expect } from '../../support/fixtures/login-fixture';

test.describe('Homepage tests', () => {
  test('shows the Homepage heading and the Home link in the sidebar', { tag: ['@smoke', '@homepage'] }, async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.homepageHeading).toBeVisible();
    await expect(homePage.navSidebarHome).toBeVisible();
  });

  test("shows today's date in the Today's tickets heading", { tag: ['@smoke', '@homepage'] }, async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.homepageTicketsHeading).toContainText(homePage.todayDate());
  });
});
