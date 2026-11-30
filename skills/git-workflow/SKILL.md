---
name: git-workflow
description: Inspect, stage, commit, push, open PRs, and create repositories safely with Conventional Commits and verified results. Use for any Git or GitHub operation.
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
git diff --ignore-all-space --stat   # spot line-ending-only churn
```

## Stage and commit (by concern)
```
git add -- <explicit paths for concern A>
git diff --cached
git commit -m "fix(layout): <imperative summary>"

git add -- <explicit paths for concern B>
git commit -m "feat(spaces): <imperative summary>"
```
Restore files whose only change is line endings: `git restore --worktree -- <file>`.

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
3. Initialize locally, commit, then:
   ```
   gh repo create <owner>/<name> --public --source . --remote origin --push --description "<desc>"
   ```
4. Verify: `gh repo view <owner>/<name> --json url,visibility,defaultBranchRef`.

## Never without approval
Force-push · history rewrite · deleting branches others use · merging to protected branches · changing visibility of existing repos.
