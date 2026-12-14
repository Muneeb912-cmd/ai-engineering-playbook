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
| [secrets-management](secrets-management/SKILL.md) | Storing, scanning, rotating, or leaked secrets | Security Reviewer, CI/CD Engineer |
| [supply-chain-security](supply-chain-security/SKILL.md) | Dependencies, advisories, periodic security posture | Security Reviewer, Tech Debt Reviewer |
| [code-hardening](code-hardening/SKILL.md) | Obfuscating and hardening release builds | Security Reviewer, DevOps / Release |
| [incident-response](incident-response/SKILL.md) | Suspected breach or serious production failure | Security Reviewer, Orchestrator |
| [safe-record-keeping](safe-record-keeping/SKILL.md) | Storing, protecting, or sharing records | Scribe, Security Reviewer |
| [clean-code](clean-code/SKILL.md) | Writing lean code, cleanup, refactoring | Implementer, Code Reviewer |
| [legacy-code-audit](legacy-code-audit/SKILL.md) | Auditing inherited or untested code | Legacy Code Auditor, Architect |
| [tech-debt-review](tech-debt-review/SKILL.md) | Scoring and prioritizing technical debt | Tech Debt Reviewer |
| [cicd-pipeline](cicd-pipeline/SKILL.md) | Building, securing, or speeding up CI/CD | CI/CD Engineer |
| [testing-strategy](testing-strategy/SKILL.md) | Planning or repairing tests | QA, Implementer |
| [api-design](api-design/SKILL.md) | Adding or changing contracts | Architect, Implementer |
| [performance](performance/SKILL.md) | Slowness, cost, or scale | Implementer, Architect |
| [observability-operations](observability-operations/SKILL.md) | Production visibility and recovery | DevOps / Release, Architect |
| [data-privacy](data-privacy/SKILL.md) | Personal data handling | Security Reviewer, Product Analyst |
| [model-routing](model-routing/SKILL.md) | Choosing models, delegating, escalating, setting up per-role models | Orchestrator |
| [production-readiness](production-readiness/SKILL.md) | Taking an app, API, or portal to a safe release; environments, gaps | Orchestrator, DevOps / Release |
| [impact-analysis](impact-analysis/SKILL.md) | Before changing shared code, contracts, or config; large or legacy repos | Architect, Implementer |
| [large-scale-change](large-scale-change/SKILL.md) | Migrations, upgrades, renames, deprecations across many files | Architect, Orchestrator |

## Writing a new skill

```markdown
---
name: kebab-case-name
description: One or two sentences — what it does and exactly when to use it.
metadata:
  model-class: standard      # light | standard | deep
---

# Title

## When to use
## Steps
## Checks
## Pitfalls
```

Keep skills procedural and short. Put background knowledge in `rules/`, not in skills.
