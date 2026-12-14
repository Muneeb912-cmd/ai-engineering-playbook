---
name: task-intake-and-planning
description: Turn a raw user request into a sized, scoped plan with acceptance criteria and role assignments. Use at the start of any request bigger than a one-line fix.
metadata:
  model-class: standard
---

# Task Intake and Planning

## When to use
At the start of every S/M/L task, or when a request is vague ("make it more flexible", "fix the calendar").

## Steps
1. **Restate** the request as an outcome in one sentence.
2. **Load context:** project index → project context → latest report → `git status`.
3. **Size it:** XS / S / M / L (see `AGENTS.md`). Risky areas (auth, payments, migrations, public exposure, releases) are L regardless of size. Changes to shared code take the tier of what they can break ([impact-analysis](../impact-analysis/SKILL.md)).
4. **Decompose** vague asks into concrete capabilities.
5. **Write acceptance criteria** — observable, testable.
6. **Name what to preserve** (design system, public contracts, existing workflows).
7. **List out-of-scope** items and follow-ups.
8. **Ask** at most 3 focused questions, only if answers change the outcome. Offer options with a recommended default.
9. **Plan** 3–8 steps, each independently verifiable.
10. **Assign roles** for the tier.

## Output template
```
Goal:
Tier:
Acceptance criteria:
Preserve:
Out of scope:
Risks:
Steps:
Roles:
Assumptions:
```

## Pitfalls
- Asking questions you could answer by reading the repo.
- Planning essays for XS tasks.
- Starting implementation while a material question is open.
