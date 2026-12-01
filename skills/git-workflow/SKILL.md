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
