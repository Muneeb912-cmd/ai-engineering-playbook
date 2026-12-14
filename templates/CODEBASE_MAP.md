# <Project Name> — Codebase Map

> For repositories too large to re-read every session. One section per area; update an area when you verify it, and record the commit.
> Store privately beside `PROJECT_CONTEXT.md`. Commands and conventions that are safe to publish can also go in the area's own `AGENTS.md`. Weaknesses and secrets never go in a public repository (playbook rule 07, "Safe storage").
> Last updated: YYYY-MM-DD

## Overview
- **Layout:** top-level areas, one line each.
- **Build system(s):** how packages depend on each other; the command that lists what a change affects.
- **Don't edit:** generated, vendored, and third-party paths, and what generates each.

## Areas

### `<area/path>`
- **Verified at:** `<commit>` on YYYY-MM-DD
- **Purpose:** one line
- **Owners:** team or `CODEOWNERS` entry
- **Entry points:** routes, jobs, CLIs, consumers
- **Commands:** build · test · lint (exact, for this area)
- **Depends on / used by:**
- **Conventions:** current pattern to follow · deprecated patterns not to spread
- **Tests:** where they are; known failures and flaky tests, with how often
- **Careful:** dynamic dispatch, hidden callers, fragile spots, behavior only seen in production
- **Unknowns:** questions for the owners

## Cross-cutting
Where auth, configuration, logging, feature flags, and error handling live.
