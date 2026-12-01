---
name: tech-debt-review
description: Identify, score, prioritize, and track technical debt in a register with evidence and a decision for each item. Use for debt reviews, sprint or release planning, after incidents, or when a change knowingly adds debt.
metadata:
  model-class: standard
---

# Tech Debt Review

## Steps
1. **Load** the existing [debt register](../../templates/TECH_DEBT_REGISTER.md); create it only if missing.
2. **Gather evidence:** change hotspots, repeat bugs, `TODO`/`FIXME`/`HACK` markers, skipped tests, build and CI timings, dependency audit and outdated reports, support end dates.
3. **Classify:** code · design · test · dependency · infrastructure/CI · documentation · security.
   Security vulnerabilities are not ordinary debt: raise them now through [security-review](../security-review/SKILL.md).
4. **Score** each item 1–3:

   | Score | Impact (if left) | Likelihood it bites | Effort to fix |
   |---|---|---|---|
   | 1 | Annoyance | Rarely touched | Hours |
   | 2 | Slows delivery or causes minor bugs | Touched sometimes | Days |
   | 3 | Outage, data loss, or blocked roadmap | Touched often or already failing | Weeks |

   `Priority = Impact × Likelihood` (1–9). At equal priority, do the lower effort first.
5. **Decide:** pay now · pay when touched · accept (review date) · drop.
6. **Slice** "pay now" items into independently shippable steps, each with a measurable result.
7. **Report** the top 3 and what changed since the last review.

## Checks
- Every item states a cost a non-engineer can understand.
- No duplicates; stale items are closed or re-confirmed.

## Pitfalls
- Listing preferences as debt.
- Presenting scores as precise measurements; they only rank.
- Bundling debt paydown into unrelated feature commits.
- A register nobody revisits.
