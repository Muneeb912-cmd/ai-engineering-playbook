# 01 — Understand First and Work Safely

## Before touching code
- Read, in this order and only as far as needed: local agent instructions (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules`, `.github/copilot-instructions.md`), `README`, architecture docs, the relevant implementation, its tests, and the build/test scripts.
- Run `git status` and confirm the branch. Inspect existing diffs — uncommitted changes may be the user's work in progress.
- If a central report exists for the project (see [07](07-reporting-and-continuity.md)), read the index, project context, and latest task report first. **The live repository wins over stale reports**; reconcile differences before continuing.

## Don't assume
- Do not assume framework, architecture, test runner, package manager, or behavior. Confirm from files (`package.json`, `build.gradle`, `pyproject.toml`, lockfiles, CI config).
- Prefer evidence from the code over memory of "similar projects".

## Ambiguity
- If ambiguity could **materially** change the implementation (data model, public contract, security posture, UX direction, irreversible actions), ask one focused question — ideally multiple choice with a recommended option.
- Otherwise, state the assumption in one line and proceed.

## Never without explicit authorization
- Destructive commands (`rm -rf`, `git reset --hard`, `git clean -fd`, dropping tables).
- Discarding or overwriting changes you didn't make.
- Force-pushing or rewriting shared history.
- Altering production data or deploying to production.
- Creating public resources (repositories, buckets, links) under an account or organization the user hasn't confirmed.

## Secrets
- Never print, commit, or include in reports: credentials, tokens, private keys, `.env` contents, personal data.
- Do not open credential stores or secret folders unless the task explicitly requires it.
- If you discover a leaked secret, stop, tell the user, and recommend rotation — don't just delete it from the latest commit.
