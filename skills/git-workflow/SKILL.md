---
name: git-workflow
description: Inspect, stage, commit, push, open PRs, and create repositories safely with Conventional Commits and verified results. Use for any Git or GitHub operation.
metadata:
  model-class: standard
---

# Git Workflow

## Inspect
```
git status -sb
git branch -vv
git remote -v
git log -n 5 --oneline
git fetch origin
git diff --stat
git diff --ignore-cr-at-eol --stat   # files missing here differ only in line endings
```

## Stage and commit (by concern)
```
git add -- <explicit paths for concern A>
git diff --cached
git commit -m "fix(layout): <imperative summary>"

git add -- <explicit paths for concern B>
git commit -m "feat(spaces): <imperative summary>"
```
Leave line-ending-only files unstaged. `git restore --worktree -- <file>` discards the working copy: use it only for churn you created, or with approval ([rule 04](../../rules/04-git-and-commits.md#before-every-commit)).

## Before pushing
- Checks pass on this exact tree (build, tests).
- No secrets, artifacts, or noise staged.
- Authorized to push.

## Push and verify
```
git push origin <branch>
git status -sb        # expect "## <branch>...origin/<branch>" with no changes
git log -n <k> --oneline
```
Report hashes and the pushed range from the output.

## Pull requests
- Base each PR on the integration branch, not on another PR's branch. Stacked PRs merged quickly land in their bases and need a cleanup PR.
- If a hook or permission rule blocks `gh pr create`, `gh pr merge`, or a worktree removal, use the flow your project provides or give the user the exact command. Never bypass it.

## Parallel branches and worktrees
- One worktree per agent, with an absolute path in `git worktree add`. Agents push branches; the orchestrator reviews and opens PRs.
- Before merging an agent branch: `git ls-tree <branch> node_modules` prints nothing (a committed dependency symlink replaces the real directory). Check every exit code.
- Before building anything for testers: `git fetch`, compare the branches that carry work, and report which branch and commit went into the build.

## Create a repository (GitHub CLI)
1. Confirm **owner** (personal vs organization), **name**, and **visibility** with the user.
2. Check the name is free: `gh repo view <owner>/<name>` should fail.
3. Initialize locally, scan for secrets and private files, commit, then use the confirmed visibility (if unsure, `--private`):
   ```
   gh repo create <owner>/<name> --<private|public> --source . --remote origin --push --description "<desc>"
   ```
4. Verify: `gh repo view <owner>/<name> --json url,visibility,defaultBranchRef`.

## Never without approval
Force-push · history rewrite · deleting branches others use · merging to protected branches · changing visibility of existing repos.
