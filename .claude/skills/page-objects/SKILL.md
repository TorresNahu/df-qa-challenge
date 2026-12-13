---
name: page-objects
description: Use when creating or changing a page object in support/pages/, or writing a UI test that needs one. Defines the BasePage pattern, how locators are declared, naming, and what belongs in a page object versus a test.
---

# Page objects

Every screen or major component of the portal gets one class in `support/pages/`. Tests talk to the UI only through these classes.

## Rules

1. **Extend `BasePage`** (`support/pages/BasePage.ts`) and set `protected readonly path` to the page's route (e.g. `'/login'`). `goto()` comes from `BasePage`; do not write your own.
2. **Locators are `readonly` fields of type `Locator`**, declared at the top of the class and assigned in the constructor, after `super(page)`. No locators built inside methods, no getters.
3. **Locator priority**: `getByTestId` > `getByRole` > `getByLabel`. No XPath, no CSS chains tied to layout. Check the live page for a `data-testid` first.
4. **Naming**: `<area><Element>` in camelCase. Controls end with their type: `loginSubmitButton`, `ordersSearchInput`, `ordersStatusSelect`. Text and containers end with what they are: `homepageHeading`, `ordersTable`.
5. **Methods are user actions** (`login()`, `searchOrder()`), built from the locator fields. **No assertions in page objects**; tests decide what success looks like and use web-first assertions on the fields (`await expect(loginPage.loginSubmitButton).toBeEnabled()`).
6. **Generic methods go in `BasePage`** only when at least two pages need them. Do not add "for later" helpers.
7. **Never log secrets** passed to a method (passwords, tokens).
8. One class per file, file name = class name (`OrdersPage.ts`).
9. **Tests never call `page.getBy…`.** They use the page object's fields; if a field is missing, add it to the page first. Page-level checks such as `expect(page).toHaveURL(...)` are fine in tests.
10. **Page objects come from fixtures, never `new` in a test.** `support/fixtures/login-fixture.ts` provides `loginPage`, `homePage` and `apiAs`. Each area gets `support/fixtures/<area>-fixture.ts` that extends it (`loginTest.extend<AreaFixture>`) and adds its pages; specs import `test` and `expect` from that file. Register every new page in a fixture.

## Template

```ts
import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** <Screen name> (<route>). */
export class ExamplePage extends BasePage {
  protected readonly path = '/example';

  readonly exampleSearchInput: Locator;
  readonly exampleSearchButton: Locator;
  readonly exampleResultsTable: Locator;

  constructor(page: Page) {
    super(page);
    this.exampleSearchInput = page.getByTestId('example-search-input');
    this.exampleSearchButton = page.getByRole('button', { name: 'Search' });
    this.exampleResultsTable = page.getByTestId('example-results-table');
  }

  async search(text: string) {
    await this.exampleSearchInput.fill(text);
    await this.exampleSearchButton.click();
  }
}
```

Reference implementation: `support/pages/LoginPage.ts`.

## Using it in a test

```ts
// support/fixtures/example-fixture.ts
import { test as loginTest } from './login-fixture';
import { ExamplePage } from '../pages/ExamplePage';

type ExampleFixture = { examplePage: ExamplePage };

export const test = loginTest.extend<ExampleFixture>({
  examplePage: async ({ page }, use) => {
    await use(new ExamplePage(page));
  },
});
export { expect } from '@playwright/test';
```

```ts
// tests/ui/example.spec.ts
import { test, expect } from '../../support/fixtures/example-fixture';

test('search shows results', { tag: ['@regression', '@orders'] }, async ({ examplePage }) => {
  await examplePage.goto();
  await examplePage.search('QA-NT-001');
  await expect(examplePage.exampleResultsTable).toContainText('QA-NT-001');
});
```
