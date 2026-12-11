import fs from 'fs';
import path from 'path';
import { test as setup, expect } from '@playwright/test';
import { roles, apiSessionPath, type ApiSession } from '../../fixtures/roles';

/**
 * Logs in once per role through POST /auth/login and saves the bearer token to playwright/.auth/<role>.json.
 * Each login seems to create a token record on the shared DEV database, so a saved token is reused
 * while it is valid for at least MIN_REMAINING_MS more.
 * Tagged @smoke and @regression so it still runs when a run is filtered by either tag.
 * Never log the token, the username or the password.
 */

const MIN_REMAINING_MS = 60 * 60 * 1000;

interface LoginToken {
  token?: string;
  tokenExpirationUTC?: string;
  invalidated?: boolean;
}

function readReusableSession(file: string): ApiSession | undefined {
  if (!fs.existsSync(file)) return undefined;
  try {
    const session = JSON.parse(fs.readFileSync(file, 'utf8')) as ApiSession;
    const remainingMs = Date.parse(session.expiresAt) - Date.now();
    return session.token && remainingMs > MIN_REMAINING_MS ? session : undefined;
  } catch {
    return undefined;
  }
}

for (const role of roles) {
  setup(`authenticate as ${role.name}`, { tag: ['@smoke', '@regression', '@roles'] }, async ({ request }) => {
    const file = apiSessionPath(role);

    const userName = process.env[role.userEnv];
    const password = process.env[role.passwordEnv];
    if (!userName || !password) {
      throw new Error(`${role.userEnv} / ${role.passwordEnv} are not set. Add them to config/.env.<env> (local) or to CI secrets.`);
    }

    // The file only knows the expiry: reuse the token only if the server still accepts it for this user.
    const saved = readReusableSession(file);
    if (saved) {
      const me = await request.get('/auth/User/me', { headers: { Authorization: `Bearer ${saved.token}` } });
      if (me.ok() && ((await me.json()) as { userName?: string }).userName === userName) {
        setup.info().annotations.push({ type: 'session', description: `reused token, expires ${saved.expiresAt}` });
        return;
      }
    }

    const response = await request.post('/auth/login', { data: { userName, password } });
    expect(response.status(), `login status for role ${role.name}`).toBe(200);

    const body = (await response.json()) as { jwt?: LoginToken[] };
    const active = body.jwt?.find((t) => t.token && !t.invalidated);
    expect(active, `active token in login response for role ${role.name}`).toBeTruthy();

    const session: ApiSession = {
      token: active!.token!,
      expiresAt: active!.tokenExpirationUTC ?? '',
    };
    expect(Date.parse(session.expiresAt), `tokenExpirationUTC for role ${role.name}`).toBeGreaterThan(Date.now());

    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(session, null, 2));
    setup.info().annotations.push({ type: 'session', description: `new token, expires ${session.expiresAt}` });
  });
}
