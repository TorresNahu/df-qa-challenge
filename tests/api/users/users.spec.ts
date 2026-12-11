import { test, expect, newUser, findUserId } from '../../../support/fixtures/users-fixture';

/** User create/delete through the AUTH API. Every user is QA-NT- prefixed and removed after the test. */

test.describe('AUTH API - users', () => {
  test('POST /auth/User creates a user that GET by id returns', { tag: ['@regression', '@users'] }, async ({ apiAs, trackCreatedUser }) => {
    const api = await apiAs('standard');
    const user = newUser();
    trackCreatedUser(user.userName);

    const created = await api.post('/auth/User', { data: { ...user, userType: 'Standard' } });
    expect(created.status(), `status of POST /auth/User for ${user.userName}`).toBe(200);

    // The id comes from the user list: the POST response carries an empty userDbId (F-03).
    const userDbId = await findUserId(api, user.userName);
    expect(userDbId, `${user.userName} in GET /auth/User`).toBeTruthy();

    const fetched = await api.get(`/auth/User/${userDbId}`);
    expect(fetched.status(), `status of GET /auth/User/${userDbId}`).toBe(200);
    expect((await fetched.json()) as { userName?: string }).toMatchObject({ userName: user.userName });
  });

  test("POST /auth/User returns the new user's id", { tag: ['@regression', '@users'] }, async ({ apiAs, trackCreatedUser }) => {
    // Known issue: the response carries an empty userDbId, see docs/findings.md#f-03.
    // Remove test.fail() once the API returns the real id (Playwright then reports this test as passing unexpectedly).
    test.fail();
    const api = await apiAs('standard');
    const user = newUser();
    trackCreatedUser(user.userName);

    const created = await api.post('/auth/User', { data: { ...user, userType: 'Standard' } });
    expect(created.status(), `status of POST /auth/User for ${user.userName}`).toBe(200);

    const { userDbId } = (await created.json()) as { userDbId?: string };
    expect(userDbId, 'userDbId in the POST /auth/User response').toBe(await findUserId(api, user.userName));
  });

  test('DELETE /auth/User removes the user', { tag: ['@regression', '@users'] }, async ({ apiAs, apiUser }) => {
    const api = await apiAs('standard');

    const deleted = await api.delete('/auth/User', { data: { userDbId: apiUser.userDbId } });
    expect(deleted.status(), `status of DELETE /auth/User for ${apiUser.userName}`).toBe(200);

    const fetched = await api.get(`/auth/User/${apiUser.userDbId}`);
    expect(fetched.status(), `status of GET /auth/User/${apiUser.userDbId} after delete`).toBe(404);
  });
});
