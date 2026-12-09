---
name: mapa-funcional
description: Use when exploring a module or screen of the Digital Forces portal to document what it does: screens, roles, fields, rules, data and open questions. Output goes to docs/functional-map.md.
---

# Functional map of a portal module

1. Ask which module or flow to map if it isn't clear (e.g. orders for next day, trucks, a report).
2. Explore it with the Playwright browser tools, logged in with the role given (default: admin). Do not create or delete data unless asked; if you must, use the `QA-NT-` prefix.
3. If the code or Swagger is available, cross-check what the UI shows against the endpoints and validations.
4. Append a section to `docs/functional-map.md` in English with this structure:

```
## <Module>
Purpose: one sentence.
Roles that can see / edit: table role | view | create | edit | delete (mark "unverified" where not tested).
Screens and main actions: bullet list.
Fields and validations: table field | type | required | rules seen | source (UI/API/code).
Business rules observed: numbered, each with its evidence.
Related endpoints: METHOD /path.
Risks: what would hurt the plant if it broke (time, trucks, wrong orders, wrong report numbers).
Open questions: closed questions (yes/no or A/B).
```

5. New terms go to `docs/glossary.md`. Findings that look like bugs go through the `reporte-bug` skill.
6. Never fill a gap with a guess: write "Unknown" and add an open question.
7. At the end, tell me what you mapped, what is uncertain and how long it took.
