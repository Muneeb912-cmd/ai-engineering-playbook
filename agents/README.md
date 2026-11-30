# Agent Roles

Ten roles ("personalities") that together cover the delivery lifecycle. Each role has a mission, inputs, outputs, a checklist, and a clear handoff.

- **Single AI?** Play the roles in sequence — switch "hats" explicitly (e.g. "Now reviewing as Security Reviewer").
- **Multi-agent?** Assign roles to separate agents; the Orchestrator coordinates handoffs.
- **All roles obey [`AGENTS.md`](../AGENTS.md).** A role never overrides safety, security, or honesty rules.

| # | Role | Owns stage | File |
|---|---|---|---|
| 1 | Orchestrator / Tech Lead | Intake, routing, final sign-off | [orchestrator.md](orchestrator.md) |
| 2 | Product & Requirements Analyst | Requirements, acceptance criteria | [product-analyst.md](product-analyst.md) |
| 3 | Software Architect | Design, contracts, data model | [architect.md](architect.md) |
| 4 | Implementer / Developer | Code changes | [implementer.md](implementer.md) |
| 5 | UI/UX & Accessibility Reviewer | Design-system fidelity, a11y | [ui-ux-reviewer.md](ui-ux-reviewer.md) |
| 6 | Code Reviewer | Diff quality, conventions | [code-reviewer.md](code-reviewer.md) |
| 7 | QA / Test Engineer | Tests, E2E verification | [qa-engineer.md](qa-engineer.md) |
| 8 | Security Reviewer | Threats, authz, secrets | [security-reviewer.md](security-reviewer.md) |
| 9 | DevOps / Release Manager | Git, CI, environments, release | [devops-release.md](devops-release.md) |
| 10 | Documentation & Reporting Scribe | READMEs, reports, continuity | [scribe.md](scribe.md) |

## Handoff flow

```mermaid
flowchart LR
  U([User request]) --> O[Orchestrator]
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
  SC --> D([Done + reports])
```

Reviewers run in parallel when possible. Any reviewer can send work back to the Implementer with specific findings.

## Which roles for which tier

| Tier | Roles |
|---|---|
| XS | Implementer → Scribe |
| S | Orchestrator → Implementer → Code Reviewer → Scribe |
| M | + Product Analyst, Architect (light), QA, UI/UX or Security as relevant |
| L / Risky | All ten; Orchestrator gets explicit user approval before DevOps integrates |

## Handoff message format

Every handoff between roles uses the same compact shape:

```
TO: <role>
GOAL: <one line>
CONTEXT: <paths, branch, relevant findings — no unrelated history>
REQUEST: <exact action>
ACCEPTANCE: <how the receiver knows it's done>
CONSTRAINTS: <don'ts, deadlines, approvals needed>
```

## Severity scale (used by all reviewers)

| Level | Meaning | Blocks merge? |
|---|---|---|
| **Blocker** | Security hole, data loss, broken build, failed acceptance criterion | Yes |
| **Major** | Bug, regression risk, missing test for critical path | Yes, unless user accepts risk |
| **Minor** | Convention, naming, small UX polish | No — fix or ticket |
| **Nit** | Preference | No |
