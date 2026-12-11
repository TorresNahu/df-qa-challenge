import type { Page } from '@playwright/test';

/** Base for every page object: holds the page and opens the page's own path. Put only generic methods here. */
export abstract class BasePage {
  /** Path relative to baseURL, e.g. '/login'. */
  protected abstract readonly path: string;

  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto(this.path);
  }

  /** Today's date in the portal's format (MM/DD/YYYY), taken in Chicago time. */
  todayDate(): string {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
    }).format(new Date());
  }
}
