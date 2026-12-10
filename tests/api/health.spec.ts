import { test, expect, type APIResponse } from '@playwright/test';
import { apis } from './data/apis';

/**
 * API health checks against the DEV environment.
 * Read-only GETs, no browser, no login. Run with `npm run test:api`.
 */

if (!process.env.BASE_API_URL) {
  throw new Error('BASE_API_URL is not set. Add it to config/.env (local) or to the CI environment.');
}

const MAX_RESPONSE_MS = 3_000;
const REQUEST_TIMEOUT_MS = 10_000;

/**
 * GetVersion bodies seen on DEV look like {"errorCode":0,"errorMessage":"","response":"... Version: <sha>, BuiltAt: ..."}.
 * Swagger documents some of them as a plain string, so accept both shapes.
 */
async function readVersionText(response: APIResponse): Promise<string> {
  const raw = await response.text();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed === 'string') return parsed;
    if (parsed && typeof parsed === 'object' && 'response' in parsed) {
      return String((parsed as { response: unknown }).response ?? '');
    }
  } catch {
    // Not JSON: treat the body as plain text.
  }
  return raw;
}

for (const api of apis) {
  test.describe(api.name, () => {
    const title = `GetVersion returns 200 with a version in under ${MAX_RESPONSE_MS / 1000} s`;
    const details = { tag: ['@smoke', '@health', ...(api.tags ?? [])] };

    const body = async ({ request }: { request: import('@playwright/test').APIRequestContext }) => {
      const started = Date.now();
      const response = await request.get(api.versionPath, {
        headers: api.headers,
        timeout: REQUEST_TIMEOUT_MS,
      });
      const elapsedMs = Date.now() - started;

      expect(response.status(), `status of GET ${api.versionPath}`).toBe(200);
      expect(elapsedMs, `response time of GET ${api.versionPath} (ms)`).toBeLessThan(MAX_RESPONSE_MS);

      const versionText = await readVersionText(response);
      const version = versionText.match(/Version:\s*([^,\s]+)/)?.[1] ?? '';
      expect(version, `version in "${versionText}"`).not.toBe('');
    };

    if (api.knownIssue) {
      // Known bug, see docs/findings.md#f-01 (Reports API: 500, reports-api:8080 connection refused).
      // Skipped with fixme so CI stays green; remove knownIssue from tests/api/data/apis.ts once fixed.
      test.fixme(title, {
        ...details,
        annotation: { type: 'issue', description: `${api.knownIssue.findingId}: ${api.knownIssue.summary} (docs/findings.md)` },
      }, body);
    } else {
      test(title, details, body);
    }
  });
}

test.describe('Auth guard', () => {
  test('protected GET without a token returns 401', { tag: ['@smoke', '@health'] }, async ({ request }) => {
    const response = await request.get('/auth/User/me', { timeout: REQUEST_TIMEOUT_MS });

    expect(response.status(), 'status of GET /auth/User/me without a token').toBe(401);
  });
});
