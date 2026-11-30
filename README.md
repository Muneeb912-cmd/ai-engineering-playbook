# AI Engineering Playbook

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)
[![Release](https://img.shields.io/badge/release-v1.0.0-ff5b22.svg)](https://github.com/Muneeb912-cmd/ai-engineering-playbook/releases)
[![AGENTS.md](https://img.shields.io/badge/standard-AGENTS.md-121317.svg)](AGENTS.md)
[![Agent Roles](https://img.shields.io/badge/agent%20roles-10-2563eb.svg)](agents/README.md)
[![Skills](https://img.shields.io/badge/SKILL.md%20workflows-11-16a34a.svg)](skills/README.md)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-7c3aed.svg)](CONTRIBUTING.md)

**Universal `AGENTS.md`, AI coding rules, 10 multi-agent roles ("personalities"), 11 `SKILL.md` workflows, and cross-session continuity templates for AI-assisted software engineering.**

Tool-agnostic plain Markdown — works out of the box with **Claude Code (`CLAUDE.md`)**, **Cursor (`.cursor/rules`)**, **GitHub Copilot (`.github/copilot-instructions.md`)**, **OpenAI Codex (`AGENTS.md`)**, **Gemini CLI (`GEMINI.md`)**, **Windsurf**, **Google Antigravity**, and any LLM chat interface.

---

## Why This Playbook Exists

AI coding assistants are fast, but without structured rules they frequently skip codebase reconnaissance, introduce silent regressions, invent unverified "all tests passed" claims, leak secrets, or lose context between sessions.

This playbook gives any AI coding agent:

- **Hard engineering guardrails** — understand first, preserve uncommitted user changes, never claim unverified test or push results.
- **Right-sized delivery workflow** — proportional process for `XS`, `S`, `M`, and `L / Risky` tasks.
- **10 specialized agent roles (personalities)** — switch hats in a single chat or assign roles across a multi-agent team.
- **11 procedural `SKILL.md` skills** — repeatable checklists for planning, debugging, UI scale, security review, Git, and local dev stacks.
- **Verified session continuity** — a configurable reporting system (`PROJECT_INDEX.md`, `PROJECT_CONTEXT.md`, dated task reports) so any human or AI resumes work cleanly.

---

## Delivery Workflow

```mermaid
flowchart LR
  U([User Request]) --> O[Orchestrator]
  O --> PA[Product Analyst]
  PA --> AR[Architect]
  AR --> IM[Implementer]
  IM --> QA[QA Engineer]
  IM --> CR[Code Reviewer]
  IM --> UX[UI/UX Reviewer]
  IM --> SR[Security Reviewer]
  QA --> O
  CR --> O
  UX --> O
  SR --> O
  O -->|approved| DO[DevOps / Release]
  O -->|changes requested| IM
  DO --> SC[Scribe]
  SC --> D([Verified + Reported])
```

Full stage gates and playbooks (feature, bug fix, UI polish, Git management, release): **[docs/WORKFLOW.md](docs/WORKFLOW.md)**.

---

## Quick Start (30 Seconds)

### Option A — Add as a Git Submodule (Recommended, stays updatable)

```bash
git submodule add https://github.com/Muneeb912-cmd/ai-engineering-playbook .playbook
```

Then create a short `AGENTS.md` (or `CLAUDE.md` / `GEMINI.md`) in your repository root:

```markdown
Follow `.playbook/AGENTS.md` for all engineering, Git, verification, and reporting rules.
Set `REPORTS_ROOT = docs/reports` (or your local central reports directory).

## Project-Specific Rules
- Stack: ...
- Build / Test commands: ...
```

### Option B — Copy Directly Into Your Project

```bash
git clone https://github.com/Muneeb912-cmd/ai-engineering-playbook.git
cp -r ai-engineering-playbook/{AGENTS.md,rules,agents,skills,templates,docs} /path/to/your-repo/
```

### Tool-Specific Setup

| AI Coding Assistant | Instruction File | Setup Guide |
|---|---|---|
| **OpenAI Codex / AGENTS.md tools** | `AGENTS.md` | Copy or point directly to [AGENTS.md](AGENTS.md) |
| **Claude Code** | `CLAUDE.md` + `.claude/skills/` | Reference `AGENTS.md`; drop `skills/*/SKILL.md` into `.claude/skills/` |
| **Cursor** | `AGENTS.md` or `.cursor/rules/*.mdc` | Works directly with root `AGENTS.md` or scoped `.mdc` rules |
| **GitHub Copilot** | `.github/copilot-instructions.md` | Paste the 10 non-negotiables and link `AGENTS.md` |
| **Gemini CLI** | `GEMINI.md` | Point to `AGENTS.md` and `rules/` |
| **Google Antigravity** | Global/workspace rules + skills dir | Load `AGENTS.md` as a rule and `skills/*` into your skills folder |
| **Windsurf / ChatGPT / Claude.ai** | Rules file or Custom Instructions | Paste `AGENTS.md`; attach role files as needed |

Detailed instructions for every tool: **[docs/INTEGRATIONS.md](docs/INTEGRATIONS.md)**.

---

## Repository Structure

```text
ai-engineering-playbook/
├── AGENTS.md                   # Entry point: 10 non-negotiables, tiers, flow, response contract
├── rules/                      # Modular engineering rules (01–08) + real-world field notes (09)
├── agents/                     # 10 agent personalities/roles + handoff protocol & severity scale
├── skills/                     # 11 procedural SKILL.md workflows (YAML front matter)
├── templates/                  # Project context, task report, central index, handoff, PR template
└── docs/
    ├── WORKFLOW.md             # End-to-end delivery lifecycle, stage gates & playbooks
    └── INTEGRATIONS.md         # Wiring guide for Claude, Cursor, Copilot, Codex, Gemini, Antigravity
```

---

## Core Engineering Rules (`rules/`)

| # | Rule | Focus |
|---|---|---|
| [01](rules/01-understand-first.md) | **Understand First & Work Safely** | Inspect repo & `git status` first, preserve user work, never leak secrets |
| [02](rules/02-plan-and-implement.md) | **Plan & Implement** | Proportional plans, small reviewable diffs, edge cases, no overengineering |
| [03](rules/03-efficient-usage.md) | **Efficient Model, Context & Tool Usage** | Narrow searches first, reuse context, no retry loops, smart model routing |
| [04](rules/04-git-and-commits.md) | **Git & Commits** | Conventional Commits, split by concern, explicit staging, no CRLF noise |
| [05](rules/05-security-and-architecture.md) | **Security & Architecture** | Server-side authz, tenant isolation, parameterized queries, additive migrations |
| [06](rules/06-verification.md) | **Verification & Self-Review** | Evidence-based checks, E2E validation, cleanup test data, honest disclosure |
| [07](rules/07-reporting-and-continuity.md) | **Reporting & Continuity** | Configurable `REPORTS_ROOT`, task reports, `PROJECT_CONTEXT.md`, `PROJECT_INDEX.md` |
| [08](rules/08-definition-of-done.md) | **Definition of Done** | 12-point completion gate & concise factual final-response contract |
| [09](rules/09-field-notes.md) | **Field Notes** | Battle-tested lessons from multi-repo mobile + API + web delivery |

---

## 10 Specialized Agent Roles (`agents/`)

Every role defines its **mission, personality, inputs, responsibilities, outputs, checklist, and handoff target** — see [agents/README.md](agents/README.md).

| Role | Stage Owned | File |
|---|---|---|
| **Orchestrator / Tech Lead** | Intake, sizing, routing, final go/no-go | [orchestrator.md](agents/orchestrator.md) |
| **Product & Requirements Analyst** | User outcomes, concrete acceptance criteria | [product-analyst.md](agents/product-analyst.md) |
| **Software Architect** | Contracts, migrations, module boundaries | [architect.md](agents/architect.md) |
| **Implementer / Developer** | Clean, convention-aligned code & unit tests | [implementer.md](agents/implementer.md) |
| **UI/UX & Accessibility Reviewer** | Design-system fidelity, scale, responsive & a11y | [ui-ux-reviewer.md](agents/ui-ux-reviewer.md) |
| **Code Reviewer** | Diff quality, correctness, scope, maintainability | [code-reviewer.md](agents/code-reviewer.md) |
| **QA / Test Engineer** | Automated suites, E2E checks, negative paths | [qa-engineer.md](agents/qa-engineer.md) |
| **Security Reviewer** | Threat modeling, authz, tenant isolation, secrets | [security-reviewer.md](agents/security-reviewer.md) |
| **DevOps / Release Manager** | Clean Git history, CI, local stacks, releases | [devops-release.md](agents/devops-release.md) |
| **Documentation & Reporting Scribe** | READMEs, task reports, context handoffs | [scribe.md](agents/scribe.md) |

---

## 11 Reusable `SKILL.md` Workflows (`skills/`)

| Skill | When to Invoke |
|---|---|
| [task-intake-and-planning](skills/task-intake-and-planning/SKILL.md) | Turning a vague request into a sized plan & acceptance criteria |
| [codebase-reconnaissance](skills/codebase-reconnaissance/SKILL.md) | Quickly mapping an unfamiliar repo without dumping every file |
| [resume-and-handoff](skills/resume-and-handoff/SKILL.md) | Resuming paused work from reports or delegating cleanly |
| [implementation-loop](skills/implementation-loop/SKILL.md) | Tight edit → type-check → test → self-review loop |
| [debugging-root-cause](skills/debugging-root-cause/SKILL.md) | Systematic hypothesis-driven debugging (fix causes, not symptoms) |
| [verification-and-self-review](skills/verification-and-self-review/SKILL.md) | Choosing checks by change type and reporting exact evidence |
| [ui-design-system](skills/ui-design-system/SKILL.md) | Preserving design tokens while scaling UI to 10× data & mobile |
| [security-review](skills/security-review/SKILL.md) | Auditing auth, tenant boundaries, file uploads, and public exposure |
| [git-workflow](skills/git-workflow/SKILL.md) | Scoped Conventional Commits, line-ending hygiene, safe pushes & PRs |
| [local-environment](skills/local-environment/SKILL.md) | Running DBs, APIs, and dev servers as healthy background daemons |
| [progress-reporting](skills/progress-reporting/SKILL.md) | Writing dated task reports, context updates, and index rows |

---

## Example Prompts

- **Run a multi-role feature build:**
  > *"Follow `AGENTS.md`. Start as Product Analyst and Architect to plan this feature, then implement it, run a Security Reviewer + Code Reviewer pass, and finish with the Scribe report."*
- **Invoke a single specialist:**
  > *"Act as the Security Reviewer (`agents/security-reviewer.md`) using `skills/security-review/SKILL.md` and audit my staged diff."*
- **Resume work in a fresh session:**
  > *"Use `skills/resume-and-handoff/SKILL.md` to read `PROJECT_INDEX.md` and `PROJECT_CONTEXT.md`, reconcile with `git status`, and continue from the next step."*

---

## Frequently Asked Questions

**Can a single AI assistant use all 10 agent roles?**  
Yes. A single agent can run the stages sequentially and switch hats explicitly (e.g., Implementer → QA Engineer → Security Reviewer → Scribe). Multi-agent frameworks can assign each role file directly as a sub-agent system prompt.

**Does this lock me into one AI provider or IDE?**  
No. Everything is plain Markdown with standard `AGENTS.md` and `SKILL.md` conventions. It works identically with Claude, Gemini, GPT/Codex, Copilot, Cursor, Windsurf, Antigravity, or local open-weight models.

**How does cross-session continuity work?**  
Configure `REPORTS_ROOT` (e.g., `docs/reports`, `~/reports`, or `G:\Reports`). After every task, the agent writes a dated task report, updates `PROJECT_CONTEXT.md`, and updates `PROJECT_INDEX.md` so future sessions never lose progress or repeat completed work.

---

## Contributing & Community

- Contributions, new skills, and field notes are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
- Please follow our [Code of Conduct](CODE_OF_CONDUCT.md) and [Security Policy](SECURITY.md).
- Release history: [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE) © [Muneeb912-cmd](https://github.com/Muneeb912-cmd)
