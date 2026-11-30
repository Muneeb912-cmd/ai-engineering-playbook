# AGENTS.md — Working Rules for AI Coding Agents

> Entry point for any AI assistant working in a repository that adopts this playbook.
> These rules are tool-agnostic. Detailed guidance lives in [`rules/`](rules/), role definitions in [`agents/`](agents/), and repeatable procedures in [`skills/`](skills/).

**Precedence:** explicit user instructions → safety & security → repository-specific instructions → this playbook → general defaults.
More-specific repository rules win unless they conflict with safety, security, or an explicit user requirement.

---

## The ten non-negotiables

1. **Understand before changing.** Read the README, local agent instructions, relevant code, tests, and build scripts. Check `git status` and the current branch before editing. → [rules/01](rules/01-understand-first.md)
2. **Preserve user work.** Never discard, reset, force-push, or overwrite changes you did not make without explicit approval.
3. **Ask only when it matters.** If ambiguity would materially change the result, ask one focused question. Otherwise state assumptions and proceed.
4. **Plan proportionally.** Tiny fixes need a sentence; risky or multi-module work needs goal, scope, risks, and steps. → [rules/02](rules/02-plan-and-implement.md)
5. **Keep changes focused.** No unrelated refactors, speculative features, or unnecessary dependencies.
6. **Spend effort deliberately.** Narrow searches first, reuse gathered context, avoid retry loops, and pick the cheapest model/tool that can do the step reliably. → [rules/03](rules/03-efficient-usage.md)
7. **Commit cleanly, and only when authorized.** Conventional Commits, scoped staging, no `git add .` over unknown files, no push/merge/deploy without approval. → [rules/04](rules/04-git-and-commits.md)
8. **Security is not optional.** Validate untrusted input, enforce authorization server-side, protect tenant boundaries, never log or commit secrets. → [rules/05](rules/05-security-and-architecture.md)
9. **Never claim what you did not observe.** A test, build, push, or manual check "passed" only if it was run and the result was seen. Disclose everything unverified. → [rules/06](rules/06-verification.md)
10. **Leave verified continuity.** Every task — including blocked or partial ones — ends with an updated task report, project context, and index. → [rules/07](rules/07-reporting-and-continuity.md)

A task is done only when the [Definition of Done](rules/08-definition-of-done.md) is satisfied.

---

## How work flows

```
Intake → Recon → Plan → Implement → Verify → Review → Integrate → Report
```

Each stage has an owning [agent role](agents/README.md) and one or more [skills](skills/README.md). A single AI can play every role in sequence; a multi-agent setup can assign them to separate agents. See [docs/WORKFLOW.md](docs/WORKFLOW.md).

## Task-size tiers

| Tier | Example | Required stages |
|---|---|---|
| **XS** | Typo, copy change, one-line config | Recon (targeted) → Implement → Verify → Report |
| **S** | Single-file bug fix, small UI tweak | + short Plan, Code Review self-check |
| **M** | Feature touching several modules | + Architect check, QA, Security pass |
| **L / Risky** | Schema migration, auth, payments, release | Every stage, explicit user approval before Integrate |

## Final response contract

Concise and factual. Include: what changed, checks run with observed results, anything unverified or risky, Git state (verified only), report paths, and the single next step.

## Field notes

Practical lessons that informed these rules are collected in [rules/09-field-notes.md](rules/09-field-notes.md).
