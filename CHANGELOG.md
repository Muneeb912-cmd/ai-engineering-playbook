# Changelog

All notable changes to this playbook are documented here. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [SemVer](https://semver.org/).

## [1.1.0] — 2026-12-01

### Added
- Skills: `testing-strategy`, `api-design`, `performance`, `observability-operations`, `data-privacy`.
- Behavior eval scenarios (`evals/`; no results recorded yet) and guidance on mechanical enforcement.
- Roles: Legacy Code Auditor, Tech Debt Reviewer, CI/CD Engineer.
- Skills: `legacy-code-audit`, `tech-debt-review`, `clean-code`, `cicd-pipeline`, `safe-record-keeping`.
- Rules 10 (clean code, no boilerplate) and 11 (CI/CD).
- Templates: audit report, tech debt register.
- Rule 12 (secrets, supply chain, lasting security, obfuscation) and skills `secrets-management`, `supply-chain-security`, `code-hardening`, `incident-response`.
- Safe-storage requirements for records; guidance to treat external content as data, not instructions.
- Repository validator (`scripts/validate.mjs`) and CI workflow.

### Changed
- `AGENTS.md` is the single source of truth for tiers and adds task routing and load-on-demand guidance.
- Diagrams show verification before parallel review, matching the documented stages.
- A completed XS task records one line in `PROJECT_CONTEXT.md` instead of a full report.
- In-repo `REPORTS_ROOT` is limited to private repositories; the pending-report fallback stays out of Git.
- Copy installation targets `.playbook/`.

### Fixed
- Line-ending check used `--ignore-all-space`, which hid behavior-changing indentation edits ahead of advice to restore the file.
- Secret-scan example printed matched secret values.
- Repository-creation example defaulted to `--public`.
- Copy installation could overwrite a project's existing `AGENTS.md` and docs.
- Security policy no longer suggests describing exposed information in a public issue.

## [1.0.0] — 2026-11-30

### Added
- `AGENTS.md` entry point with ten non-negotiables, task-size tiers, flow, and final-response contract.
- Rules 01–08 covering understanding, planning, efficient usage, Git, security & architecture, verification, reporting & continuity, and Definition of Done.
- Rule 09 field notes from multi-repo practice (environment, Git, verification, UI/UX, hierarchy, reporting).
- Ten agent roles with handoff protocol and shared severity scale.
- Eleven skills in `SKILL.md` format.
- Templates: project context, task report, project index, handoff, pull request.
- `docs/WORKFLOW.md` (lifecycle, stage gates, playbooks) and `docs/INTEGRATIONS.md` (tool wiring).
