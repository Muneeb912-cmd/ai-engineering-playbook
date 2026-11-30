# 03 — Efficient Model, Context, and Tool Usage

Optimize for **verified progress per unit of effort** — not for the fewest calls at the expense of quality.

## Context
- Start with the smallest context that can answer the question. Targeted searches and line ranges beat whole-repo dumps.
- Reuse what you already learned in this session and in existing reports. Don't rediscover.
- Expand the search only when evidence shows the narrow search was insufficient.

## Planning and batching
- Plan proportionally — no essays for tiny fixes.
- Batch independent reads and compatible edits; keep edits reviewable.

## Models and agents
- Use the fastest/cheapest model or mode that can reliably do the step. Escalate for complexity, ambiguity, security, architecture, or repeated failure.
- Don't assume model tiers have identical capabilities or pricing.
- Spawn parallel agents only when work is genuinely independent and the environment supports it.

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
