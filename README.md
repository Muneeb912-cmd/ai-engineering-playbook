# AI Engineering Playbook

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)
[![Release](https://img.shields.io/badge/release-v1.3.1-ff5b22.svg)](https://github.com/Muneeb912-cmd/ai-engineering-playbook/releases)
[![AGENTS.md](https://img.shields.io/badge/standard-AGENTS.md-121317.svg)](AGENTS.md)
[![Agent Roles](https://img.shields.io/badge/agent%20roles-13-2563eb.svg)](agents/README.md)
[![Skills](https://img.shields.io/badge/SKILL.md%20workflows-29-16a34a.svg)](skills/README.md)
[![Validate](https://github.com/Muneeb912-cmd/ai-engineering-playbook/actions/workflows/validate.yml/badge.svg)](https://github.com/Muneeb912-cmd/ai-engineering-playbook/actions/workflows/validate.yml)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-7c3aed.svg)](CONTRIBUTING.md)

**Universal `AGENTS.md`, AI coding rules, 13 multi-agent roles ("personalities"), 29 `SKILL.md` workflows, per-role model routing, and cross-session continuity templates for AI-assisted software engineering.**

Tool-agnostic plain Markdown — works out of the box with **Claude Code (`CLAUDE.md`)**, **Cursor (`.cursor/rules`)**, **GitHub Copilot (`.github/copilot-instructions.md`)**, **OpenAI Codex (`AGENTS.md`)**, **Gemini CLI (`GEMINI.md`)**, **Windsurf**, **Google Antigravity**, and any LLM chat interface.

---

## Why This Playbook Exists

AI coding assistants are fast, but without structured rules they frequently skip codebase reconnaissance, introduce silent regressions, invent unverified "all tests passed" claims, leak secrets, or lose context between sessions.

This playbook gives any AI coding agent:

- **Hard engineering guardrails** — understand first, preserve uncommitted user changes, never claim unverified test or push results.
- **Right-sized delivery workflow** — proportional process for `XS`, `S`, `M`, and `L / Risky` tasks.
- **13 specialized agent roles (personalities)** — switch hats in a single chat or assign roles across a multi-agent team.
- **29 procedural `SKILL.md` skills** — repeatable checklists for planning, debugging, UI, security, Git, local stacks, CI/CD, testing, APIs, performance, operations, privacy, model routing, production readiness, impact analysis, and large-scale migrations.
- **Model routing** — each role and skill names the model class it needs, and a generator sets up per-role models in Claude Code, Codex, Cursor, and Copilot.
- **Maintenance discipline** — legacy code audits, tech debt review, and lean, boilerplate-free code.
- **Large and legacy codebases** — scoped recon with a saved codebase map, blast-radius tiers, impact analysis that finds dynamic and outside callers, failure baselines for suites that aren't green, and codemod-driven migrations in reversible batches.
- **Safe, verified continuity** — private, redacted, recoverable records (`PROJECT_INDEX.md`, `PROJECT_CONTEXT.md`, dated task reports) so any human or AI resumes work cleanly.

---

## Delivery Workflow

```mermaid
flowchart LR
  U([User Request]) --> O[Orchestrator]
  O --> PA[Product Analyst]
  PA --> AR[Architect]
  AR --> IM[Implementer]
  IM --> QA[QA Engineer]
  QA --> CR[Code Reviewer]
  QA --> UX[UI/UX Reviewer]
  QA --> SR[Security Reviewer]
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

## Model Routing

If your tool offers several models, the playbook matches them to the work without paying for strength a step doesn't need:

| Model class | Used for | In Claude Code |
|---|---|---|
| `light` | Code search, logs, summaries | Haiku |
| `standard` | Implementation, tests, most reviews | Sonnet |
| `deep` | Architecture, security, hard problems | Opus |
| `frontier` | Escalation only, with your approval | Fable (may bill extra, depending on plan) |

```bash
node .playbook/scripts/sync-agents.mjs --platform claude-code --dry-run   # preview, then run without --dry-run
```

Using cheaper models everywhere isn't automatically cheaper. Switching the main model discards the prompt cache, and each new agent starts cold. So the rules route **delegated** work, choose the main model at the start of a task, delegate only when it pays, and never lower security reviews to save usage. Setup and platform notes: **[docs/MODEL-ROUTING.md](docs/MODEL-ROUTING.md)**.

Switching to another model or tool partway through a task? Context moves through files, not chat history: **[docs/CROSS-MODEL-HANDOFF.md](docs/CROSS-MODEL-HANDOFF.md)**.

---

## Quick Start (30 Seconds)

### Option A — Add as a Git Submodule (Recommended, stays updatable)

```bash
git submodule add https://github.com/Muneeb912-cmd/ai-engineering-playbook .playbook
```

Fresh clones of your repository then need `git clone --recurse-submodules` or `git submodule update --init`; say so in your README.

Then create a short `AGENTS.md` in your repository root, or add these lines to the one you have:

```markdown
Follow `.playbook/AGENTS.md` for all engineering, Git, verification, and reporting rules.
If `.playbook/AGENTS.md` is missing or empty, say so before starting work; don't proceed as if you had read it.
Set `REPORTS_ROOT = ~/reports` (keep records out of public repositories; see rule 07).

## Project-Specific Rules
- Stack: ...
- Build / Test commands: ...

## Conflicts with the playbook
- None yet.
```

For Claude Code, add a `CLAUDE.md` containing `@AGENTS.md` and `@.playbook/AGENTS.md`, so both load at session start. Then [check that your tool loads it](docs/INTEGRATIONS.md#check-that-it-loads): adding the submodule alone changes nothing.

### Option B — Copy Directly Into Your Project

```bash
git clone https://github.com/Muneeb912-cmd/ai-engineering-playbook.git
mkdir -p /path/to/your-repo/.playbook
cp -r ai-engineering-playbook/{AGENTS.md,rules,agents,skills,templates,docs,scripts} /path/to/your-repo/.playbook/
```

Then add the same short root instruction file as in Option A, and [check that it loads](docs/INTEGRATIONS.md#check-that-it-loads).

### Tool-Specific Setup

| AI Coding Assistant | Instruction File | Setup Guide |
|---|---|---|
| **OpenAI Codex / AGENTS.md tools** | `AGENTS.md` | Copy or point directly to [AGENTS.md](AGENTS.md) |
| **Claude Code** | `CLAUDE.md` | Add `@AGENTS.md` and `@.playbook/AGENTS.md`; read the [skills note](docs/INTEGRATIONS.md#2-wire-it-into-your-tool) before copying skills |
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
├── rules/                      # Engineering rules (01–08, 10–12) + field notes (09)
├── agents/                     # 13 agent personalities/roles + handoff protocol & severity scale
├── skills/                     # 29 procedural SKILL.md workflows (YAML front matter)
├── templates/                  # Context, task report, index, handoff, PR, audit report, debt register,
│                               # codebase map, migration ledger
├── evals/                      # Behavior scenarios to test whether the playbook helps
├── scripts/
│   ├── sync-agents.mjs         # Writes per-role subagent files for your tool
│   ├── platforms.json          # Model class → model, per platform (with date checked)
│   └── validate.mjs            # Link, anchor, metadata, index, and count checks
├── .github/workflows/          # CI: validator and generator smoke test
└── docs/
    ├── WORKFLOW.md             # End-to-end delivery lifecycle, stage gates & playbooks
    ├── MODEL-ROUTING.md        # Model classes, setup, and platform notes
    ├── CROSS-MODEL-HANDOFF.md  # Moving a task between models and tools
    └── INTEGRATIONS.md         # Wiring guide for Claude, Cursor, Copilot, Codex, Gemini, Antigravity
```

---

## Core Engineering Rules (`rules/`)

| # | Rule | Focus |
|---|---|---|
| [01](rules/01-understand-first.md) | **Understand First & Work Safely** | Inspect repo & `git status` first, preserve user work, never leak secrets |
| [02](rules/02-plan-and-implement.md) | **Plan & Implement** | Proportional plans, small reviewable diffs, edge cases, no overengineering |
| [03](rules/03-efficient-usage.md) | **Efficient Model, Context & Tool Usage** | Narrow searches first, reuse context, no retry loops, cache-aware model routing |
| [04](rules/04-git-and-commits.md) | **Git & Commits** | Conventional Commits, split by concern, explicit staging, no CRLF noise |
| [05](rules/05-security-and-architecture.md) | **Security & Architecture** | Server-side authz, tenant isolation, parameterized queries, additive migrations |
| [06](rules/06-verification.md) | **Verification & Self-Review** | Evidence-based checks, E2E validation, cleanup test data, honest disclosure |
| [07](rules/07-reporting-and-continuity.md) | **Reporting & Continuity** | Configurable `REPORTS_ROOT`, task reports, `PROJECT_CONTEXT.md`, `PROJECT_INDEX.md` |
| [08](rules/08-definition-of-done.md) | **Definition of Done** | 12-point completion gate & concise factual final-response contract |
| [09](rules/09-field-notes.md) | **Field Notes** | Battle-tested lessons from multi-repo mobile + API + web delivery |
| [10](rules/10-clean-code.md) | **Clean Code, No Boilerplate** | Least code that solves the problem, and what never to cut |
| [11](rules/11-ci-cd.md) | **CI/CD** | Trustworthy checks, pipeline security, safe delivery, measured optimization |
| [12](rules/12-secrets-supply-chain-and-hardening.md) | **Secrets, Supply Chain & Lasting Security** | Secret lifecycle, dependency trust, crypto agility, code obfuscation |

---

## 13 Specialized Agent Roles (`agents/`)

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
| **Documentation & Reporting Scribe** | READMEs, task reports, context handoffs, record safety | [scribe.md](agents/scribe.md) |
| **Legacy Code Auditor** | Inherited-code audit & safe-change plan | [legacy-code-auditor.md](agents/legacy-code-auditor.md) |
| **Tech Debt Reviewer** | Debt register, scoring & paydown plan | [tech-debt-reviewer.md](agents/tech-debt-reviewer.md) |
| **CI/CD Engineer** | Pipeline automation, hardening & optimization | [cicd-engineer.md](agents/cicd-engineer.md) |

---

## 29 Reusable `SKILL.md` Workflows (`skills/`)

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
| [secrets-management](skills/secrets-management/SKILL.md) | Storing, scanning, rotating, and handling leaked secrets |
| [supply-chain-security](skills/supply-chain-security/SKILL.md) | Vetting dependencies, advisories, and periodic posture reviews |
| [code-hardening](skills/code-hardening/SKILL.md) | Obfuscating and hardening your own release builds |
| [incident-response](skills/incident-response/SKILL.md) | Containing and learning from security incidents |
| [safe-record-keeping](skills/safe-record-keeping/SKILL.md) | Keeping records private, redacted, intact, and backed up |
| [clean-code](skills/clean-code/SKILL.md) | Writing lean code and cleaning up without changing behavior |
| [legacy-code-audit](skills/legacy-code-audit/SKILL.md) | Auditing inherited or untested code before changing it |
| [tech-debt-review](skills/tech-debt-review/SKILL.md) | Scoring, prioritizing, and tracking technical debt |
| [cicd-pipeline](skills/cicd-pipeline/SKILL.md) | Building, hardening, fixing, and speeding up pipelines |
| [testing-strategy](skills/testing-strategy/SKILL.md) | Choosing test levels and keeping suites trustworthy |
| [api-design](skills/api-design/SKILL.md) | Designing retry-safe, backward-compatible contracts |
| [performance](skills/performance/SKILL.md) | Measuring, profiling, and fixing slowness or cost |
| [observability-operations](skills/observability-operations/SKILL.md) | Logs, metrics, alerts, runbooks, and tested recovery |
| [data-privacy](skills/data-privacy/SKILL.md) | Handling personal data from collection to deletion |
| [model-routing](skills/model-routing/SKILL.md) | Detecting available models, delegating, and escalating |
| [production-readiness](skills/production-readiness/SKILL.md) | Taking an app from working to safe to release, with an honest gap list |
| [impact-analysis](skills/impact-analysis/SKILL.md) | Finding every caller of shared code, including dynamic and outside ones, before changing it |
| [large-scale-change](skills/large-scale-change/SKILL.md) | Migrations, upgrades, and renames across many files in small reversible batches |

---

## Example Prompts

- **Run a multi-role feature build:**
  > *"Follow `AGENTS.md`. Start as Product Analyst and Architect to plan this feature, then implement it, run a Security Reviewer + Code Reviewer pass, and finish with the Scribe report."*
- **Invoke a single specialist:**
  > *"Act as the Security Reviewer (`agents/security-reviewer.md`) using `skills/security-review/SKILL.md` and audit my staged diff."*
- **Audit inherited code:**
  > *"Act as the Legacy Code Auditor and use `skills/legacy-code-audit/SKILL.md` on the billing module. Read-only; finish with an audit report."*
- **Migrate across a large codebase:**
  > *"Use `skills/large-scale-change/SKILL.md` to move every caller off the old HTTP client. Plan first with a count and batches, and wait for my approval."*
- **Speed up CI:**
  > *"Use `skills/cicd-pipeline/SKILL.md`. Measure our recent runs, fix the biggest cost, and report before and after."*
- **Resume work in a fresh session:**
  > *"Use `skills/resume-and-handoff/SKILL.md` to read `PROJECT_INDEX.md` and `PROJECT_CONTEXT.md`, reconcile with `git status`, and continue from the next step."*

---

## Frequently Asked Questions

**Can a single AI assistant use all 13 agent roles?**  
Yes. A single agent can run the stages sequentially and switch hats explicitly (e.g., Implementer → QA Engineer → Security Reviewer → Scribe). Multi-agent frameworks can assign each role file directly as a sub-agent system prompt.

**Does this lock me into one AI provider or IDE?**  
No. Everything is plain Markdown with standard `AGENTS.md` and `SKILL.md` conventions. The same files can be used with Claude, Gemini, GPT/Codex, Copilot, Cursor, Windsurf, Antigravity, or local open-weight models. How closely each one follows them varies.

**Will model routing save tokens?**  
It's designed to, but **this hasn't been measured yet**. Delegation has a real overhead, and on small tasks a single model is often the cheaper choice. Compare your own usage before and after.

**How does cross-session continuity work?**  
Configure a private `REPORTS_ROOT` (e.g., `~/reports`). After each task the agent writes a record sized to the task (a one-line entry for a completed XS change, otherwise a dated report), updates `PROJECT_CONTEXT.md` and, when needed, `PROJECT_INDEX.md`, so future sessions never lose progress or repeat completed work.

**Is it safe to keep reports in my repository?**  
Only if the repository is private and everyone who can read it may see them. Reports can describe weaknesses, and Git history keeps deleted content. See [safe storage](rules/07-reporting-and-continuity.md#safe-storage).

---

## Does It Work?

There are three kinds of evidence, and only the first is complete:

- **Consistency:** the validator checks links, counts, and metadata on every PR.
- **Field use:** the playbook has been used on real production-readiness work in private products (mobile apps, APIs, and web portals), including L-tier work on environments, sign-in, push, payments, and CI. Rule [09](rules/09-field-notes.md) and the [production-readiness](skills/production-readiness/SKILL.md) skill came from it. What held up and what was missing is in [evals/README.md](evals/README.md#field-use).
  The large-codebase guidance (impact analysis, large-scale change, large-repository recon) came later and has **not been used on a real project yet**; eval scenarios 19–24 cover it.
- **Controlled evals:** [evals/](evals/README.md) defines how to test whether assistants behave better with the playbook, and the **only one run so far was a tie** (a handoff between two models). Field use has no without-playbook baseline, so it doesn't show that outcomes improved.

---

## Contributing & Community

- Contributions, new skills, and field notes are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
- Please follow our [Code of Conduct](CODE_OF_CONDUCT.md) and [Security Policy](SECURITY.md).
- Release history: [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE) © [Muneeb912-cmd](https://github.com/Muneeb912-cmd)
