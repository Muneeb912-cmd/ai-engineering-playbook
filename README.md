# AI Engineering Playbook

**Tool-agnostic working rules, agent roles, and skills for AI-assisted software development.**

Works with any AI coding assistant — Claude, Gemini, GPT/Codex, Copilot, Cursor, Antigravity, or a chat window. Built from real day-to-day practice shipping mobile apps, APIs, and web portals with AI agents.

---

## Why

AI agents are fast. Without rules they are also confidently wrong, quietly destructive, and forgetful between sessions. This playbook gives them:

- **Guardrails** — understand first, preserve user work, never claim what wasn't observed.
- **Process** — a clear lifecycle from request to verified, reported change, sized to the task.
- **Specialists** — ten agent roles that review work from different angles.
- **Procedures** — reusable skills for the things agents do every day.
- **Continuity** — a reporting system so any human or AI can resume exactly where work stopped.

## What's inside

```
AGENTS.md            ← start here: the ten non-negotiables, tiers, flow
rules/               ← detailed rules (01–08) + field notes (09)
agents/              ← 10 role definitions ("personalities") + handoff protocol
skills/              ← 11 procedural skills (SKILL.md format)
templates/           ← project context, task report, index, handoff, PR
docs/WORKFLOW.md     ← lifecycle, stage gates, playbooks
docs/INTEGRATIONS.md ← how to wire this into your AI tool
```

### Rules
| # | Topic |
|---|---|
| [01](rules/01-understand-first.md) | Understand first & work safely |
| [02](rules/02-plan-and-implement.md) | Plan & implement |
| [03](rules/03-efficient-usage.md) | Efficient model, context & tool usage |
| [04](rules/04-git-and-commits.md) | Git & commits |
| [05](rules/05-security-and-architecture.md) | Security & architecture |
| [06](rules/06-verification.md) | Verification & self-review |
| [07](rules/07-reporting-and-continuity.md) | Reporting & continuity |
| [08](rules/08-definition-of-done.md) | Definition of Done |
| [09](rules/09-field-notes.md) | Field notes from practice |

### Agent roles
Orchestrator · Product Analyst · Architect · Implementer · UI/UX & Accessibility Reviewer · Code Reviewer · QA Engineer · Security Reviewer · DevOps / Release Manager · Documentation & Reporting Scribe → [agents/](agents/README.md)

### Skills
task-intake-and-planning · codebase-reconnaissance · resume-and-handoff · implementation-loop · debugging-root-cause · verification-and-self-review · ui-design-system · security-review · git-workflow · local-environment · progress-reporting → [skills/](skills/README.md)

## Quick start

1. Copy `AGENTS.md`, `rules/`, `agents/`, `skills/`, and `templates/` into your repo (or add this repo as a submodule).
2. Point your tool's instruction file at `AGENTS.md` — see [docs/INTEGRATIONS.md](docs/INTEGRATIONS.md).
3. Set `REPORTS_ROOT` to wherever you keep project reports.
4. Add project-specific rules (stack, commands, design system) on top — they take precedence.

## How a task flows

```
Intake → Recon → Plan → Implement → Verify → Review → Integrate → Report
```

XS tasks skip most stages; risky tasks use all of them plus explicit approval before integration. Details: [docs/WORKFLOW.md](docs/WORKFLOW.md).

## Principles in one line each

- Read before you write.
- Ask only questions that change the answer.
- Small, focused, conventional changes.
- Security on the server, secrets nowhere.
- Evidence or it didn't happen.
- Leave the next person a map.

## Contributing

Issues and PRs welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © DukoDevs
