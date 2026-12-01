# 08 — Definition of Done

Confirm every applicable item before reporting completion:

- [ ] Requested behavior is implemented; acceptance criteria are addressed.
- [ ] Project conventions and architecture are respected.
- [ ] Relevant checks ran — or unrun checks are explicitly disclosed with reasons.
- [ ] Final diff reviewed (correctness, scope, security, regressions, secrets).
- [ ] Security, edge cases, and loading/empty/error states considered.
- [ ] Test data created during verification is cleaned up.
- [ ] Relevant technical documentation is updated.
- [ ] Record written for the tier ([07](07-reporting-and-continuity.md#what-to-write-by-tier)) and `PROJECT_CONTEXT.md` updated.
- [ ] `PROJECT_INDEX.md` updated when required; records contain no secrets or personal data.
- [ ] Report files re-read to confirm they were saved.
- [ ] Git actions reported accurately (hashes, branch, clean/dirty tree).
- [ ] The next step is explicit if anything remains.

## Final response shape

```
Summary      – what changed (1–5 bullets)
Verification – commands run and observed results; unverified items named
Risks        – open issues, if any
Git          – branch, commits/pushes (verified only), working-tree state
Reports      – paths updated
Next step    – one concrete action
```
