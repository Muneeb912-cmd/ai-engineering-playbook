# Changelog

All notable changes to this playbook are documented here. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [SemVer](https://semver.org/).

## [1.4.0] — 2026-12-29

### Added
- `docs/CROSS-MODEL-HANDOFF.md`: moving a task between models and tools — where each kind of context lives, what doesn't transfer, and a prompt for starting in the new tool.
- Behavior eval scenarios 26–28 for handoffs. Scenario 26 was run between two Claude models and tied with and without the playbook; 27 (different vendors' tools) and 28 are not yet run.

### Changed
- `HANDOFF.md` template records decisions made in chat, rejected approaches, uncommitted work, and commands; `resume-and-handoff` matches.

## [1.3.1] — 2026-12-14

### Added
- Opt-in load canary: a project sets `PLAYBOOK_CANARY = <word>` and the first reply of a session starts with it only if `.playbook/AGENTS.md` was read in full (`AGENTS.md`, `docs/INTEGRATIONS.md`).
- Behavior eval scenario 25 for the canary (not yet run).

## [1.3.0] — 2026-12-14

### Added
- Skill `production-readiness`: environments, fail-fast configuration, honest first run, gap list, and evidence split by what can prove it.
- Field notes (rule 09): parallel agents and worktrees, shared machines, production readiness, host-only CI failures, stacked PRs, blocked actions, and unexplained failures.
- Behavior eval scenarios 15–18 (not yet run) and a field-use record in `evals/`.
- Examples of useful project rules in `docs/INTEGRATIONS.md`.
- Skill `impact-analysis`: static, dynamic, and outside callers, build-graph queries, stored data, blast radius, and affected-test selection.
- Skill `large-scale-change`: expand, ratchet, codemod, batches per owner, ledger, and contract.
- Templates: `CODEBASE_MAP.md` (per-area map stamped with the commit it was verified at) and `MIGRATION_LEDGER.md`.
- Large-repository path in `codebase-reconnaissance`; nested instruction files and `CODEOWNERS` in `docs/INTEGRATIONS.md`.
- Rule 02: choosing the current convention when several coexist. Rule 06: failure baselines, affected-tests-only runs, and code that can't run locally.
- Workflow playbooks for changes in large or legacy codebases and for large-scale changes; behavior eval scenarios 19–24 (not yet run).

### Changed
- Tiers are set by blast radius, not diff size (`AGENTS.md`, `task-intake-and-planning`).
- `legacy-code-audit` reproduces old toolchains, saves a codebase map, and links impact analysis and large-scale change.
- `git-workflow`, `local-environment`, and `cicd-pipeline` skills carry the matching lessons.
- README "Does It Work?" separates consistency checks, field use, and controlled evals.

## [1.2.0] — 2026-12-13

### Added
- Model routing: `light`, `standard`, and `deep` model classes (plus approval-only `frontier`), declared in every role's and skill's front matter, with floors for security work.
- Skill `model-routing`: platform and model detection, delegation test, escalation ladder.
- `docs/MODEL-ROUTING.md`: setup and dated platform facts for Claude Code, Codex, Cursor, Copilot, Antigravity, and Gemini CLI.
- `scripts/sync-agents.mjs`: writes native subagent files for Claude Code, Codex, Cursor, and Copilot; for Claude Code it also runs `Explore` on the light model.
- Behavior eval scenarios 11–14 for routing (not yet run).
- Validator checks for routing metadata, the routing overview table, and platform settings; CI smoke test for the generator.
- Setup guidance for adopting the playbook in an existing project: initializing the submodule in fresh clones, framework-managed and nested instruction files, a "Conflicts with the playbook" section, and a check that the tool actually loads the playbook.
- Field notes on adoption.

### Changed
- Claude Code setup imports both the project's `AGENTS.md` and `.playbook/AGENTS.md`.
- The root instruction snippet tells the assistant to say so when `.playbook/AGENTS.md` is missing instead of proceeding.
- Rule 03 replaces "use the cheapest capable model" with routing rules that count delegation overhead and prompt-cache loss.
- Copy installation includes `scripts/`.

### Fixed
- `docs/INTEGRATIONS.md` labeled the install options in the opposite order to the README.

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
