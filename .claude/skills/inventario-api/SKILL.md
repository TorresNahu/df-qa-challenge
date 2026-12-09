---
name: inventario-api
description: Use when given the Swagger/OpenAPI of the Digital Forces portal to build an inventory of endpoints with auth, roles and risk, and to pick API test candidates. Output goes to docs/api-inventory.md.
---

# API inventory from Swagger

1. Read the Swagger JSON/URL I provide (if it needs auth, ask me to save it as `docs/swagger.json`; never ask for my password).
2. Build `docs/api-inventory.md` in English:
   - Summary: number of endpoints per tag/area, auth scheme.
   - Table: area | METHOD | path | purpose | auth/roles (as documented or "unknown") | writes data? | risk (High/Med/Low) | test priority.
   - Risk is High when the endpoint changes orders, trucks, schedules, users/permissions, or feeds a report total.
3. List gaps in the spec: missing response schemas, undocumented error codes, no role info, inconsistent naming.
4. Propose the first 5-8 API tests (happy path + one negative each: 401/403, 400 validation, 404), aimed at the high-risk endpoints.
5. Do not call write endpoints against dev unless I say so. Read-only GETs are fine.
6. Summarize for me: what's high risk and what I should ask Martín.
