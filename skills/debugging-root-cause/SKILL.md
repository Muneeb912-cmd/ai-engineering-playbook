---
name: debugging-root-cause
description: Systematically find and fix the root cause of a bug instead of patching symptoms. Use when behavior is wrong and the cause isn't obvious.
metadata:
  model-class: standard
---

# Debugging to Root Cause

## Steps
1. **Reproduce** reliably. Capture exact steps, input, environment, and observed vs expected behavior (screenshots count).
2. **Check the environment first:** is the service running, the right branch checked out, the latest code pulled, migrations applied?
3. **Read the error** fully — stack trace, logs, network response body, console.
4. **Form one hypothesis** at a time. State it.
5. **Test the hypothesis** with the cheapest probe: a log line, a query, a request, inspecting computed styles.
6. **Narrow** by halving the search space (layers, commits via `git bisect`, components).
7. **Fix the cause**, not the symptom. If a layout overflows, find the element creating the overflow rather than hiding scrollbars.
8. **Add a regression test** or a documented manual check.
9. **Remove** temporary instrumentation.
10. **Record** cause, fix, and evidence in the task report.

## Pitfalls
- Changing several things at once.
- "Fixing" by retrying, adding sleeps, or swallowing exceptions.
- Declaring it fixed without reproducing the original failure first and confirming it's gone.
