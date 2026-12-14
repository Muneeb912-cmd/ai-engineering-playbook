# Model Routing

Use each model where it gives a verified result for the least usage. The rules are in [rule 03](../rules/03-efficient-usage.md#models-effort-and-agents), the procedure is in [`skills/model-routing`](../skills/model-routing/SKILL.md), and this page holds setup and platform facts.

> **Platform facts were checked on 2026-12-01** against the linked official pages. Models, plans, and settings change often. Confirm in your tool before relying on them.

## How it works

1. Every role and skill names a **model class** in its front matter: `light`, `standard`, or `deep`. `frontier` is never a default.
2. A **platform** maps each class to a real model ([`scripts/platforms.json`](../scripts/platforms.json)).
3. The **generator** writes your tool's own subagent files, so a delegated role runs on its class.
4. The **main conversation** keeps the model you chose at the start of the task.

| Class | Roles | Skills |
|---|---|---|
| `light` | scribe | codebase-reconnaissance, local-environment, progress-reporting |
| `standard` | orchestrator, product-analyst, implementer, ui-ux-reviewer, code-reviewer, qa-engineer, devops-release, tech-debt-reviewer, cicd-engineer | task-intake-and-planning, resume-and-handoff, implementation-loop, debugging-root-cause, verification-and-self-review, ui-design-system, git-workflow, supply-chain-security, code-hardening, safe-record-keeping, clean-code, tech-debt-review, cicd-pipeline, testing-strategy, performance, observability-operations, model-routing, production-readiness, impact-analysis, large-scale-change |
| `deep` | architect, security-reviewer, legacy-code-auditor | security-review, secrets-management, incident-response, legacy-code-audit, api-design, data-privacy |

Security floors (`model-floor: deep`): the `security-reviewer` role and the `security-review` and `incident-response` skills.

These assignments are reasoned defaults, not benchmark results. Change the front matter if your own work shows a better fit.

A skill's class says what the work needs. It doesn't switch anything by itself: the agent running the skill uses it to decide whether to delegate, escalate, or ask.

## Setup

From your project root, with the playbook in `.playbook/` (requires Node 18.3 or later):
```
node .playbook/scripts/sync-agents.mjs --platform claude-code --dry-run   # preview
node .playbook/scripts/sync-agents.mjs --platform claude-code             # write
```

| Option | Effect |
|---|---|
| `--platform` | `claude-code`, `codex`, `cursor`, or `copilot` |
| `--model deep=<id>` | Use another model for a class; repeatable; `inherit` means the session model |
| `--roles a,b` | Generate only these roles (`scout` is the search agent) |
| `--out <dir>` | Another project root, or your home directory for user-level agents (not for Copilot) |

By default it writes the roles marked `run-as: subagent` plus a read-only search agent. The rest depend on the conversation or act on your behalf, so they stay in the main session. Each extra agent also adds its description to the main context, so generate only what you use.

The generator never overwrites a file it didn't create. Run it again after updating the playbook, and delete files for roles you no longer want. It stops if a security floor would land on the light model.

## Claude Code

| Class | Alias | Anthropic API list price per million tokens, input / output |
|---|---|---|
| `light` | `haiku` | Haiku 5.5: $0.10 / $0.50 (prompts over 100K tokens: $0.50 / $2.50) |
| `standard` | `sonnet` | Sonnet 5.5: $2 / $10 |
| `deep` | `opus` | Opus 5.5: $4 / $20 |
| `frontier` | `fable` | Fable 5.2: $8 / $40 |

List prices show relative cost. Subscription plans use limits instead, and Anthropic's pages linked here don't give a per-token conversion, so check `/usage`. Aliases can resolve to older versions on [other providers](https://code.claude.com/docs/en/model-config) such as Amazon Bedrock.

### Plans
- **Default model:** Opus 5.5 on Pro, Max, Ultra, Team, Enterprise, and the Anthropic API. No plan defaults to Fable.
- **Pro:** five-hour and weekly limits, [shared with the Claude apps](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-or-max-plan).
- **Fable** ([by plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)): on Pro and on Team or Enterprise standard seats it runs on **paid usage credits**, not plan limits. Max, Ultra, and premium seats include it, for up to half of the weekly limit. `claude -p` and Agent SDK apps without a consent prompt [bill the credits without asking](https://code.claude.com/docs/en/model-config). This is why no generated agent uses `fable`.

### Choose the main model before you start
| Task | Start with |
|---|---|
| XS, S, most M | `/model sonnet`. Anthropic's [cost guide](https://code.claude.com/docs/en/costs) says Sonnet handles most coding tasks well and costs less than Opus. |
| Bug fix or work where edge cases matter | Same model, `/effort high` |
| L / Risky, architecture, bugs that resist Sonnet | `/model opus`, raising effort if needed |
| The hardest long-running work | `fable`, only after you accept how your plan bills it |

On Pro and Max this means changing the default, which is Opus. Treat the table as a starting point: Opus at its default effort may finish some of your work in fewer attempts. Compare real tasks with `/usage`.

### Why not switch models for each role
Each model has [its own prompt cache](https://code.claude.com/docs/en/prompt-caching). After `/model`, the next request reads the whole conversation again without it.

An illustration at API list prices, with 100K tokens of history: Opus 5.5 re-reads it from cache for about $0.02. Moving to Sonnet 5.5 means writing it to a new cache for about $0.25 (five-minute cache) or $0.40 (one-hour cache). Each later cached read is then only $0.01 cheaper, plus the savings on new input and output. A switch made to save money can take many requests to pay off, and switching back and forth may never.

### What actually changes the model
| Mechanism | Notes |
|---|---|
| Subagent `model` and `effort` (what the generator writes) | Routes each delegated role. The main conversation's cache is untouched; the subagent builds its own. |
| `model` passed on one Agent call | Takes precedence over the file. Use it to escalate a single delegation. |
| `/effort` | With a subscription or API key, keeps the cache on Fable 5.1 and later, Opus 5.5, Sonnet 5.5, and Haiku 5.5. On many other models and providers it doesn't. |
| `/model` | Reliable, but the next request is uncached. |
| `opusplan` | Opus in plan mode, Sonnet to execute. Each toggle is a model switch. |
| `/advisor` (experimental) | Claude consults a second model when it chooses to. Toggling it keeps the cache; it [uses more tokens](https://code.claude.com/docs/en/advisor) and isn't offered on every provider. |
| `model:` in `SKILL.md` | **Not used by this playbook.** It applies when you type `/name`, but [not when Claude loads the skill itself](https://code.claude.com/docs/en/skills), and when it applies it switches models for that turn. |

A subagent's model comes from, in order: the per-call parameter, its file, `CLAUDE_CODE_SUBAGENT_MODEL`, then the main conversation. `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` overrides all of them, security reviews included. `CLAUDE_CODE_EFFORT_LEVEL` overrides every file's `effort`. Organization allowlists can also replace a model. See [subagents](https://code.claude.com/docs/en/sub-agents).

### Code search
The built-in `Explore` agent [uses the main conversation's model](https://code.claude.com/docs/en/sub-agents) (with a subscription, a Fable session explores on Opus). The generator writes `.claude/agents/Explore.md`, which replaces it with a Haiku version. Like the built-in, it skips your `CLAUDE.md` files (`omitClaudeMd`, Claude Code 2.1.271 or later), so repeat any search rule it needs in the request. Unlike the built-in, it still receives a Git status snapshot. Delete the file to restore the built-in.

### Check it
While a subagent runs, `/tasks` shows its model.

**Smoke tests, 2026-12-01, Claude Code 2.1.333:** two runs in a throwaway project with a three-line fake file, the main session on Sonnet 5.5, and no per-call model. Both times the generated `Explore` ran on Haiku 5.5 and `security-reviewer` on Opus 5.5.

| Reported API-equivalent cost | Run 1 | Run 2 |
|---|---|---|
| Main conversation (Sonnet 5.5) | $0.045 | $0.045 |
| `Explore` (Haiku 5.5) | $0.001 | $0.001 |
| `security-reviewer` (Opus 5.5) | $0.085 | $0.041 |

On a tiny file, one `deep` agent cost about as much as the conversation that called it, or nearly twice as much. It wrote far less to cache in the cheaper run. These runs show that routing works. They don't measure savings, and they didn't verify the `effort` or `omitClaudeMd` settings.

## Codex

Sources: [subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), [models](https://learn.chatgpt.com/docs/models). Generator output follows the documented format and parses as TOML; it **has not been run in Codex**.

| Class | Model | Effort |
|---|---|---|
| `light` | `gpt-6-luna` | `high`, OpenAI's suggested starting point for this model |
| `standard` | `gpt-6.2-sol` | From the role |
| `deep` | `gpt-6.2-sol` | From the role (`high` for the `deep` roles) |
| `frontier` | `gpt-6.2-astra` | Ask first; it uses more credits per token than Sol at standard speed |

- Files are TOML in `.codex/agents/` or `~/.codex/agents/`. A model set in an agent file takes precedence.
- Availability depends on your plan; check the model picker. If your plan comfortably includes Astra, you can choose `--model deep=gpt-6.2-astra`.
- OpenAI notes that subagent workflows use more tokens than comparable single-agent runs.

## Cursor

Source: [subagents](https://docs.grok.com/build/agents-window/subagents) (`cursor.com/docs/subagents` redirected there when checked). **Not run in Cursor.**

- Files go in `.cursor/agents/`. `model` is `inherit` or a model ID, optionally with settings such as `[effort=high]`.
- Model IDs depend on your account, so every class starts as `inherit`. Pass names from your model picker, for example `--model light=<fast model> --model deep=<strong model>`.
- Cursor can substitute another model, for example when an admin blocks yours, your plan lacks it, or it needs Max Mode on a legacy request-based plan. Verify which model ran.
- Cursor also reads `.claude/agents/`. For the same name, `.cursor/agents/` wins.
- Each subagent has its own context and uses its own tokens.

## GitHub Copilot

Sources: [agent configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration), [creating agents](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/create-custom-agents). **Not run in Copilot.**

- Files are `.github/agents/*.agent.md`. `model` is optional and defaults to the inherited model.
- The reference lists no valid names, so every class starts as `inherit`. Pass names from your model picker with `--model`, then confirm on each surface you use (GitHub, IDE, CLI).
- The generator doesn't restrict tools here. Read-only roles rely on their instructions.

## Antigravity and Gemini CLI

Set these up by hand; the generator doesn't cover them.

- **Antigravity** ([subagents](https://antigravity.google/docs/subagents/)): files are `.agents/agents/<name>.md`, and `model` accepts `inherit`, `flash`, or `pro`. A reasonable mapping is `light` to `flash`, and `standard` and `deep` to `pro` or `inherit`. List `tools` explicitly using names from the docs and test each agent: the documented default is an empty list, and the docs warn that a wrong tool name can make a subagent hang.
- **Gemini CLI** ([subagents](https://geminicli.com/docs/core/subagents/)): Google says Antigravity CLI replaced it for unpaid and Google One users on June 18, 2026. Where you still use it, `.gemini/agents/*.md` accepts a model name or `inherit`.

## One model, chat apps, and unknown tools

Don't configure routing or guess model names. Keep the current model. Use an effort or thinking setting if there is one, start a fresh conversation for each unrelated task, and apply [rule 03](../rules/03-efficient-usage.md). If a `deep` floor can't be met, say so.

## Record your setup

To avoid repeating detection, put a short [`MODEL_PROFILE`](../skills/model-routing/SKILL.md#2-identify-the-available-models) in your user-level instructions. Leave out account details.

## Keeping this current

When models or plans change, check the official pages, update [`platforms.json`](../scripts/platforms.json) and its `checked` date, update this page, and run `node scripts/validate.mjs`. To find out whether routing helps your work, compare usage and pass rates on the same tasks with and without it ([evals](../evals/README.md)).
