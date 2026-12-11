import type { Page } from '@playwright/test';

/** Base for every page object: holds the page and opens the page's own path. Put only generic methods here. */
export abstract class BasePage {
  /** Path relative to baseURL, e.g. '/login'. */
  protected abstract readonly path: string;

  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto(this.path);
  }
}
