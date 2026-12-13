# 09 — Field Notes

Lessons from real multi-repo work (mobile app + API + web portal) that shaped this playbook. They are examples, not laws — adapt them.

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

## Verification
- **End-to-end beats unit-only for integration features.** For an upload feature: authenticate → sign → upload bytes → fetch the asset (200) → create the record → read it back → clean up.
- **Clean up demo data.** Retire *and then delete* test records and uploaded files created during verification.
- **When a verification tool is blocked** (e.g. browser automation can't attach), say so plainly, list what was verified another way (type-check, build, module served with HTTP 200), and name what still needs a human look.

## UI / UX
- **Preserve the design system.** Extend existing tokens, primitives, and spacing instead of introducing new visual language.
- **Design for scale up front.** A calendar that works for 4 courts can collapse at 40 — offer a scalable layout (timeline/rows), search, filters, and compact density, and pick sensible defaults based on data size.
- **Generalize domain models carefully.** "Courts" became typed bookable spaces (court, table, pitch, station, bay, room) with photos, capacity, slot rules, and buffers — added as backward-compatible columns with defaults.
- **Visually-hidden helpers can break layout.** A screen-reader-only element without proper clipping can create phantom scroll space; use `clip-path: inset(50%)` alongside the classic pattern.

## Hierarchy and access
- **Model the real hierarchy.** Platform admin at the top (creates workspaces, verifies venues, MFA-protected), then workspace owners, managers, and front-desk staff — each with server-enforced permissions and audit logs.

## Reporting
- **Reports are only "updated" after you re-read them.** Writing a file and assuming success has bitten before.
