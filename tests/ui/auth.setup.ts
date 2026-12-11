import { test as setup, expect } from '@playwright/test';
import { roles, uiSessionPath } from '../../fixtures/roles';
import { LoginPage } from '../../pages/LoginPage';

/**
 * Logs in through the UI once per role and saves the browser session (localStorage "jwt", "userInfo")
 * to playwright/.auth/<role>.ui.json for the UI projects.
 * Tagged @smoke and @regression so it still runs when a run is filtered by either tag.
 * Never log the username or the password.
 */

for (const role of roles) {
  setup(`UI login as ${role.name}`, { tag: ['@smoke', '@regression', '@roles'] }, async ({ page }) => {
    const userName = process.env[role.userEnv];
    const password = process.env[role.passwordEnv];
    if (!userName || !password) {
      throw new Error(`${role.userEnv} / ${role.passwordEnv} are not set. Add them to config/.env.<env> (local) or to CI secrets.`);
    }

    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const loginResponse = page.waitForResponse((r) => r.url().includes('/auth/login') && r.request().method() === 'POST');
    await loginPage.login(userName, password);

    expect((await loginResponse).status(), `login status for role ${role.name}`).toBe(200);
    await expect(page, `landing page after login as ${role.name}`).toHaveURL(/\/homepage$/);

    await page.context().storageState({ path: uiSessionPath(role) });
  });
}
