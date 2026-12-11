import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  protected readonly path = '/homepage';

  readonly homepageHeading: Locator;
  readonly navSidebarHome: Locator;
  readonly homepageTicketsHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.homepageHeading = page.getByRole('heading', { name: 'Homepage' });
    this.navSidebarHome = page.getByTestId('nav-sidebar-home');
    this.homepageTicketsHeading = page.getByRole('heading', { level: 5, name: /^Today's tickets/ });
  }
}
