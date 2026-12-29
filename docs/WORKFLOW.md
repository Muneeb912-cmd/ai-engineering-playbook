# Delivery Workflow

The end-to-end path from request to verified, reported change. Each stage names its owning role and skills.

```mermaid
flowchart TD
  A([Request]) --> B["1 Intake<br/>Orchestrator · task-intake-and-planning"]
  B --> C["2 Recon<br/>Implementer/Architect · codebase-reconnaissance"]
  C --> D["3 Plan & Design<br/>Product Analyst + Architect"]
  D --> E{"Material question?"}
  E -- yes --> Q["Ask user<br/>(1–3 focused, with recommendation)"] --> D
  E -- no --> F["4 Implement<br/>Implementer · implementation-loop"]
  F --> G["5 Verify<br/>QA · verification-and-self-review"]
  G --> H["6 Review (parallel)<br/>Code · UI/UX · Security"]
  H --> I{"Blockers or Majors?"}
  I -- yes --> F
  I -- no --> J{"Integration authorized?"}
  J -- no --> L
  J -- yes --> K["7 Integrate<br/>DevOps · git-workflow"]
  K --> L["8 Report<br/>Scribe · progress-reporting"]
  L --> M([Final response])
```

## Stage gates

| Stage | Exit criteria |
|---|---|
| 1 Intake | Tier chosen; outcome restated; context loaded; [main model fits the tier](MODEL-ROUTING.md) |
| 2 Recon | Build/test commands known; target code and its tests located; Git state known; for shared code, blast radius known and tier rechecked |
| 3 Plan | Acceptance criteria, scope, risks, steps written; material questions answered |
| 4 Implement | Diff complete; builds; targeted tests pass; self-reviewed |
| 5 Verify | Every criterion has evidence; negative paths tested; test data cleaned up |
| 6 Review | No open Blockers/Majors (or user-accepted) |
| 7 Integrate | Scoped commits; checks pass on pushed tree; clean working tree; hashes recorded |
| 8 Report | [Record for the tier](../rules/07-reporting-and-continuity.md#what-to-write-by-tier) written, redacted, and re-read |

## Playbooks

### Feature (M)
Intake → Recon → Analyst writes criteria → Architect designs (additive contracts, migrations) → Implement in steps → QA E2E → Code + UI/UX + Security review → commit by concern → push (if authorized) → report.

### Bug fix (S)
Intake → reproduce → `debugging-root-cause` → fix + regression test → verify → Code review → commit `fix(scope): …` → report.

### UI polish from a screenshot (S)
Intake (read the screenshot carefully) → locate component → fix cause (not symptom) → visual check at small + large widths → UI/UX review → report.

### Repository / Git management (XS–S)
Inspect (`status`, `branch -vv`, `remote -v`, `fetch`, `diff`) → run checks → stage by path, drop noise → scoped commits → push → verify clean → report.

### Release (L)
Everything above + changelog, version bump, migration plan, rollback plan, explicit user approval before deploy. For a first release or a new environment, start with `production-readiness`.

### Legacy code audit (M–L)
Intake (what decision does it inform?) → `legacy-code-audit`, read-only: baseline → map → hotspots → findings → [audit report](../templates/AUDIT_REPORT.md) → store privately → user decides. Fixes are separate tasks.

### Change in a large or legacy codebase (tier by blast radius)
Recon through the area map (`codebase-reconnaissance`, large-repo path) → `impact-analysis` → re-tier → baseline failing and flaky tests → characterization tests for uncovered callers → implement in the current convention ([rule 02](../rules/02-plan-and-implement.md#when-the-codebase-has-several-conventions)) → affected tests compared with the baseline → report → update the [codebase map](../templates/CODEBASE_MAP.md).

### Large-scale change or migration (L)
`impact-analysis` with a count → plan at `deep`, approved → expand → ratchet → codemod tested on fixtures → one batch per owner, each reviewed and revertible → [ledger](../templates/MIGRATION_LEDGER.md) updated after every batch → contract with the owner's approval. Procedure: `large-scale-change`.

### Tech debt review (S–M)
Load the register → gather evidence → score → decide → report the top 3 → schedule paydown as separate tasks.

### Cleanup / refactor (S–M)
Agree scope → safety net of passing or characterization tests → `clean-code`, one kind of change at a time → same tests pass → Code review → commit `refactor(scope): …` apart from behavior changes → report.

### Leaked secret or security incident (L)
Alert the owner → preserve evidence → rotate or contain with approval (`secrets-management`, `incident-response`) → scope → fix and recover → blameless review → restricted record.

### Hardened release (L)
Release playbook + no secrets in client → `code-hardening` → test the release build → store mapping and symbol files privately.

### CI/CD change or optimization (M; L for deploys, secrets, or permissions)
Read pipeline and run history → measure baseline → change → validate → security review → push (if authorized) → observe real runs → report before → after and rollback.

### Move a task to another model or tool
Stop at a describable point → write the [handoff](../templates/HANDOFF.md) → fresh session → restate goal and constraints → reconcile with the repo → re-run checks → continue. Guide: [CROSS-MODEL-HANDOFF.md](CROSS-MODEL-HANDOFF.md).

## Working solo vs. multi-agent

- **Solo:** run stages sequentially and announce role switches. Keep reviewer passes honest by re-reading the diff with that role's checklist. Don't switch models per role; [delegate](MODEL-ROUTING.md) the steps where a separate agent pays.
- **Multi-agent:** Orchestrator owns the plan and gates; reviewers run in parallel; all handoffs use the brief format in [`agents/README.md`](../agents/README.md#handoff-message-format). Avoid parallelism for steps that depend on each other.
