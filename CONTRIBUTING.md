# Contributing

Thanks for helping improve the playbook.

## What makes a good change
- **Generic:** works across tools, languages, and teams. Tool-specific notes go in `docs/INTEGRATIONS.md`.
- **Actionable:** a rule an agent can follow and a reviewer can check.
- **Evidence-based:** field notes come from real incidents or practice, described without private details.
- **Concise:** prefer editing an existing rule over adding a new file.

## Where things go
| Kind | Location |
|---|---|
| Must-follow behavior | `rules/` (summarize in `AGENTS.md` only if it's a non-negotiable) |
| Role responsibilities | `agents/` |
| Step-by-step procedure | `skills/<name>/SKILL.md` |
| Reusable document shape | `templates/` |
| Process / lifecycle | `docs/WORKFLOW.md` |
| Platform and model facts | `scripts/platforms.json` and `docs/MODEL-ROUTING.md`, with the date checked and an official source |

## Process
1. Open an issue describing the problem the change solves.
2. Branch: `docs/<slug>` or `feat/<slug>`.
3. Conventional Commits: `docs(rules): clarify line-ending checks`.
4. Update `CHANGELOG.md`.
5. Run `node scripts/validate.mjs` from the repository root.
6. For a change meant to alter assistant behavior, add or run a [behavior eval](evals/README.md) and report the result.
7. Open a PR using the template.

## Never include
Secrets, credentials, personal data, or private project details.
