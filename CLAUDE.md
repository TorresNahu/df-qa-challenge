# CLAUDE.md – Digital Forces portal QA

## What this repo is
QA automation for the Digital Forces "portal" (React frontend, Java backend with Swagger). Paid 3-day challenge (Dec 9-11, 2026), then the base of the real suite. Owner: Nahuel Torres.

## Stack
- Playwright + TypeScript, `@playwright/test`
- Playwright Test Agents in `.claude/agents/` (planner, generator, healer)
- GitHub Actions workflow in `.github/workflows/playwright.yml` (prepared; no pipeline access during the challenge)

## Commands
- Install: `npm ci && npx playwright install --with-deps chromium`
- All tests: `npx playwright test` (dev by default)
- Scripts are named `<env>:<action>`: `npm run dev:test` / `npm run stg:test`, `npm run dev:debug`; filters go after `--`, e.g. `npm run stg:test -- --grep @smoke`
- API only: `npm run dev:api` / `npm run stg:api`
- Smoke: `npx playwright test --grep @smoke`
- Debug: `npx playwright test --ui` / open traces with `npx playwright show-trace`; last report: `npx playwright show-report .playwright/report`

## Layout
- `tests/ui/` UI specs, `tests/api/` API specs, `tests/seed.spec.ts` login seed for the agents
- `support/pages/` page objects (one class per page or major component); every page extends `BasePage` (see the `page-objects` skill)
- `support/fixtures/` custom fixtures (auth per role, API client, test data)
- `specs/` Markdown test plans from the planner (review before generating)
- `docs/` functional map, glossary, roles matrix, API inventory, findings
- `notes/` daily notes and hours log (not for the client)

## Rules
- Credentials only in `config/.env.<env>` (gitignored; template `config/.env.example`). Select the environment with `TEST_ENV` (default `dev`). Never print, log or commit them.
- Shared dev database: create data only with the prefix `QA-NT-` and delete only that data.
- Locators: `getByTestId` > `getByRole` > `getByLabel`. No XPath, no CSS chains tied to layout.
- Page locators are `readonly` fields assigned in the constructor; tests use those fields and never call `page.getBy…` directly. No assertions in page objects.
- Tests get page objects from fixtures (`support/fixtures/login-fixture.ts` or an area fixture that extends it), never with `new`.
- Comments explain the why the code cannot show (workarounds, known bugs, non-obvious choices); complex logic always gets one. No comments that restate the code.
- No `waitForTimeout`. Use web-first assertions (`await expect(...)`) and `waitForResponse` set up before the action.
- Create test data through the API, not the UI, unless the UI flow is what is being tested.
- One behavior per test; tag every test `@smoke` or `@regression` plus an area tag (`@orders`, `@reports`, `@roles`, `@users`, `@homepage`, `@health`).
- One stored session per role (`storageState`) created in a setup project.
- Never change an assertion to make a test pass. If the app looks wrong, write it up as a finding in `docs/findings.md` and mark the test `test.fail()` with a link to the finding.
- Healer agent: may fix locators and waits only. Any change to expected values needs my review.
- Do not invent business rules. Unknown behavior goes to `docs/open-questions.md`.
- Always respond in English, even when I write in Spanish. All files, docs, code comments and commit messages in English.

## Review workflow (mandatory)
- Before changing any file, show a short plan: which files, what changes and why. Wait for my explicit "go".
- Make changes in small steps (one file or one test at a time) and stop after each step so I can review the diff.
- Never commit, push or open a PR unless I ask.
- If you find something that needs fixing while doing another task, report it and ask; don't fix it on the side.