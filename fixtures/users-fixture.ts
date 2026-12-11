import type { APIRequestContext } from '@playwright/test';
import { test as loginTest } from './login-fixture';
import { UsersPage, type NewUser } from '../pages/UsersPage';

/**
 * Users area fixture. Every user created here is QA-NT- prefixed, uses an @example.com email
 * (reserved domain, no real mail) and is deleted through the API after the test, even when it fails.
 */

export interface CreatedUser extends NewUser {
  userDbId: string;
}

/** Unique QA-NT test user data. */
export function newUser(): NewUser {
  const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  return {
    userName: `QA-NT-user-${suffix}`,
    title: 'QA-NT Tester',
    fullName: `QA-NT User ${suffix}`,
    email: `qa-nt-user-${suffix}@example.com`,
    nickName: `QA-NT ${suffix}`,
  };
}

/**
 * Real userDbId of a user, looked up by userName in GET /auth/User.
 * POST /auth/User returns an empty userDbId (finding F-03), so the response cannot be trusted for it.
 */
export async function findUserId(api: APIRequestContext, userName: string): Promise<string | undefined> {
  const response = await api.get('/auth/User');
  if (!response.ok()) throw new Error(`GET /auth/User failed: ${response.status()}`);
  const { results } = (await response.json()) as { results?: { userName?: string; userDbId?: string }[] };
  return results?.find((u) => u.userName === userName)?.userDbId;
}

/** Deletes a test user by userName. Not in the list means already deleted; any other failure names the user left behind. */
async function deleteUserByName(api: APIRequestContext, userName: string) {
  const userDbId = await findUserId(api, userName);
  if (!userDbId) return;
  const response = await api.delete('/auth/User', { data: { userDbId } });
  if (!response.ok()) {
    throw new Error(`Cleanup failed: user ${userName} (${userDbId}) was not deleted, status ${response.status()}. Delete it by hand.`);
  }
}

type UsersFixture = {
  usersPage: UsersPage;
  /** A user created through the API before the test and deleted after it. */
  apiUser: CreatedUser;
  /** Register a user created during the test (e.g. through the UI) so it is deleted after it. */
  trackCreatedUser: (userName: string) => void;
};

export const test = loginTest.extend<UsersFixture>({
  usersPage: async ({ page }, use) => {
    await use(new UsersPage(page));
  },

  apiUser: async ({ apiAs }, use) => {
    const api = await apiAs('standard');
    const user = newUser();
    const response = await api.post('/auth/User', { data: { ...user, userType: 'Standard' } });
    if (!response.ok()) {
      throw new Error(`Creating test user ${user.userName} failed: ${response.status()} ${await response.text()}`);
    }
    const userDbId = await findUserId(api, user.userName);
    if (!userDbId) throw new Error(`Test user ${user.userName} was created but is not in GET /auth/User.`);

    await use({ ...user, userDbId });

    await deleteUserByName(api, user.userName);
  },

  trackCreatedUser: async ({ apiAs }, use) => {
    const created: string[] = [];
    await use((userName) => {
      created.push(userName);
    });
    if (created.length) {
      const api = await apiAs('standard');
      for (const userName of created) await deleteUserByName(api, userName);
    }
  },
});

export { expect } from '@playwright/test';
