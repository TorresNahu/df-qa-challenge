import fs from 'fs';
import { test as base, type APIRequestContext } from '@playwright/test';
import { roles, apiSessionPath, type ApiSession } from './roles';

/**
 * API fixtures for authenticated tests.
 *
 *   import { test, expect } from '../../fixtures/api';
 *   test('...', async ({ apiAs }) => {
 *     const api = await apiAs('standard');
 *     const res = await api.get('/auth/User/me');
 *   });
 *
 * Tokens come from playwright/.auth/<env>/<role>.json, written by tests/api/auth.setup.ts.
 * Never log the token or the Authorization header.
 */

type ApiAs = (roleName: string) => Promise<APIRequestContext>;

function readSession(roleName: string): ApiSession {
  const file = apiSessionPath(roleName);
  if (!fs.existsSync(file)) {
    throw new Error(`No saved session for role "${roleName}". Run the api-setup project first (it runs automatically as a dependency of the api project).`);
  }
  const session = JSON.parse(fs.readFileSync(file, 'utf8')) as ApiSession;
  if (!session.token || Date.parse(session.expiresAt) <= Date.now()) {
    throw new Error(`Saved session for role "${roleName}" is missing or expired. Run the api-setup project again.`);
  }
  return session;
}

export const test = base.extend<{ apiAs: ApiAs }>({
  apiAs: async ({ playwright }, use) => {
    const contexts: APIRequestContext[] = [];

    await use(async (roleName) => {
      if (!roles.some((r) => r.name === roleName)) {
        throw new Error(`Unknown role "${roleName}". Known roles: ${roles.map((r) => r.name).join(', ')} (fixtures/roles.ts).`);
      }
      const { token } = readSession(roleName);
      const context = await playwright.request.newContext({
        // Always the API host: in UI projects the project baseURL is the portal.
        baseURL: process.env.BASE_API_URL,
        extraHTTPHeaders: { Authorization: `Bearer ${token}` },
      });
      contexts.push(context);
      return context;
    });

    await Promise.all(contexts.map((c) => c.dispose()));
  },
});

export { expect } from '@playwright/test';
