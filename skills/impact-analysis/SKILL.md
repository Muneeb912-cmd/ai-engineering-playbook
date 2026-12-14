---
name: impact-analysis
description: Find everything a change can affect before making it, including dynamic and out-of-repo callers, and choose the tests that cover them. Use before changing shared code, public contracts, schemas, or config, and before any change in a large or legacy codebase.
metadata:
  model-class: standard
---

# Impact Analysis

## When to use
Before changing anything other code may depend on: shared helpers, base classes, public functions, APIs and events, columns, config keys, feature flags, build scripts. In a large or legacy codebase, treat code as shared until you've shown it isn't.

## Steps
1. **Name the surface.** List exactly what changes: symbol, signature, behavior, default value, error type, column, key, route, message shape. A changed default or a new exception is a change even when the signature stays the same.
2. **Static references.** Start with tools that understand the language: language-server "find references", call hierarchy, the compiler's errors after a trial change, `ctags` or `cscope` on older stacks. Then text-search for what those tools miss: other languages in the repo, docs, and scripts.
3. **Dynamic references.** Search for the name as a string, in every casing (`userId`, `user_id`, `USER_ID`) and in pieces:
   - reflection, `getattr`, `send`, `eval`, dependency-injection and plugin registries
   - routes, templates, serializers, ORM field names, SQL in strings, stored procedures
   - config files, environment variables, feature-flag keys, job schedulers, message topics
   - generated code, and the schema or spec it's generated from
4. **Outside the repository.** Other repositories, mobile app versions still in use, partner integrations, data pipelines, reports and dashboards that read the table, scripts on servers. Where they exist, check gateway, access, or query logs for real traffic. List whatever you can't check.
5. **Build graph.** Ask the build tool what depends on the changed package instead of guessing. Examples: `nx show projects --affected`, `turbo run test --filter=...[origin/main]`, `pnpm --filter "...<pkg>" test`, `bazel query "rdeps(//..., //path:target)"`, `mvn -pl <module> -amd test`.
6. **Stored data.** For schema or format changes, rows already written, caches, queued messages, backups, and older clients must keep working. Design with [api-design](../api-design/SKILL.md).
7. **Rate the blast radius:** how many call sites, how many owners, and whether any caller is outside the repo or can't be verified. Re-tier the task by what it can break ([`AGENTS.md`](../../AGENTS.md#task-size-tiers)).
8. **Choose tests** that cover the callers, not only the changed file: the build tool's "affected" selection, or the test runner's related-tests option. Callers with no tests are a gap. Add characterization tests for the important ones first ([legacy-code-audit](../legacy-code-audit/SKILL.md#making-the-first-change-safely)), or name the risk.
9. **Record** the result in the plan.

## Output
```
Surface:      what changes
Static refs:  N sites in M packages (tool used)
Dynamic refs: found · search terms used
External:     known consumers · unverifiable ones
Blast radius: Low / Medium / High → tier
Tests:        command that selects affected tests · callers with no tests
Unknowns:
```

## Checks
- A claim that nothing else uses something rests on a language-aware tool **and** a string search, and the search terms are listed.
- Every caller without tests is either covered first or named as a risk.

## Pitfalls
- Trusting one grep: it misses casing variants, names built from strings, and generated code.
- Searching only the current repository.
- Skipping generated or vendored directories, then editing the source they are generated from without regenerating.
- Treating a `light` agent's "no other callers" as proven ([model-routing](../model-routing/SKILL.md#4-for-each-step-stay-or-delegate)).
