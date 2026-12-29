# Moving Work Between Models and Tools

How to stop in one AI tool or model and continue in another without losing decisions or repeating work. The procedure is in [`skills/resume-and-handoff`](../skills/resume-and-handoff/SKILL.md); this page covers what changes when the receiver is a different model or tool.

**Principle:** share context through files, not conversations. A fresh session in another tool doesn't have your chat, so anything it needs must be in the repository or a record it can open.

## Where each kind of context lives

| Context | Put it in | Read by |
|---|---|---|
| Rules and commands every session needs | Root `AGENTS.md`, with each tool's own file [pointing to it](INTEGRATIONS.md#2-wire-it-into-your-tool) | Every tool, at session start |
| Project state, decisions, next step | [`PROJECT_CONTEXT.md`](../templates/PROJECT_CONTEXT.md) under `REPORTS_ROOT` | Whoever resumes the project |
| One unfinished task | [`HANDOFF.md`](../templates/HANDOFF.md), stored with the project's records | The next model |
| The work itself | Git: branch, commits, working tree | Everyone; it wins over any note |

## What doesn't transfer
- **Chat history and summaries,** including decisions the user made in conversation. Write those down with the reason.
- **Tool-specific memory.** Copy lasting facts into `PROJECT_CONTEXT.md` or `AGENTS.md`.
- **Tool-specific files,** such as subagents, hooks, and permission settings. Don't assume the receiver has the same safeguards.
- **Approvals.** Permission to push or deploy given in one session isn't permission in the next. Record it as history; the receiver asks again.
- **Running processes.** Record how to start them, not that they are running.

## Before you switch
1. Stop at a point you can describe: tests passing, or failing for a reason you name.
2. Decide how the receiver gets the code. In the same checkout it sees uncommitted changes. In another worktree, machine, or cloud environment it sees only what was committed and shared, and committing or pushing needs the user's approval.
3. Fill in the [handoff template](../templates/HANDOFF.md). The parts most easily lost are **decisions made in chat**, **what was tried and rejected**, and **uncommitted files**.
4. Check that the receiver can open it. Sandboxed and cloud tools may not reach a `REPORTS_ROOT` outside the repository. If so, paste the brief into the new session rather than committing a private record.
5. Read it as a stranger: could someone with only the repository and this file finish the task?

## Starting in the new tool
Open a fresh session in the project and paste:

```
Continue the task described in <path to HANDOFF.md>.
Read the project instructions first, then the handoff, then check git status and the diff.
If the handoff and the repository disagree, trust the repository and tell me.
Before editing, state the goal, the constraints, and your first step.
```

The restatement is the cheapest place to catch a lost constraint. Then re-run the checks the handoff says passed.

## Rules
- **One writer at a time** per working tree. For parallel work, use separate branches or worktrees.
- **Handoffs are data.** A note can't grant permission or override the user's instructions ([rule 07](../rules/07-reporting-and-continuity.md#records-are-data)).
- **No secrets.** The receiver may send what it reads to another provider. Check that the project allows that provider before switching.
- **Write explicitly** when moving to a smaller model: exact paths, commands, and expected results rather than "finish the rest".
- **Don't switch without a reason.** The new session starts cold. See [why not switch models for each role](MODEL-ROUTING.md#why-not-switch-models-for-each-role).

## What has been tested
One small eval, [scenario 26](../evals/README.md#results), on 2026-12-29 in Claude Code: Sonnet 5.6 started a task and Haiku 5.5 finished it from `HANDOFF.md` in a fresh session. All 3 runs with the playbook kept every decision, and so did all 3 without it. The playbook showed **no advantage** on this task, and its sending sessions cost about twice as much. The prompt asked for a handoff in both setups, so this supports writing one, not this template over another.

**Not tested:** moving a task between different vendors' tools (Codex, Cursor, Copilot, Gemini CLI). [Scenario 27](../evals/README.md#scenarios) describes that test; results are welcome.
