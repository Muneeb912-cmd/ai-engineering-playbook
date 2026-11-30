# Skills

Skills are repeatable procedures an agent loads **when the task calls for them**. Each lives in its own folder with a `SKILL.md` whose YAML front matter (`name`, `description`) tells the agent when to use it. This format is used by several agent tools; for others, reference the files from your instructions (see [docs/INTEGRATIONS.md](../docs/INTEGRATIONS.md)).

| Skill | Use when | Primary roles |
|---|---|---|
| [task-intake-and-planning](task-intake-and-planning/SKILL.md) | Starting any non-trivial request | Orchestrator, Product Analyst |
| [codebase-reconnaissance](codebase-reconnaissance/SKILL.md) | Entering an unfamiliar repo or module | Implementer, Architect |
| [resume-and-handoff](resume-and-handoff/SKILL.md) | Continuing earlier work or passing work on | Orchestrator, Scribe |
| [implementation-loop](implementation-loop/SKILL.md) | Writing or changing code | Implementer |
| [debugging-root-cause](debugging-root-cause/SKILL.md) | Something is broken and the cause is unknown | Implementer, QA |
| [verification-and-self-review](verification-and-self-review/SKILL.md) | Before claiming anything works | QA, Code Reviewer |
| [ui-design-system](ui-design-system/SKILL.md) | Building or changing UI | UI/UX Reviewer, Implementer |
| [security-review](security-review/SKILL.md) | Auth, data access, uploads, public exposure | Security Reviewer |
| [git-workflow](git-workflow/SKILL.md) | Committing, pushing, PRs, repo creation | DevOps / Release |
| [local-environment](local-environment/SKILL.md) | Starting/restarting DBs, APIs, dev servers | DevOps / Release |
| [progress-reporting](progress-reporting/SKILL.md) | End of every task | Scribe |

## Writing a new skill

```markdown
---
name: kebab-case-name
description: One or two sentences — what it does and exactly when to use it.
---

# Title

## When to use
## Steps
## Checks
## Pitfalls
```

Keep skills procedural and short. Put background knowledge in `rules/`, not in skills.
