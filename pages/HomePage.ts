import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Landing page after login (/homepage). */
export class HomePage extends BasePage {
  protected readonly path = '/homepage';

  readonly homepageHeading: Locator;
  // shortcut: the sidebar is on every page after login; move it to a shared SidebarNav component when a second page needs it.
  readonly navSidebarHome: Locator;
  /** "Today's tickets - MM/DD/YYYY" heading above the tickets panel. */
  readonly homepageTicketsHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.homepageHeading = page.getByRole('heading', { name: 'Homepage' });
    this.navSidebarHome = page.getByTestId('nav-sidebar-home');
    this.homepageTicketsHeading = page.getByRole('heading', { level: 5, name: /^Today's tickets/ });
  }
}
