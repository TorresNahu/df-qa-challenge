import path from 'path';

/**
 * Test users, one per role. Credentials come from config/.env (local) or CI secrets.
 * Add a role here when the team confirms it exists (see docs/open-questions.md).
 */
export interface Role {
  /** Short id, also used for the session file name. */
  name: string;
  /** Env variable that holds the username. */
  userEnv: string;
  /** Env variable that holds the password. */
  passwordEnv: string;
}

export const roles: Role[] = [
  // userType "Standard", visibility "Global" (seen in the login response on 2026-12-09).
  { name: 'standard', userEnv: 'STANDARD_USER', passwordEnv: 'STANDARD_PASSWORD' },
];

/** Saved API session: the bearer token and when it expires. Never log its content. */
export interface ApiSession {
  token: string;
  /** ISO date from the login response (tokenExpirationUTC). */
  expiresAt: string;
}

/** playwright/.auth/<role>.json, gitignored. */
export function apiSessionPath(role: Role | string): string {
  const name = typeof role === 'string' ? role : role.name;
  return path.resolve(__dirname, '..', 'playwright', '.auth', `${name}.json`);
}

/** playwright/.auth/<role>.ui.json: browser storageState (token in localStorage "jwt"), gitignored. */
export function uiSessionPath(role: Role | string): string {
  const name = typeof role === 'string' ? role : role.name;
  return path.resolve(__dirname, '..', 'playwright', '.auth', `${name}.ui.json`);
}
