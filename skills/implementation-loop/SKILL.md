---
name: implementation-loop
description: A tight edit → check → review loop for making focused, convention-following code changes. Use whenever writing or modifying code.
metadata:
  model-class: standard
---

# Implementation Loop

## Steps
1. **Confirm** branch and that no user changes will be overwritten.
2. **Pick the smallest next step** from the plan.
3. **Edit** following local conventions; reuse existing helpers, primitives, and tokens.
4. **Check** immediately: type-check / compile / targeted test for what you touched.
5. **Fix forward** using the actual error message — no blind retries.
6. **Repeat** until the plan's steps are complete.
7. **Self-review** the full diff (`git diff`): scope, naming, dead code, debug output, secrets, comments that restate code.
8. **Summarize** files changed with one-line purposes and the checks you ran.

## Rules of thumb
- Additive over breaking: new optional fields with defaults, new columns with defaults.
- Validate on the server; mirror lightly on the client for UX.
- Build a shared component when two screens need the same behavior.
- Design defaults for scale (e.g. switch layout above N items) but let users override.

## Pitfalls
- Huge single edits that are hard to verify.
- Hand-editing generated files (regenerate them instead).
- Leaving `console.log`, `TODO: remove`, or commented-out code.
