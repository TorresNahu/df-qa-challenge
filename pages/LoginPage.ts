import type { Page } from '@playwright/test';

/** Portal login screen (/login). Never log the credentials passed to login(). */
export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('/login');
  }

  async login(userName: string, password: string) {
    await this.page.getByTestId('auth-login-username').fill(userName);
    await this.page.getByTestId('auth-login-password').fill(password);
    await this.page.getByTestId('auth-login-submit').click();
  }
}
