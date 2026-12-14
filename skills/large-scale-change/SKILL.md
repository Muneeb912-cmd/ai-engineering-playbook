---
name: large-scale-change
description: Plan and carry out one logical change across many files, packages, or teams, such as an API migration, framework upgrade, rename, or deprecation, in small reversible batches. Use when the change has more call sites than one reviewable pull request can hold.
metadata:
  model-class: standard
---

# Large-Scale Change

Always L. Plan at `deep` and get the plan approved ([rule 03](../../rules/03-efficient-usage.md#models-effort-and-agents)); batches run at `standard`.

## When to use
Moving callers from an old API to a new one, framework or language upgrades, renames across packages, removing a deprecated pattern, applying a new rule everywhere. To replace one subsystem, combine this with the strangler steps in [legacy-code-audit](../legacy-code-audit/SKILL.md#making-the-first-change-safely).

## Steps
1. **Scope it with a number.** Run [impact-analysis](../impact-analysis/SKILL.md). Record how many old uses there are and the exact command that counts them. That command measures progress for the rest of the change.
2. **Expand.** Add the new path beside the old one and remove nothing. Both must work at once, so no caller has to move on a set day. For data: add the new column or table, write to both, backfill, read from the new one, then stop writing the old one.
3. **Ratchet.** Add a lint rule, CI check, or allow-list that fails on **new** uses of the old path and tolerates the existing ones. The count can only go down. Add one old use on purpose to prove the ratchet fails, then remove it.
4. **Automate the edit.** Make mechanical changes with a codemod or refactoring tool (for example `jscodeshift`, `ts-morph`, OpenRewrite, LibCST, `comby`, Semgrep autofix, or the IDE's structural replace). Test it on fixtures that include the awkward cases, then run it. Have the model write the codemod and handle what it can't. Hand-editing hundreds of call sites drifts, and reviewers can't keep up.
5. **Batch.** A batch covers one owner or package, can be reviewed in one sitting, can be reverted on its own, and passes its affected tests. Keep batches behavior-preserving; a behavior change gets its own PR.
6. **Order the batches.** Start with the best-tested, lowest-risk code to prove the codemod. Do critical paths next. Leave callers you can't verify for last, behind a flag or still on the old path.
7. **Keep a [migration ledger](../../templates/MIGRATION_LEDGER.md):** the count before and after each batch, PR links, exceptions, and the rollback. Update it every session so any agent can resume.
8. **Contract.** Remove the old path only when the count is zero, logs show no traffic from outside consumers for an agreed period, and the owner approves. Then remove the ratchet's allow-list.

## Parallel agents
Independent batches can run in parallel: one worktree and branch per agent ([rule 09](../../rules/09-field-notes.md#parallel-agents-and-worktrees)), the same codemod version, one batch each. The orchestrator merges them one at a time and re-runs the count after each merge.

## Checks
- The count command's output is recorded before and after every batch.
- Each batch builds and passes its affected tests on its own.
- The ratchet was seen failing on a deliberate old use.
- Every batch, and the contract step, has a rollback.

## Pitfalls
- One 400-file PR nobody can review.
- Mixing formatting, cleanup, or bug fixes into migration batches.
- Removing the old path while an app version, partner, or job still calls it.
- A codemod that quietly skips files it can't parse. Count the skipped files.
- A long-lived migration branch that conflicts every day. Merge batches to the main line as they pass.
