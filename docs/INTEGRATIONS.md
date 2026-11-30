# Using the Playbook With Your AI Tools

The playbook is plain Markdown so it works with any assistant. The core idea: **point your tool's instruction file at `AGENTS.md`**, and let it load role and skill files when needed.

> Tool conventions change. File names below reflect common conventions at the time of writing — confirm against your tool's current documentation.

## 1. Add it to a project

Option A — copy:
```
cp -r ai-engineering-playbook/{AGENTS.md,rules,agents,skills,templates,docs} <your-repo>/
```

Option B — submodule (keeps it updatable):
```
git submodule add https://github.com/Muneeb912-cmd/ai-engineering-playbook .playbook
```
Then create a short root `AGENTS.md` that says: *"Follow `.playbook/AGENTS.md`. Project-specific rules below take precedence."* and add your project rules underneath.

## 2. Wire it into your tool

| Tool | Where instructions usually live | What to put there |
|---|---|---|
| Tools that read `AGENTS.md` (e.g. OpenAI Codex, Cursor, and others) | `AGENTS.md` at repo root | The playbook's `AGENTS.md` (+ project rules) |
| Claude Code | `CLAUDE.md` | A line pointing to `AGENTS.md`; skills can go in `.claude/skills/<name>/SKILL.md` |
| Gemini CLI | `GEMINI.md` | A line pointing to `AGENTS.md` |
| Google Antigravity | Global/workspace rules and skills directories | `AGENTS.md` content as a rule; copy `skills/*` into the skills directory |
| GitHub Copilot | `.github/copilot-instructions.md` | Condensed non-negotiables + link to `AGENTS.md` |
| Cursor | `.cursor/rules/*.mdc` or `AGENTS.md` | Either works; rules files can scope by glob |
| Windsurf / others | Their rules file | Paste the non-negotiables; link the rest |
| Chat assistants (no repo access) | Custom instructions / system prompt | Paste `AGENTS.md`; attach role files as needed |

## 3. Configure reporting

Add one line to your project or global instructions:
```
REPORTS_ROOT = <path>    # e.g. G:\Reports, ~/reports, or docs/reports
```
Templates are in [`templates/`](../templates/).

## 4. Using roles

- Ask for a role explicitly: *"Act as the Security Reviewer from agents/security-reviewer.md and review this diff."*
- Or let the Orchestrator assign roles by tier.
- In multi-agent tools, give each sub-agent its role file as its system prompt plus the handoff brief.

## 5. Global vs project rules

- **Global** (your user-level instructions): `AGENTS.md` essentials + your `REPORTS_ROOT`.
- **Project** (repo-level): stack, commands, architecture, design system, domain vocabulary, anything that overrides the playbook.
