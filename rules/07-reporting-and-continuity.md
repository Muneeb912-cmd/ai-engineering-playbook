# 07 — Reporting and Continuity

Code is not the only deliverable. **Verified continuity** — the ability for any human or AI to pick up exactly where you left off — is part of done.

## Configure the reports root
Pick one central location per developer or team and record it in your agent instructions:

```
REPORTS_ROOT = G:\Reports          # example (Windows)
REPORTS_ROOT = ~/reports            # example (macOS/Linux)
REPORTS_ROOT = docs/reports         # example (in-repo, team-shared)
```

## Layout

```
<REPORTS_ROOT>/
├── PROJECT_INDEX.md                                   # one row per project
└── <project-name>/
    ├── PROJECT_CONTEXT.md                             # durable handoff source
    └── YYYY-MM-DD_<project-name>_<task-slug>_REPORT.md
```

Naming:
- Date = report creation date, `YYYY-MM-DD`.
- `<project-name>` and `<task-slug>` in lowercase kebab-case; slug short but specific (`pwa-guest-chat-fix`).
- Never overwrite an earlier report. Same task, same day, second report → `_02`, `_03`.

Templates: [`templates/`](../templates/).

## After every task (including blocked or partial)
1. Write the task report.
2. Update `PROJECT_CONTEXT.md`.
3. Update the project's row in `PROJECT_INDEX.md`.
4. **Re-read the files** to verify they were actually saved.
5. Give the paths in the final response.

## Every task report records
1. Summary and original requirement
2. Scope and acceptance criteria
3. Repository path, branch, Git state
4. Files changed and what changed in each
5. Key decisions and why
6. Checks run — commands and observed results
7. Review findings and remaining risks
8. Incomplete work, blockers, dependencies
9. Commit / PR / deployment status — only if verified
10. Exact next steps

## PROJECT_CONTEXT.md stays concise and current
Purpose, repo path(s), stack, setup refs, architecture, verified current state, key modules, decisions and constraints, milestones, current work, known bugs and debt, prioritized pending tasks, next action, links to reports. Distinguish **facts** from **assumptions**.

## Resuming work
1. Read `PROJECT_INDEX.md` → `PROJECT_CONTEXT.md` → latest relevant report.
2. Check the live repo and `git status`. The repo wins over stale reports.
3. Reconcile, then continue without repeating completed work.

## If the reports root is unavailable
Don't silently skip. Save a clearly named temporary report inside the repo, state the limitation, and say what must be copied later. Never pretend the central report was updated.
