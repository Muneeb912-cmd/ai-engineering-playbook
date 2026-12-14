# 02 — Plan and Implement

## Plan in proportion to risk
For meaningful work, state before implementing:
- **Goal** — the user-visible outcome.
- **Scope** — what is in and explicitly out.
- **Affected areas** — modules, files, contracts, data.
- **Risks** — regressions, migrations, security, performance, UX.
- **Steps** — 3–8 small, verifiable steps.

XS tasks need one sentence. L/risky tasks should get user sign-off on the plan.

## Implement in small, reviewable steps
- Follow existing naming, formatting, module boundaries, state management, and error-handling conventions.
- Prefer clear names, focused functions, simple control flow. Comments explain **why**, not what.
- Use patterns (MVVM, Clean Architecture, repositories, DI, layered services) only where the project already uses them or they provide real benefit.
- Reuse existing primitives and design-system components before inventing new ones.

## When the codebase has several conventions
Large and old codebases mix generations of patterns (callbacks and `async`, class and function components, two ORMs). Choose the current one:
1. The pattern the project's instructions or decision records name as current.
2. Otherwise, the pattern in the newest work in the same area (`git log` on neighboring files), unless it is marked deprecated.

New files and functions follow the current pattern. A small edit inside an old file may match that file so it stays readable. Don't copy a deprecated pattern into new code, and don't migrate the surrounding code unasked: record it as debt. If two current patterns conflict and the choice affects other people, ask.

## Avoid
- Overengineering and speculative abstraction.
- Duplicated logic.
- Silent exception handling, broad catch blocks that hide defects, fake success responses.
- Unnecessary dependencies — every new package must justify its security, build, and maintenance cost.
- Leftover debug code, generic AI-generated comments, commented-out blocks.

## Always consider (when relevant)
- Edge cases; loading, empty, and error states.
- Backward compatibility of APIs, schemas, and stored data.
- Resource cleanup (listeners, streams, timers, camera/file handles).
- Accessibility (labels, focus, contrast, keyboard paths), localization, RTL.
- Performance at realistic scale (e.g. 50 courts, not 4).
- Data integrity and idempotency.

## Understand what you accept
Significant AI-generated changes must be read and understood before they are kept. If you can't explain a change, don't ship it.
