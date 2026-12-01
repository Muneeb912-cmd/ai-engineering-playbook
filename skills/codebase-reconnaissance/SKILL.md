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

## Checks
- You can name: the build command, the test command, the convention for the file you'll change, and the tests that cover it.

## Pitfalls
- Dumping whole directories or huge files into context.
- Assuming the framework from file extensions.
- Ignoring uncommitted changes that may be the user's work.
- Opening credential or secret folders.
