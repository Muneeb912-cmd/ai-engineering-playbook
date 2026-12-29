---
name: resume-and-handoff
description: Resume earlier work from reports and the live repo without repeating it, or hand work to another agent/human with a complete, compact brief. Use when continuing a previous session, after a restart, or when delegating.
metadata:
  model-class: standard
---

# Resume and Handoff

## Resuming
1. Read `PROJECT_INDEX.md` → project `PROJECT_CONTEXT.md` → latest relevant task report.
2. Check the live repo: `git status -sb`, `git log -n 5 --oneline`, branch tracking.
3. **Reconcile.** The repo wins over reports. Note any drift (e.g. report says "uncommitted", repo shows pushed).
4. Check environment state if the task needs running services — restarts kill background processes.
5. Continue from the report's "Next steps". Don't redo completed work.

## Handing off
Use the standard brief:
```
TO:
GOAL:
CONTEXT:      paths, branch, commit, relevant findings
DONE SO FAR:  verified facts only
DECISIONS:    including those made in chat, with reasons; approaches tried and rejected
REQUEST:      exact action
ACCEPTANCE:   how the receiver knows it's done
CONSTRAINTS:  don'ts, approvals, deadlines
OPEN RISKS:
```
Use [`templates/HANDOFF.md`](../../templates/HANDOFF.md) for longer handoffs and whenever the receiver is a different model or tool. It has none of your chat, tool memory, or approvals: follow [moving work between models and tools](../../docs/CROSS-MODEL-HANDOFF.md).

## Pitfalls
- Trusting memory or a summary over the current files.
- Pasting whole conversation history into a handoff.
- Handing off without acceptance criteria.
- Leaving a decision the user made in chat out of the brief.
