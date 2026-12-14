---
name: codebase-reconnaissance
description: Efficiently learn the parts of a repository needed for a task — stack, structure, conventions, tests — without reading everything. Use when entering an unfamiliar repo or module.
metadata:
  model-class: light
---

# Codebase Reconnaissance

## When to use
Before changing code in a repo or module you haven't verified in this session.

## Steps
1. **Instructions first:** `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/`, `.github/copilot-instructions.md`, `CONTRIBUTING.md`.
2. **Stack:** manifest + lockfile (`package.json`, `pyproject.toml`, `build.gradle`, `go.mod`, `Cargo.toml`), CI config, scripts (`build`, `test`, `lint`, `typecheck`).
3. **Git:** `git status -sb`, `git branch -vv`, `git log -n 5 --oneline`, `git remote -v`.
4. **Structure:** list source tree (files only, not contents).
5. **Target:** search narrowly for the symbols, routes, or components involved. Read only the relevant ranges.
6. **Neighbors:** read one or two sibling files to learn conventions (naming, error handling, styling).
7. **Tests:** find the tests covering the target and how they run.
8. **Note** what you learned in 5–10 bullets so you don't re-read it.

## In a large repository
Signs: tens of thousands of files, several languages or build systems, a monorepo, or a tree listing that wouldn't fit comfortably in context. Replace step 4 with:
1. **Count, don't list.** `git ls-files | cut -d/ -f1 | sort | uniq -c | sort -rn` shows the top-level areas by size. Drill only into the area the task needs.
2. **Read the map first.** If a [`CODEBASE_MAP.md`](../../templates/CODEBASE_MAP.md) or nested `AGENTS.md` files exist, read the entries for the target area. Re-verify an entry when `git log --since=<its date> -- <path>` shows changes since.
3. **Find boundaries and owners:** `CODEOWNERS` and workspace or build files (`pnpm-workspace.yaml`, `nx.json`, `settings.gradle`, `BUILD`, `go.work`). Commands often differ per package.
4. **Know what not to edit:** generated, vendored, and third-party paths. Find the generator or the upstream instead.
5. **Split broad questions.** For a question that spans many areas, give each read-only `light` agent one area and the same output shape: entry points, commands, conventions, risks, open questions. Verify any finding a decision depends on.
6. **Save the map.** Add or update the area's entry, stamped with today's commit, so the next session starts there.

Before changing shared code, continue with [impact-analysis](../impact-analysis/SKILL.md).

## Checks
- You can name: the build command, the test command, the convention for the file you'll change, and the tests that cover it.
- In a large repository: the target area's map entry is current.

## Pitfalls
- Dumping whole directories or huge files into context.
- Assuming the framework from file extensions.
- Ignoring uncommitted changes that may be the user's work.
- Opening credential or secret folders.
