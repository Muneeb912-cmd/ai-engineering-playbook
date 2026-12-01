---
name: model-routing
description: Identify the AI coding platform and the models it offers, then match model and effort to each role and step for a verified result with the least usage. Use at the start of a session or large task, before delegating to a subagent, when a step keeps failing, or when setting up per-role models.
metadata:
  model-class: standard
---

# Model Routing

Standard: [rule 03](../../rules/03-efficient-usage.md#models-effort-and-agents). Platform facts and setup: [docs/MODEL-ROUTING.md](../../docs/MODEL-ROUTING.md). Open only the section for your platform.

## 1. Identify the platform (once per session)
1. **Use a recorded `MODEL_PROFILE`** if the user's instructions have one and it still matches the tool you are running in.
2. **Otherwise trust what the tool tells you:** the system prompt or session details usually name the product and current model.
3. **Treat files as hints only.** `.claude/`, `.codex/`, or `.cursor/` show what a project was set up for, not what is running now.
4. **Unknown?** Use single-model mode: keep the current model and apply the context rules.

## 2. Identify the available models
- Availability depends on plan, provider, and organization policy. Count a model only if the tool shows it or the user confirms it.
- If you can't see the list and it changes what you would do, ask once: which models the model picker shows, and which cost extra.
- Never invent a model name or ID. When unsure, inherit the session model.
- Offer to record the result in the user's own instructions. No account details.

```
MODEL_PROFILE
  platform: <tool>            plan: <plan>
  light: <model>   standard: <model>   deep: <model>
  ask first (extra cost): <models>
  checked: YYYY-MM-DD
```

## 3. Choose the main model at the start
| Task tier | Main conversation | Delegate |
|---|---|---|
| XS | Keep the current model | Nothing |
| S | Standard is usually enough | Only noisy searches or long logs |
| M | Standard; deep if the design is the hard part | Search, plus an independent review |
| L / Risky | Deep | Search to light; every review at deep |

You usually can't change your own model. If the session doesn't fit, say so once, name the switch, and let the user decide, preferably before work starts.

## 4. For each step: stay or delegate
Delegate only when **all** of these hold:
- **Short brief:** the [handoff format](../../agents/README.md#handoff-message-format) is enough, without the conversation history.
- **Checkable result:** you can confirm it cheaply.
- **Worth a cold start:** bulk reading or noisy output, independent parallel pieces, or a need for fresh eyes.

If you delegate, use the `model-class` in the role or skill file. If you don't, stay on the current model. Treat a light model's findings as leads: verify any that a decision depends on, especially "nothing else uses this".

## 5. Escalate on evidence
Trigger: the same check fails twice after you changed the approach, review keeps finding Blockers or Majors, or a design choice stays ambiguous.
1. **Rule out cheaper causes:** missing context, wrong environment or branch, vague acceptance criteria. A stronger model fixes none of these.
2. **Raise effort** one level, if the tool offers it.
3. **Go up one class,** as a subagent or second-opinion tool, or by switching at a natural break. Pass what was tried and the exact errors.
4. **Frontier or extra-cost model:** ask first and say it may be billed separately.

After the hard part, return to the usual class at the next task boundary.

## 6. Respect floors
`model-floor` marks security work. Never lower it to save usage. If the main model is below the floor, delegate at the floor or ask the user to switch. If neither is possible, continue only with their agreement and record that the review ran below its floor.

## Setting up per-role models
Prose can't switch models; native agent files can. From the project root:
```
node .playbook/scripts/sync-agents.mjs --platform <name> --dry-run
```
Review the table, then run it without `--dry-run`. It keeps files you wrote yourself. Check in the tool which model a subagent actually used.

## Checks
- You can name the platform and which models are confirmed, or you are in single-model mode.
- No floor was lowered, and no extra-cost model ran without approval.
- Savings are claimed only from the tool's usage data.

## Pitfalls
- Starting an agent only because a role lists a different class.
- Switching the main model back and forth between stages, which can discard the prompt cache each time.
- Choosing by price per token and ignoring retries and rework.
- Trusting the config without checking: settings, allowlists, or plan limits can replace the model.
