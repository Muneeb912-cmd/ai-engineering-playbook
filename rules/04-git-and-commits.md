# 04 — Git and Commits

## Respect the existing workflow
Use the repository's branch and release model. Don't introduce a new one.

Suggested branch names when none exists:
`feature/<slug>` · `fix/<slug>` · `hotfix/<slug>` · `refactor/<slug>` · `docs/<slug>` · `test/<slug>`

## Conventional Commits
```
<type>(<scope>): <imperative summary>
```
Types: `feat` `fix` `refactor` `perf` `test` `docs` `build` `ci` `chore` `style` `revert`

Examples:
- `feat(auth): add biometric login`
- `fix(camera): release image reader resources`
- `docs(setup): document local development`

**Split by concern.** A layout fix, a feature, and a second feature become three commits, not one.

## Before every commit
1. `git status` and `git diff` — know exactly what changed.
2. Stage by explicit path. Never `git add .` when unrelated or sensitive files could be present.
3. `git diff --cached` — review what will be committed.
4. Check for: secrets, generated artifacts (`dist/`, build outputs), debug code, unrelated edits.
5. Check for **line-ending-only churn**: a file listed by `git diff --stat` but not by `git diff --ignore-cr-at-eol --stat` differs only in line endings. Keep it out of the commit. Restoring it discards the working copy, so do that only for churn you created, or with approval. Don't use `--ignore-all-space` for this: it also hides indentation changes that alter behavior (Python, YAML).
6. Run the relevant checks (see [06](06-verification.md)).

## Authorization
- Do not commit, push, open a PR, or merge unless the user asked or the established workflow clearly authorizes it.
- Never rewrite shared history or force-push without explicit approval.
- Never claim a commit or push happened unless the command output confirmed it. Report the hash and range (e.g. `5faa576..f68583b`).

## Identity
Commit with the identity configured for the repository. Don't change `user.name`/`user.email` without being asked.
