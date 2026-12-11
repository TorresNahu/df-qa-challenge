import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Portal login screen (/login). Never log the credentials passed to login(). */
export class LoginPage extends BasePage {
  protected readonly path = '/login';

  readonly loginUsername: Locator;
  readonly loginPassword: Locator;
  readonly loginSubmitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.loginUsername = page.getByTestId('auth-login-username');
    this.loginPassword = page.getByTestId('auth-login-password');
    this.loginSubmitButton = page.getByTestId('auth-login-submit');
  }

  async login(userName: string, password: string) {
    await this.loginUsername.fill(userName);
    await this.loginPassword.fill(password);
    await this.loginSubmitButton.click();
  }
}
