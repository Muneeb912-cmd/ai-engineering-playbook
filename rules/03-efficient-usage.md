# 03 — Efficient Model, Context, and Tool Usage

Optimize for **verified progress per unit of effort** — not for the fewest calls at the expense of quality.

## Context
- Start with the smallest context that can answer the question. Targeted searches and line ranges beat whole-repo dumps.
- Reuse what you already learned in this session and in existing reports. Don't rediscover.
- Expand the search only when evidence shows the narrow search was insufficient.
- In a large repository, go top-down: area map → target area → target files. Save what you verify in the codebase map rather than rediscovering it next session ([large-repo recon](../skills/codebase-reconnaissance/SKILL.md#in-a-large-repository)).

## Planning and batching
- Plan proportionally — no essays for tiny fixes.
- Batch independent reads and compatible edits; keep edits reviewable.

## Models, effort, and agents
Aim for the least **usage per verified result**. Retries, rework, handoffs, and lost cache count, not only price per token. Procedure: [`skills/model-routing`](../skills/model-routing/SKILL.md).

Roles and skills name a **model class** in their `metadata`. Classes are about models; [task-size tiers](../AGENTS.md#task-size-tiers) (XS–L) are about work.

| Class | Use for |
|---|---|
| `light` | Fast, low-cost: search, logs, summaries, and other work that is cheap to check |
| `standard` | The everyday workhorse: implementation, tests, most reviews |
| `deep` | The strongest reasoning model included in the plan: architecture, security, hard problems |
| `frontier` | The most capable model available, often billed extra. Nothing defaults to it; ask first |

- **A class is not a reason to spawn.** It applies when a step runs as its own agent. Work that stays in the main conversation stays on its model.
- **Delegate only when it pays:** a short brief, a result that is cheap to check, and bulk or noisy output, independent pieces, or a need for fresh eyes. Every new agent rebuilds its context. Run agents in parallel only when their work is independent.
- **Choose the main model when the task starts.** Switching mid-task can discard the prompt cache. Get a different class through a subagent, or switch at a natural break.
- **Tune effort before changing model** where the tool allows it, and check whether the change keeps the cache.
- **Escalate on evidence:** after repeated failure, and after ruling out missing context or a broken environment. Hand over what was tried.
- **L / Risky tasks:** plan and review at `deep`.
- **Floors hold.** Work marked `model-floor` (security) is never lowered to save usage. If the platform can't meet a floor, say so.
- **Spending needs consent.** Don't select a model or mode that bills extra without approval.
- Don't assume models in a class are equal across tools. Names and plans change: confirm what is available and never invent a model ID.

## Failures
- No retry loops. After a failure: read the error, change the approach, retry only with a reason.
- Long-running processes (databases, dev servers, bundlers) belong in background/daemon mode, not in short-lived commands that kill them on exit.

## Checks
- Run targeted tests first; full suites/builds when risk or policy warrants.
- Don't re-run expensive checks when no relevant code changed. Do re-run when changes invalidate earlier results.

## Output
- No long reports, duplicate docs, or large code dumps when a concise durable record suffices.
- Handoffs contain: goal, constraints, relevant paths, findings, exact requested action, acceptance criteria. No unrelated history.

## Limits
- Never skip essential investigation, tests, security review, or required reports to save effort.
- If scope grows materially, summarize the added scope and ask before proceeding.
- Never claim effort/quota was saved unless the environment exposes reliable usage data.
