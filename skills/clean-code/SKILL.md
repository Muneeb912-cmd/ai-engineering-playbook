---
name: clean-code
description: Write lean, readable code without boilerplate, and clean up existing code without changing behavior. Use when writing new code, reviewing a diff for bloat, or when asked to clean up, simplify, or refactor.
metadata:
  model-class: standard
---

# Clean Code

Standard: [rules/10](../../rules/10-clean-code.md).

## Writing new code
1. **Search first** for an existing helper, type, component, or platform feature.
2. **Write the direct version** that meets today's criteria.
3. **Name** things by what they mean in the domain.
4. **Add structure only when it pays:** a second real caller, a boundary to test, or a rule that must live in one place.
5. **Delete pass:** reread the diff and remove everything the criteria don't need.

## Cleaning existing code
1. **Agree the scope** (files or module). Cleanup is its own task, not a passenger on a feature.
2. **Get a safety net:** passing tests, or characterization tests added first.
3. **One kind of change at a time:** remove dead code → rename → extract or inline → simplify control flow.
4. **Run checks after each step** and commit separately as `refactor:` or `chore:`.
5. **Keep formatting-only changes in their own commit.**
6. **Stop at behavior changes.** Report bugs found; fix them separately.

## Bloat to look for
| Smell | Fix |
|---|---|
| Interface or factory with one implementation and no test seam | Inline it |
| Wrapper that only forwards a call | Call the target |
| Comment restating the code | Delete; rename if unclear |
| `try/catch` that logs and rethrows, or swallows | Handle meaningfully or remove |
| Checks for states the types already rule out | Remove |
| Options, flags, or parameters nobody passes | Remove |
| Copied blocks that must change together | Extract one source of truth |
| Generated example files, unused scaffolding | Delete |

## Checks
- Same tests pass before and after a cleanup, with none weakened.
- Removed code has no remaining references, including dynamic ones.

## Pitfalls
- Merging code that only looks alike and changes for different reasons.
- Replacing duplication with a flag-driven abstraction that is harder to read.
- Shortening code until it is clever instead of clear.
- Removing validation, error handling, accessibility, or tests as "boilerplate".
