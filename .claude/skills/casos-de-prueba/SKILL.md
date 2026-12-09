---
name: casos-de-prueba
description: Use when writing test cases for a portal module or feature from the functional map, a user story or my notes. Produces prioritized test cases ready for Jira and for automation.
---

# Test cases

Input: a module/feature plus its section in `docs/functional-map.md` (read it first).

Write in English to `docs/test-cases/<module>.md`:

| ID | Title | Priority (P1-P3) | Type (smoke/regression) | Preconditions (role, data) | Steps | Expected result | Automate? (yes/no/later) |

Rules:
- Priority by risk to the plant: P1 if a failure stops orders, trucks, schedules or gives wrong report numbers; P2 for wrong data in non-critical places; P3 for cosmetic.
- Cover: happy path, negative and validation cases, boundaries (dates around the next-day cutoff, Chicago vs Argentina time zones, empty/one/many records), and role permissions (allowed and denied).
- For reports: expected values come from a query or API call with the same rules, not from the screen.
- Expected results must be based on confirmed behavior. If unconfirmed, write "TBC" and add the question to `docs/open-questions.md`.
- No duplicates: check existing files in `docs/test-cases/` first.
- Mark which cases go to the PoC automation (at most 3-4 during the challenge).

Show me the draft; I approve before anything goes to Jira or to code.
