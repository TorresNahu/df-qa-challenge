# Open questions – Digital Forces portal

Unknown behavior that needs an answer from the team before it is tested or turned into a rule.

## API

1. **GET endpoints that change data (CORE v3).** `GET /core/UploadLog/EnqueueTicketSweepJob` and `GET /core/UploadLog/EnqueueTphSweepJob` look like they start background jobs, even though they are GETs. Is it safe to call them on DEV? Until confirmed, automated "read-only GET" checks must never call them (deny-list). (2026-12-09)
2. **GetVersion response shape.** Swagger documents AUTH, ETKT and CORE `Info/GetVersion` as returning a plain `string`, but on DEV they return `{"errorCode", "errorMessage", "response"}` like the other APIs. Which one is the contract: the Swagger or the actual response? (2026-12-09)
3. **F-01 reproduction.** Which Reports endpoint, role and data returned the 500 "reports-api:8080 connection refused"? See `docs/findings.md#f-01`. (2026-12-09)
