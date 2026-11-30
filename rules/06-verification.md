# 06 — Verification and Self-Review

## Choose checks by change type

| Change | Minimum checks |
|---|---|
| Logic / API | Targeted unit + integration tests, type-check |
| Schema / migration | Run migration on a dev DB, verify idempotency, run API tests |
| UI | Type-check, build, visual check in a real browser/device at small + large viewports |
| Config / build | Full build, start the app |
| Security-sensitive | Tests for allowed **and** denied paths |
| Docs only | Link and render check |

Prefer end-to-end evidence for critical paths (e.g. sign in → upload → create → read back → clean up test data).

## Failures
- Inspect failures; distinguish **pre-existing** from **introduced**.
- Never delete, skip, or weaken tests just to make checks pass.

## Self-review the final diff for
- Requirement coverage
- Correctness and edge cases
- Security and tenant boundaries
- Regressions and unnecessary changes
- Missing tests
- Resource leaks
- Accidental secrets or debug code

## Honesty rules
- A check "passed" only if it was run and the output was observed. Report the exact command and result (e.g. `26/26 passing, 0 failed`).
- If a check couldn't run, record: the command, why it couldn't run, and what remains unverified.
- Clean up test data you create in shared or demo environments.
- Don't mark a task complete while a known critical issue remains — report partial completion and blockers.
