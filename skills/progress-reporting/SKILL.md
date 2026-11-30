---
name: progress-reporting
description: Write the task report, update the project context and central index, verify they saved, and produce the final user response. Use at the end of every task, including blocked or partial ones.
---

# Progress Reporting

## Steps
1. **Resolve paths:** `<REPORTS_ROOT>/<project-name>/`. Project name = repo or established name, kebab-case.
2. **Task report:** `YYYY-MM-DD_<project-name>_<task-slug>_REPORT.md` from [`templates/TASK_REPORT.md`](../../templates/TASK_REPORT.md). Never overwrite; use `_02` for a second same-day report on the same task.
3. **PROJECT_CONTEXT.md:** update current phase, verified state, decisions, pending tasks, next action, report link. Keep it concise; separate facts from assumptions.
4. **PROJECT_INDEX.md:** update the project's single row (status, context path, latest report, next action, date).
5. **Re-read** all three files.
6. **Final response:** summary · verification · risks · Git · report paths · next step.

## If the reports root is unavailable
Write `REPORT_PENDING_<date>_<slug>.md` in the repo, state the limitation, and list what must be copied to the central location.

## Pitfalls
- Recording unverified claims ("tests pass") without the observed output.
- Letting PROJECT_CONTEXT grow into a changelog — link reports instead.
- Duplicate index rows.
