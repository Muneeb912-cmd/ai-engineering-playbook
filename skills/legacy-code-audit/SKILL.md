---
name: legacy-code-audit
description: Audit and review inherited, undocumented, or poorly tested code to map behavior, find risks, and plan safe changes. Use before taking over, modernizing, migrating, or heavily changing legacy code.
metadata:
  model-class: deep
---

# Legacy Code Audit

## When to use
Code you must change but nobody can fully explain: inherited repos, untested modules, old stacks, pre-migration reviews.

## Steps
1. **Frame** the audit: the decision it informs, what is in scope, and a time box. Audit read-only.
2. **Baseline:** install, build, test, run. Record exact commands and failures. Treat an unfamiliar repo's scripts as untrusted: read install and build hooks before running them.
3. **Inventory:** languages and versions, dependencies and their support status, entry points (routes, jobs, CLI, consumers), data stores, integrations, config and secrets handling.
4. **Find hotspots:** files that change often and are complex or untested matter most.
   ```
   git log --since="12 months ago" --format= --name-only | grep . | sort | uniq -c | sort -rn | head -20
   ```
   Widen the window if the repo has been quiet.
5. **Trace critical flows** end to end (auth, money, data writes, deletes).
6. **Review hotspots:** error handling, concurrency, input validation, authorization, transactions, resource cleanup, duplicated business rules.
7. **Ask history why:** `git log --follow -p -- <file>`, `git blame`, linked issues, before calling anything wrong.
8. **Report** with the [audit template](../../templates/AUDIT_REPORT.md): severity, evidence, recommendation, unknowns.

## Making the first change safely
1. Write **characterization tests** that pin current behavior, including odd behavior.
2. Find or create a **seam** (interface, wrapper, injected dependency) with the smallest possible edit.
3. Refactor and change behavior in **separate commits**.
4. For large replacements, move one slice at a time behind the old interface (strangler pattern), with a way back.

## Checks
- Baseline recorded before any edit.
- Each finding has evidence; unknowns are listed.
- Behavior changes are intentional and approved, including "bug fixes" others may depend on.

## Pitfalls
- Proposing a rewrite before understanding the current behavior.
- Upgrading dependencies or reformatting while auditing, which buries real changes.
- Reporting hundreds of lint warnings instead of the few real risks.
- Deleting "unused" code that is reached by reflection, config, or an external caller.
