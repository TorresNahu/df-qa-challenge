# Findings – Digital Forces portal (DEV)

Findings found during QA. Ids are stable; tests that cover a known finding link to it.
"Bug" means the expected behavior is a confirmed rule; otherwise the finding is an "Inconsistency".

<a id="f-01"></a>
### F-01: Reports API returns 500 (reports-api:8080 connection refused)
Type: Inconsistency (expected behavior not yet confirmed by the team)
Status: Open, not reproduced on 2026-12-09. Covered by `tests/api/health.spec.ts` (Reports API - v1), skipped with `test.fixme()` until it is reproducible.
Severity: High (provisional): if the Reports API is down, no report can be generated for any plant.
Environment: dev, first seen before 2026-12-09 (date not recorded), role unknown
Steps:
1. Not recorded. Original report: a call to the Reports API returned HTTP 500 with "reports-api:8080 connection refused". Endpoint, role and request data still to be captured.
Expected: HTTP 200 from the Reports API (source: assumption, same behavior as the other APIs)
Actual: HTTP 500, message "reports-api:8080 connection refused" (as reported; no evidence captured yet)
Evidence:
- Original occurrence: none captured.
- Re-check 2026-12-09, no token: `GET /reports/Info/GetVersion` returned 200 four times (once earlier that day, three times at 18:38:08–18:38:10 UTC), 0.5–0.6 s, body `"DB:True Version: de1a662d…, BuiltAt: 2026_12_04T21_30_43Z"`.
Likely cause (hypothesis): `reports-api:8080` looks like an internal service name behind the API gateway. The gateway could not reach the Reports service at that moment (container down or restarting), so the problem may be intermittent rather than in a specific endpoint.
Question for the team (yes/no): Was the Reports service restarted or redeployed on DEV around the time of the 500?

<a id="f-02"></a>
### F-02: Show-password button on the login page has no accessible name
Type: Inconsistency (accessibility requirements for the portal not yet confirmed by the team)
Status: Open
Severity: Low: login still works; screen reader and voice-control users cannot tell what the button does.
Environment: dev, 2026-12-11, no login needed (/login)
Steps:
1. Open `/login`.
2. Inspect the accessibility tree of the login form (Playwright `ariaSnapshot()`, or the browser's accessibility panel).
Expected: The icon button next to the Password field has a name such as "Show password" (source: assumption, based on WCAG 2.2 success criterion 4.1.2 "Name, Role, Value").
Actual: It is exposed as `button` with no name: no `aria-label`, `aria-labelledby`, `title` or text. Its only content is the `VisibilityIcon` SVG.
Evidence: accessibility tree on 2026-12-11 14:43 UTC (Chromium, Playwright 1.65.2): `textbox "Login ID"`, `textbox "Password"`, `button` (no name), `button "Forgot Password" [disabled]`, `button "Sign In"`.
Likely cause (hypothesis): an icon-only MUI `IconButton` rendered without an `aria-label`.
Question for the team (yes/no): Does the portal need to meet WCAG 2.2 AA?

<a id="f-03"></a>
### F-03: POST /auth/User returns an empty userDbId for the user it creates
Type: Inconsistency (the response content is not documented beyond its type)
Status: Open. Covered by `tests/api/users/users.spec.ts` ("POST /auth/User returns the new user's id", marked `test.fail()`).
Severity: Low: users are created correctly, but a client cannot use the response to refer to the new user and needs a second lookup.
Environment: dev, 2026-12-11, role standard (userType "Standard", visibility "Global"), API only
Steps:
1. `POST /auth/User` with a bearer token and body `{ "userName": "QA-NT-user-<suffix>", "userType": "Standard", "fullName": "...", "email": "qa-nt-user-<suffix>@example.com", "title": "...", "nickName": "..." }`.
2. Read `userDbId` in the response.
3. `GET /auth/User` and find the same `userName`.
Expected: Status 200 and the response's `userDbId` is the id of the created user (source: assumption; Swagger documents the 200 response as `UserProfileDTO`, which has `userDbId`).
Actual: Status 200, `userDbId` is `00000000-0000-0000-0000-000000000000`. The user exists with a real id: `GET /auth/User/00000000-…` returns 404, while `GET /auth/User` lists it with its own id and state `Invited`.
Evidence: test run on 2026-12-11 ~17:42 UTC. Three users created in that run (`QA-NT-user-1797010926849-z0yx`, `QA-NT-user-1797010926853-erjq`, `QA-NT-user-1797010927198-9gko`) all got the empty id in the response and real ids in the list (`2b8fbb12-…`, `419e8ada-…`, `11e26d21-…`); they were deleted by id afterwards (DELETE 200, then GET 404).
Likely cause (hypothesis): the endpoint returns the request DTO (whose `userDbId` is the default empty Guid) instead of the saved entity.
Question for the team (yes/no): Should `POST /auth/User` return the created user's `userDbId`?
