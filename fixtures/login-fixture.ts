import { test as apiTest } from './api';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

/**
 * Main fixture: page objects every UI area needs, plus apiAs(role) from fixtures/api.ts.
 * Area fixtures extend this one (loginTest.extend<...>) and add their own pages.
 *
 *   import { test, expect } from '../../fixtures/login-fixture';
 *   test('...', async ({ homePage, apiAs }) => { ... });
 */

type LoginFixture = {
  loginPage: LoginPage;
  homePage: HomePage;
};

export const test = apiTest.extend<LoginFixture>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});

export { expect } from '@playwright/test';
