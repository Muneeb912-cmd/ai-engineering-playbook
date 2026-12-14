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
| Shared code, contract, or config | Tests for the callers found by [impact analysis](../skills/impact-analysis/SKILL.md), not only the changed file |

Prefer end-to-end evidence for critical paths (e.g. sign in → upload → create → read back → clean up test data).

## Failures
- Inspect failures; distinguish **pre-existing** from **introduced**.
- Never delete, skip, or weaken tests just to make checks pass.

## Suites that aren't green or fast
Common in legacy and large codebases.
- **Baseline before changing anything.** Run the checks you'll rely on against the unchanged code. Record failures, and flaky tests with how often they fail. After the change, compare: report new failures, fixed ones, and unchanged ones separately. A pre-existing failure is not a pass, and not something to hide.
- **When the full suite is too slow to run per change,** run the tests selected by [impact analysis](../skills/impact-analysis/SKILL.md), name the selection command, and report the result as "affected tests only". The full suite runs in CI, and counts only once it has run there.
- **When the code can't be built or run locally,** say so and record why. Reproduce the old toolchain in a container or VM pinned to its versions before guessing at fixes, and list what stays unverified.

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
