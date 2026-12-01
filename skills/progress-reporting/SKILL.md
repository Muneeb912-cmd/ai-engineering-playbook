---
name: progress-reporting
description: Write the task record for its tier, update the project context and central index, verify they saved, and produce the final user response. Use at the end of every task, including blocked or partial ones.
metadata:
  model-class: light
---

# Progress Reporting

## Steps
For a completed XS task, add one line under "Small changes" in `PROJECT_CONTEXT.md` instead of writing a report ([rule 07](../../rules/07-reporting-and-continuity.md#what-to-write-by-tier)). Redact and scan every record first with [safe-record-keeping](../safe-record-keeping/SKILL.md).

1. **Resolve paths:** `<REPORTS_ROOT>/<project-name>/`. Project name = repo or established name, kebab-case.
2. **Task report:** `YYYY-MM-DD_<project-name>_<task-slug>_REPORT.md` from [`templates/TASK_REPORT.md`](../../templates/TASK_REPORT.md). Never overwrite; use `_02` for a second same-day report on the same task.
3. **PROJECT_CONTEXT.md:** update current phase, verified state, decisions, pending tasks, next action, report link. Keep it concise; separate facts from assumptions.
4. **PROJECT_INDEX.md:** update the project's single row (status, context path, latest report, next action, date).
5. **Re-read** all three files.
6. **Final response:** summary · verification · risks · Git · report paths · next step.

## If the reports root is unavailable
Follow the [fallback in rule 07](../../rules/07-reporting-and-continuity.md#if-the-reports-root-is-unavailable): keep the pending report out of Git, give its path, and list what must be copied.

## Pitfalls
- Recording unverified claims ("tests pass") without the observed output.
- Letting PROJECT_CONTEXT grow into a changelog — link reports instead.
- Duplicate index rows.
