import type { Response } from '@playwright/test';
import { test, expect, newUser } from '../../support/fixtures/users-fixture';

/**
 * User create/delete through the Users screen. Users are QA-NT- prefixed, use @example.com emails
 * and are deleted through the API after the test (users-fixture).
 */

const isUsersCall = (method: string) => (r: Response) =>
  r.request().method() === method && new URL(r.url()).pathname.endsWith('/auth/User');

test.describe('Users screen', () => {
  test('creates a user from the Create user form', { tag: ['@regression', '@users'] }, async ({ page, usersPage, trackCreatedUser }) => {
    const user = newUser();
    trackCreatedUser(user.userName); // registered before submitting, so it is deleted even if the test stops halfway
    await usersPage.goto();

    const createResponse = page.waitForResponse(isUsersCall('POST'));
    await usersPage.createUser(user);
    expect((await createResponse).status(), `status of POST /auth/User for ${user.userName}`).toBe(200);

    await expect(usersPage.userModal).toBeHidden();
    await usersPage.search(user.email);
    await expect(usersPage.usersTable).toContainText(user.userName);
  });

  test('deletes a user from the row menu', { tag: ['@regression', '@users'] }, async ({ page, usersPage, apiUser }) => {
    await usersPage.goto();
    await usersPage.search(apiUser.email);
    await expect(usersPage.usersTable).toContainText(apiUser.userName);

    const deleteResponse = page.waitForResponse(isUsersCall('DELETE'));
    await usersPage.deleteUser();
    expect((await deleteResponse).status(), `status of DELETE /auth/User for ${apiUser.userName}`).toBe(200);

    await expect(usersPage.usersTable).toContainText('No users found matching your search.');
  });
});
