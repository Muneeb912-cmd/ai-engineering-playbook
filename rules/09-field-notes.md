# 09 — Field Notes

Lessons from real multi-repo work (mobile app + API + web portal) that shaped this playbook, including production-readiness passes on several private products. They are examples, not laws — adapt them.

## Adoption
- **Installed is not loaded.** A submodule with no root instruction file pointing at it changes nothing, and nothing warns you. After setup, [check that it loads](../docs/INTEGRATIONS.md#check-that-it-loads).
- **Frameworks write agent files too.** Next.js and Expo add their own `AGENTS.md` / `CLAUDE.md`, sometimes only in a subfolder. Keep their version notes and add the playbook pointer to the root file, outside any generated block.
- **Context written before adoption goes stale.** An existing context document can describe a schema or a "latest commit" from months ago. On the first task, reconcile it with the repo and date what you checked.

## Environment
- **Run long-lived services as daemons.** On Windows especially, a database or dev server started inside a short-lived shell command may be killed when that command exits. Start Postgres, API servers, Vite, and Metro as background processes and health-check them (`/health`, port probe) before testing.
- **After a machine or agent restart, re-verify the stack** instead of assuming it's still up. Databases may run crash recovery before accepting connections — wait for "ready", don't hammer it.
- **Use the platform's shell correctly.** PowerShell quoting differs from bash; for multi-line scripts pipe a here-string into `node --input-type=module` rather than fighting nested quotes.

## Git
- **Line endings create fake diffs.** Generated files and cross-platform edits can show as modified with no real change. Compare `git diff --stat` with `git diff --ignore-cr-at-eol --stat`, keep no-op files out of commits (see [04](04-git-and-commits.md#before-every-commit)), and add a `.gitattributes` to normalize.
- **Split commits by concern** (layout fix / feature A / feature B) — it makes review and revert trivial.
- **Report exact ranges** (`845a1b2..4c3ac18`), not "pushed successfully".
- **Fetch before you build.** A test build made from the checked-out branch lacked fixes that sat on another remote branch. Before building anything someone will test, fetch, compare the branches that carry work, and say which branch and commit the build came from.
- **Base every PR on the integration branch.** Stacked PRs that are merged in quick succession land in their base branches, not the target, and need a cleanup PR. Stack only when you will merge them one at a time and check each result.
- **A blocked action is a decision, not an obstacle.** When a hook or permission rule stops a push, a PR, a merge, or a worktree removal, use the sanctioned flow or hand the user the exact command. Don't look for a way around it.

## Verification
- **End-to-end beats unit-only for integration features.** For an upload feature: authenticate → sign → upload bytes → fetch the asset (200) → create the record → read it back → clean up.
- **Clean up demo data.** Retire *and then delete* test records and uploaded files created during verification.
- **Run CI's steps locally, but count CI as passing only after it runs on the host.** Local passes missed image names that must be lowercase, a tag built from a pull-request ref (`3/merge`) that contains `/`, and a runner whose default toolchain was too old for a dependency. Pin the toolchain, then watch a real run.
- **A runner outage is not a code failure.** "Job was not acquired by Runner" means retry (`gh run rerun <id> --failed`), not edit. If you merge without CI because the platform is down, record that and re-check once it recovers.
- **Name what only a real device, account, or live service can prove.** An emulator without a Google account can't register for push; a simulator isn't a phone. Report three groups: observed locally, accepted by the provider (a validate-only or dry-run call checks credentials and message shape with no side effects), and not observed.
- **Verify UI on every platform you ship.** One platform can hide a defect on the other: a second modal that never appeared on iOS worked on Android.
- **Some defects only show on screen.** Keyboard and layout behavior passed every unit test; emulator screenshots caught the problems.
- **Record an unexplained failure with its frequency.** "Dropped a digit in 2 of 3 full runs, first entry after a fresh install" is useful. "Fixed" or "flaky" without evidence is not. Keep it open until it is explained.
- **When a verification tool is blocked** (e.g. browser automation can't attach), say so plainly, list what was verified another way (type-check, build, module served with HTTP 200), and name what still needs a human look.

## UI / UX
- **Preserve the design system.** Extend existing tokens, primitives, and spacing instead of introducing new visual language.
- **Design for scale up front.** A calendar that works for 4 courts can collapse at 40 — offer a scalable layout (timeline/rows), search, filters, and compact density, and pick sensible defaults based on data size.
- **Generalize domain models carefully.** "Courts" became typed bookable spaces (court, table, pitch, station, bay, room) with photos, capacity, slot rules, and buffers — added as backward-compatible columns with defaults.
- **Visually-hidden helpers can break layout.** A screen-reader-only element without proper clipping can create phantom scroll space; use `clip-path: inset(50%)` alongside the classic pattern.

## Hierarchy and access
- **Model the real hierarchy.** Platform admin at the top (creates workspaces, verifies venues, MFA-protected), then workspace owners, managers, and front-desk staff — each with server-enforced permissions and audit logs.

## Parallel agents and worktrees
- **One worktree and branch per agent; agents push branches only.** The orchestrator reviews the combined result and opens the PRs with the user's approval.
- **Worktrees can fill the disk.** A full install per worktree (about a gigabyte each) filled one machine. Share dependencies, but know what that shares: workspace packages resolve to the shared copy, and two running dev servers shouldn't share a cache directory.
- **Never commit a dependency symlink.** A `node_modules` symlink committed on an agent branch replaced the real directory when merged. Before merging an agent branch, `git ls-tree <branch> node_modules` should print nothing. Check every exit code.
- **A worktree lacks git-ignored inputs** (dependencies, generated files, native build outputs). Clone them from the main checkout; some bundlers fail on a symlink.
- **Give `git worktree add` an absolute path.** List leftover worktrees in the report: policy may stop you from removing them, and the user can.
- **Agents stop when the machine sleeps.** Keep it awake during long runs. Review partial work before resuming, and resume only a few agents at a time.

## Shared machines
- **Find who owns a port or database before using it.** Check what is listening, and start your own service elsewhere.
- **Scope database commands to databases you created.** On a shared cluster, use a disposable database for integration tests and never reset or migrate one that belongs to another project.
- **Stop only processes you started.** `pkill -f <pattern>` can match another project's server. Record the PID you started and stop that.
- **One public tunnel domain can serve several apps.** When the plan allows only one, put a small path-based router in front of the apps. Don't start a second tunnel over it, and re-run each app's own exposure checks (for example, that protected routes return 401) before routing traffic to it.

## Production readiness
- **Fail fast on bad configuration.** Production refused placeholders, wildcard CORS, a development cloud project, and a debug signing key. Each one was tested.
- **Keep a gap list in the repository,** not only in chat. It names what is missing, how bad it is, and what only the owner can unblock (accounts, signing keys, store registration, a legal entity).
- **Build what you can, switched off.** Payments were built, tested, and disabled until the owner's account and the store-policy question were settled. The policy risk went into the docs.
- **Some data can't be automated safely.** Official sources may block bots, render with scripts, or publish only inside documents. Where a wrong value is worse than a stale one, hold the first value for a person to approve, and tell the user what stays manual and why.
- **Sample data belongs in development builds.** Production shows honest empty states.

## Reporting
- **Reports are only "updated" after you re-read them.** Writing a file and assuming success has bitten before.
- **Keep the index in step with the context file.** After a multi-day task the project index still pointed at an older report and an older "last updated" date. Update both in the same step.
- **Installing the playbook is a manual step, and easy to skip.** In a review of several projects, the ones without the submodule and root instruction file had no task reports at all. Wire it in when the project is set up: [add it to a project](../docs/INTEGRATIONS.md#1-add-it-to-a-project).
