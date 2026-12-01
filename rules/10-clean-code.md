# 10 — Clean Code, No Boilerplate

Write the least code that clearly and safely solves the actual problem. Every line is something a reader must understand and someone must maintain.

## Write
- Names that make the intent obvious; functions that do one thing.
- Early returns over deep nesting.
- One source of truth for each business rule, constant, and type.
- The language, framework, and project helpers before custom code or new packages.
- Errors handled where something useful can be done; otherwise let them surface.
- Comments for why, constraints, and surprises.

## Don't generate
- Abstractions, layers, config options, or extension points for needs that don't exist yet.
- Pass-through wrappers, single-use interfaces, and speculative base classes.
- Comments or docstrings that restate the signature, banner comments, and narration of the edit ("added", "updated", "new version").
- Defensive checks for impossible states, or `try/catch` around code that can't usefully handle the failure.
- Parallel copies (`utils2`, `ComponentNew`) instead of changing the original.
- Unrequested files: demos, example usage, extra READMEs, placeholder tests.
- Dead code, commented-out code, unused imports and variables.

## Not boilerplate: never cut these
Input validation at boundaries · authorization · meaningful error handling · tests · types and contracts · accessibility · loading, empty, and error states.

## Judgment
- Prefer a little duplication over the wrong abstraction. Extract when the copies must change together.
- Match the codebase, even where you would choose differently. Propose convention changes separately.
- Let formatters and linters settle style.
- Cleanup preserves behavior and ships separately from features and fixes.

Procedure: [`skills/clean-code`](../skills/clean-code/SKILL.md).
