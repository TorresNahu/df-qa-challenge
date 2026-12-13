# Digital Forces portal – QA automation

Playwright + TypeScript test suite for the Digital Forces portal: API tests against the backend (Swagger) and UI tests against the React frontend. UI tests run on Chromium.

## Requirements

- Node.js LTS (CI uses the current LTS; tested locally on Node 22) and npm
- Access to the portal and API of the environment you test, and a test user

## Setup

```bash
npm ci
npx playwright install --with-deps chromium
```

Create the environment file from the template and fill in the values:

```bash
cp config/.env.example config/.env.dev
```

| Key | Value |
| --- | --- |
| `BASE_URL` | Portal root, no path |
| `BASE_API_URL` | API gateway root, no path |
| `STANDARD_USER` / `STANDARD_PASSWORD` | Test user with userType "Standard" |

`config/.env.*` files are git-ignored: never commit them. The run stops at startup if a key is missing.

## Running the tests

Scripts are named `<env>:<action>`:

| Command | What it runs |
| --- | --- |
| `npm run dev:test` | All tests against dev |
| `npm run stg:test` | All tests against stg (needs `config/.env.stg`) |
| `npm run dev:api` | API tests only (health checks + authenticated API), dev |
| `npm run stg:api` | API tests only, stg |
| `npm run dev:debug` | All tests against dev in the Playwright debugger |
| `npm run typecheck` | TypeScript check, no tests |

You don't need to log in by hand: setup projects log in once per role (API and UI), save the session, and every test reuses it.

### Filtering

Add Playwright options after `--`:

```bash
npm run dev:test -- --grep @smoke                 # by tag
npm run dev:test -- --grep "@users"               # one area
npm run dev:test -- tests/ui/homepage.spec.ts     # one file
npm run dev:test -- -g "creates a user"           # one test by name
npm run dev:debug -- --grep @homepage             # debug one area
```

Every test has `@smoke` or `@regression` plus an area tag: `@health`, `@roles`, `@users`, `@homepage`, `@reports`.

### Reports and traces

```bash
npx playwright show-report .playwright/report     # last HTML report
npx playwright test --ui                          # UI mode (TEST_ENV defaults to dev)
```

A trace is kept for each failed test (locally only). Open it from the HTML report or with `npx playwright show-trace <path>`.

All generated output (report, traces, saved sessions) goes to the hidden, git-ignored `.playwright/` folder.

## Project layout

```
tests/
  api/              API tests and the API login setup
  ui/               UI tests and the UI login setup
  seed.spec.ts      starting point for the Playwright Test Agents
support/
  pages/            page objects (each extends BasePage)
  fixtures/         fixtures: page objects, API client per role, test data
config/             .env.example (template); .env.<env> files are local
specs/              test plans written by the planner agent
.github/workflows/  CI pipeline
```

Coding rules (locators, tags, test data, findings) are in `CLAUDE.md` and the page-objects skill in `.claude/skills/page-objects/`.

## CI

`.github/workflows/playwright.yml` runs on GitHub Actions: install, type check, API tests, UI tests, then uploads the HTML reports. It needs these repository settings:

- Variables: `BASE_URL`, `BASE_API_URL`
- Secrets: `STANDARD_USER`, `STANDARD_PASSWORD`
