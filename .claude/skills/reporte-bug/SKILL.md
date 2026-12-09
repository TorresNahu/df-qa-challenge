---
name: reporte-bug
description: Use when I find something that looks wrong in the portal and want a reproducible bug report or finding with evidence. Appends to docs/findings.md.
---

# Finding / bug report

1. Reproduce it once more if possible (browser tools or API). Capture: URL, role, data used, request/response if relevant, screenshot or trace path.
2. Check if the code or Swagger explains it (UI-only validation? backend rule?). Say where the likely cause is, as a hypothesis.
3. Append to `docs/findings.md` in English:

```
### F-<n>: <short title>
Severity: Critical / High / Medium / Low  (impact on plant operations, not on looks)
Environment: dev, <date>, role <role>
Steps:
1. ...
Expected: ... (source: confirmed rule / assumption)
Actual: ...
Evidence: <file or request id>
Likely cause (hypothesis): ...
Question for the team (yes/no): ...
```

4. If the expected behavior isn't confirmed, call it an "Inconsistency" not a "Bug".
5. Neutral tone: describe behavior, never blame people.
