---
name: verification-and-self-review
description: Choose and run the right checks for a change, verify end to end where it matters, and report results honestly. Use before claiming any change works or is complete.
metadata:
  model-class: standard
---

# Verification and Self-Review

## Steps
1. **Map criteria to checks.** Every acceptance criterion gets at least one piece of evidence. If the suite isn't reliably green, compare against a baseline taken before the change ([rule 06](../../rules/06-verification.md#suites-that-arent-green-or-fast)).
2. **Targeted first:** tests for touched modules and, for shared code, for their callers; type-check, lint.
3. **Broader as risk warrants:** full suite, production build, migrations on a dev DB.
4. **End-to-end for integrations:** drive the real flow on the local stack and observe responses (status codes, persisted fields).
5. **UI:** check in a real browser/device at small and large widths, with realistic data volume.
6. **Negative paths:** invalid input, unauthorized role, empty state.
7. **Clean up** test records and files you created.
8. **Self-review the diff** (see `rules/06-verification.md`).
9. **Report** each check as `command → observed result`. List anything not run, with the reason.

## Report snippet
```
✔ npm test → 26 passed, 0 failed (7 suites)
✔ npm run build → succeeded (tsc + vite)
✔ E2E: login → sign upload → PUT → GET asset 200 → create space → list shows fields → retire → delete
✖ Browser visual check → not run: automation couldn't attach to Chrome; needs manual look at /calendar
```

## Pitfalls
- Reporting "all good" from a stale run on different code.
- Treating a successful build as proof of correct behavior.
- Weakening or skipping tests to get green.
