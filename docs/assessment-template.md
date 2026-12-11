# QA Assessment & Action Plan – Digital Forces Portal
Prepared by Nahuel Torres · December 11, 2026 · 24-hour paid assessment

## Executive summary
3-5 bullets: what I found, the top risks, what I propose for month 1, and the effort in hours.

## 1. Functional map & findings  (weight: deep analysis 25%)
- Map of modules, roles and main flows (link to docs/functional-map.md, roles matrix).
- Findings table: ID | title | severity | status (bug / inconsistency / question).
- What I could not reach and why.

## 2. Risk & test strategy  (weight: prioritization & strategy 20%)
- Risk matrix: area | impact on the plant | likelihood | priority.
- Test levels: API vs UI vs manual exploratory, and why for each area.
- What gets automated first and what stays manual (and why).
- Test data and environment approach (shared dev DB, QA-NT- prefix, staging when ready).

## 3. Framework & CI/CD  (weights: PoC 20%, CI/CD & maintainability 10%)
- Architecture: Playwright + TypeScript, page objects, fixtures per role, API helpers, tags.
- Proof of concept: what it covers, how to run it, result (link to repo, screenshot of the report).
- CI/CD proposal: smoke on every PR, regression after each deploy to staging/nightly, report as artifact, secrets.
- How AI is used: Playwright agents (planner/generator/healer) with human review; what AI does not decide.

## 4. Documentation  (weight: documentation & realistic plan 15%)
- What I created in 3 days: functional map, glossary, roles matrix, API inventory, test cases.
- Proposed living docs and who keeps them updated.

## 5. Action plan & metrics
| Phase | Scope | Deliverables | Estimated hours | Assumptions |
|---|---|---|---|---|
| Week 1-2 | | | | |
| Month 1 | | | | |
| Months 2-3 | | | | |
Metrics: critical flows covered, suite runtime, flaky rate, bugs found before vs after release, escaped defects.
Recommended hours per week per phase (and when it can drop to maintenance).

## 6. Out of scope & assumptions  (weight: communication 10% applies to the whole report)
- Out of scope (e.g. industrial devices/PLCs, performance, mobile).
- Assumptions, each one testable.
- Open questions (closed format) for Rick / Andrés.
