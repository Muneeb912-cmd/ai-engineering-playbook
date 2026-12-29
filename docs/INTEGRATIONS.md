# Using the Playbook With Your AI Tools

The playbook is plain Markdown so it works with any assistant. The core idea: **point your tool's instruction file at `AGENTS.md`**, and let it load role and skill files when needed.

> Tool conventions change. File names below reflect common conventions at the time of writing — confirm against your tool's current documentation.

## 1. Add it to a project

Option A — submodule (recommended, keeps it updatable):
```
git submodule add https://github.com/Muneeb912-cmd/ai-engineering-playbook .playbook
```
A plain `git clone` of your repository leaves `.playbook/` empty. Clone with `--recurse-submodules`, or run `git submodule update --init` afterwards, and say so in your README or contributing guide. Update on purpose with `git submodule update --remote .playbook`, then commit the new pin.

Option B — copy into its own folder, so your project's `AGENTS.md` and `docs/` aren't overwritten:
```
mkdir -p <your-repo>/.playbook
cp -r ai-engineering-playbook/{AGENTS.md,rules,agents,skills,templates,docs,scripts} <your-repo>/.playbook/
```

With either option, create a short root `AGENTS.md` (or add to your existing one):
```markdown
Follow `.playbook/AGENTS.md`. Project-specific rules below take precedence.
If `.playbook/AGENTS.md` is missing or empty, say so before starting work; don't proceed as if you had read it.

## Project-Specific Rules
- ...

## Conflicts with the playbook
- None yet.
```
Recording deliberate deviations under "Conflicts with the playbook" stops each new session from rediscovering them.

### Instruction files a framework manages
Some frameworks write their own agent instructions: recent Next.js versions keep a marked block in `AGENTS.md` and re-add it during `next dev`, and Expo project templates add `AGENTS.md` / `CLAUDE.md`. Keep those notes, since they are repository-specific rules about the framework version. Add your playbook lines **outside** the generated markers, and check that they survive the framework's next run.

### Nested instruction files
A `CLAUDE.md` or `AGENTS.md` inside a subfolder (for example `app/` in a monorepo) applies only when the tool works in that folder, and some tools never read it. The playbook pointer belongs in the **root** file.

### Check that it loads
Adding the submodule or the files does nothing until an instruction file your tool reads points at them. After setup:
1. `git submodule status .playbook`: a leading `-` means the submodule isn't initialized.
2. The root file your tool reads (see the table below) mentions `.playbook/AGENTS.md`, or imports it in Claude Code.
3. Start a new session and ask which instruction files it loaded. The answer should include `.playbook/AGENTS.md`. With an import (Claude Code), it can list the ten non-negotiables without opening any file.
4. **Optional, every session: a canary.** Add `PLAYBOOK_CANARY = <word>` to the root file with an unusual word and no explanation of what it does. The rule that uses it is the last section of `.playbook/AGENTS.md`, so the first reply starts with the word only if the whole playbook file was read. A missing word means it didn't load or was cut off. It shows loading, not that the rules are followed, and a model may occasionally drop it. Leave it out where scripts or CI read the output.

Project rules that proved useful are short and checkable:
- What the project is, and the exact run and test commands.
- Which branch maps to which environment, and what must pass before merging.
- Where secrets live (outside the repository) and that they are never printed.
- Server-side authorization, with a test for the denied path.
- Migration rules: numbered, additive, never edit one that has shipped.
- Domain invariants, such as money stored as integer minor units.
- Shared-machine hazards: ports and databases that belong to other projects.

After updating the submodule, re-run `sync-agents.mjs` if you use it.

### Large repositories and monorepos
- **Keep the root file short** and put area rules next to the code: a nested `AGENTS.md` per package or area, or your tool's equivalent (a subdirectory `CLAUDE.md`, Cursor rules scoped by glob). The playbook pointer and any rule every area needs stay in the root file, because some tools never read [nested files](#nested-instruction-files); check how yours resolves them.
- **An area file holds** what the area is, its exact build and test commands, the current convention and the deprecated ones, paths not to edit, and its owners. Keep weaknesses out of it unless the repository is private.
- **Name generated, vendored, and third-party paths** in the root file, with what generates each.
- **`CODEOWNERS`** tells the agent who reviews what; batches of a [large-scale change](../skills/large-scale-change/SKILL.md) follow it.
- **Keep a private [codebase map](../templates/CODEBASE_MAP.md)** beside `PROJECT_CONTEXT.md` for what doesn't belong in the repository.

## 2. Wire it into your tool

| Tool | Where instructions usually live | What to put there |
|---|---|---|
| Tools that read `AGENTS.md` (e.g. OpenAI Codex, Cursor, and others) | `AGENTS.md` at repo root | The playbook's `AGENTS.md` (+ project rules) |
| Claude Code | `CLAUDE.md` | `@AGENTS.md` (your project rules) and `@.playbook/AGENTS.md`, so both load at session start; see the note below before copying skills |
| Gemini CLI | `GEMINI.md` | A line pointing to `AGENTS.md` |
| Google Antigravity | Global/workspace rules and skills directories | `AGENTS.md` content as a rule; copy `skills/*` into the skills directory |
| GitHub Copilot | `.github/copilot-instructions.md` | Condensed non-negotiables + link to `AGENTS.md` |
| Cursor | `.cursor/rules/*.mdc` or `AGENTS.md` | Either works; rules files can scope by glob |
| Windsurf / others | Their rules file | Paste the non-negotiables; link the rest |
| Chat assistants (no repo access) | Custom instructions / system prompt | Paste `AGENTS.md`; attach role files as needed |

**Copying skills into a tool's skills folder:** skills link to `../../rules/`, `../../templates/`, and each other, so a skill copied on its own has broken links. Update those links to point into `.playbook/`, or skip copying and reference the skills in place. Also check for name clashes with the tool's built-in skills or commands (for example, Claude Code has its own `/security-review`) and rename if needed.

**Using more than one tool on a project:** keep the rules in `AGENTS.md` and let every other instruction file point to it, so they can't drift apart. To move a task from one tool to another, see [CROSS-MODEL-HANDOFF.md](CROSS-MODEL-HANDOFF.md).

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
