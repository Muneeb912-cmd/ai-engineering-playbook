# <Change Name> — Migration Ledger

> One per large-scale change, stored privately beside `PROJECT_CONTEXT.md`. Update it after every batch: the next session resumes from here.
> Procedure: the playbook `large-scale-change` skill.
> Last updated: YYYY-MM-DD

## Goal
Old → new, and why.

## Measure
- **Count command:** `...`
- **Baseline:** N on `<commit>` (YYYY-MM-DD)
- **Ratchet:** where new uses are blocked (lint rule, CI check, allow-list path); seen failing on YYYY-MM-DD

## Phases
- [ ] Expand: new path works beside the old
- [ ] Ratchet in place and seen failing
- [ ] Codemod tested on fixtures
- [ ] Batches merged (table below)
- [ ] Outside consumers moved (evidence)
- [ ] Contract: old path removed, approved by <owner>

## Batches
| # | Scope (package / owner) | Count before → after | PR / commit | Affected tests (observed) | Status | Rollback |
|---|---|---|---|---|---|---|

## Exceptions
| Location | Why the codemod can't handle it | Plan |
|---|---|---|

## Outside consumers
| Consumer | How verified | Moved? |
|---|---|---|
