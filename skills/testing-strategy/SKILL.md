---
name: testing-strategy
description: Decide what to test, at which level, and how to keep tests trustworthy. Use when adding tests to a feature or untested area, fixing a bug, or when a test suite is slow, flaky, or fails to catch regressions.
metadata:
  model-class: standard
---

# Testing Strategy

## When to use
Planning tests. For choosing which checks to run on a finished change, use [verification-and-self-review](../verification-and-self-review/SKILL.md).

## Steps
1. **List the risks:** what would hurt users or data if it broke. Test those first.
2. **Pick the lowest level that can catch each failure:**

   | Level | Best for |
   |---|---|
   | Unit | Rules, calculations, edge cases |
   | Integration | Database queries, transactions, module boundaries |
   | Contract | APIs and events shared across teams or deploys |
   | End to end | A few critical user journeys |

3. **Test behavior** through public interfaces, not private details.
4. **Cover failure paths:** invalid input, denied access, timeouts, retries, duplicates, boundaries.
5. **Make tests deterministic:** control time, randomness, order, and network. Each test creates its own data.
6. **Mock at boundaries you don't own;** use real dependencies where behavior matters, such as the database.
7. **For a bug,** write the failing test first and see it fail for the right reason.

## Checks
- A new test fails without the change and passes with it.
- Tests pass alone, together, and repeatedly.

## Pitfalls
- Chasing a coverage number; coverage shows what ran, not what was asserted.
- Large snapshots that get approved without reading.
- Sleeps used to hide timing problems.
- Real personal data in fixtures.
