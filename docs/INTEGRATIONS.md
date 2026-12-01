# Using the Playbook With Your AI Tools

The playbook is plain Markdown so it works with any assistant. The core idea: **point your tool's instruction file at `AGENTS.md`**, and let it load role and skill files when needed.

> Tool conventions change. File names below reflect common conventions at the time of writing — confirm against your tool's current documentation.

## 1. Add it to a project

Option A — copy into its own folder, so your project's `AGENTS.md` and `docs/` aren't overwritten:
```
mkdir -p <your-repo>/.playbook
cp -r ai-engineering-playbook/{AGENTS.md,rules,agents,skills,templates,docs,scripts} <your-repo>/.playbook/
```

Option B — submodule (keeps it updatable):
```
git submodule add https://github.com/Muneeb912-cmd/ai-engineering-playbook .playbook
```
With either option, create a short root `AGENTS.md` (or add to your existing one) that says: *"Follow `.playbook/AGENTS.md`. Project-specific rules below take precedence."* and add your project rules underneath.

## 2. Wire it into your tool

| Tool | Where instructions usually live | What to put there |
|---|---|---|
| Tools that read `AGENTS.md` (e.g. OpenAI Codex, Cursor, and others) | `AGENTS.md` at repo root | The playbook's `AGENTS.md` (+ project rules) |
| Claude Code | `CLAUDE.md` | An import line, `@.playbook/AGENTS.md`; see the note below before copying skills |
| Gemini CLI | `GEMINI.md` | A line pointing to `AGENTS.md` |
| Google Antigravity | Global/workspace rules and skills directories | `AGENTS.md` content as a rule; copy `skills/*` into the skills directory |
| GitHub Copilot | `.github/copilot-instructions.md` | Condensed non-negotiables + link to `AGENTS.md` |
| Cursor | `.cursor/rules/*.mdc` or `AGENTS.md` | Either works; rules files can scope by glob |
| Windsurf / others | Their rules file | Paste the non-negotiables; link the rest |
| Chat assistants (no repo access) | Custom instructions / system prompt | Paste `AGENTS.md`; attach role files as needed |

**Copying skills into a tool's skills folder:** skills link to `../../rules/`, `../../templates/`, and each other, so a skill copied on its own has broken links. Update those links to point into `.playbook/`, or skip copying and reference the skills in place. Also check for name clashes with the tool's built-in skills or commands (for example, Claude Code has its own `/security-review`) and rename if needed.

## 3. Configure reporting

Add one line to your project or global instructions:
```
REPORTS_ROOT = <path>    # e.g. ~/reports; keep it out of public repos
```
Read [safe storage](../rules/07-reporting-and-continuity.md#safe-storage) before choosing. Templates are in [`templates/`](../templates/).

## Per-role models

Instructions alone can't change which model runs. Native subagent files can. From your project root:
```
node .playbook/scripts/sync-agents.mjs --platform claude-code --dry-run
```
Supported platforms, overrides, and manual setup for other tools: [MODEL-ROUTING.md](MODEL-ROUTING.md).

## Enforce what matters

Instructions can be ignored. Back the important ones with controls the assistant can't talk its way past:

| Rule | Mechanical control |
|---|---|
| No secrets committed | Pre-commit scanner, CI scan, host push protection |
| No unapproved push or merge | Branch protection with required review; limited agent credentials |
| Checks must pass | Required CI status checks |
| No destructive commands | The tool's permission settings or a sandbox |
| No surprise model spend | Plan spend limits; an organization model allowlist where offered |
| Trusted dependencies | Lockfile installs, dependency alerts, review of manifest changes |
| No private records in public | Records outside the repo; `.gitignore` as a backstop |

## 4. Using roles

- Ask for a role explicitly: *"Act as the Security Reviewer from agents/security-reviewer.md and review this diff."*
- Or let the Orchestrator assign roles by tier.
- In multi-agent tools, give each sub-agent its role file as its system prompt plus the handoff brief.

## 5. Global vs project rules

- **Global** (your user-level instructions): `AGENTS.md` essentials + your `REPORTS_ROOT`.
- **Project** (repo-level): stack, commands, architecture, design system, domain vocabulary, anything that overrides the playbook.
