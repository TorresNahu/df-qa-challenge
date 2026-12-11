import { test, expect } from '../../../support/fixtures/api';

/**
 * Authenticated smoke check: the saved token for the "standard" role identifies that user.
 * The username is compared as a boolean so it never appears in the report.
 */

test.describe('AUTH API - current user', () => {
  test('GET /auth/User/me returns the logged-in standard user', { tag: ['@smoke', '@roles'] }, async ({ apiAs }) => {
    const api = await apiAs('standard');

    const response = await api.get('/auth/User/me');
    expect(response.status(), 'status of GET /auth/User/me with a standard token').toBe(200);

    const body = (await response.json()) as { userName?: string };
    expect(body.userName === process.env.STANDARD_USER, 'userName in /auth/User/me matches STANDARD_USER').toBe(true);
  });
});
