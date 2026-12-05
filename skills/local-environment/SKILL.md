---
name: local-environment
description: Start, health-check, and recover local development stacks (databases, API servers, web dev servers, mobile bundlers) reliably across restarts. Use when a task needs running services or after a machine/agent restart.
metadata:
  model-class: light
---

# Local Environment

## Steps
1. **Inventory** the services the task needs and their ports (e.g. DB 5432, API 5000, web 5173, bundler 8081).
2. **Start long-lived services as background/daemon processes.** A service started inside a short-lived command may die when that command exits.
3. **Order matters:** database → backend → frontend/bundler.
4. **Wait for readiness**, don't assume it: DB logs "ready to accept connections"; API `/health` returns 200; dev server prints its URL.
5. **After a restart**, databases may run crash recovery — wait for it to finish; don't treat startup errors as fatal immediately.
6. **Migrations:** apply pending migrations before testing new schema-dependent code.
7. **Check ownership before you bind.** On a machine that hosts other projects, find out what is listening on a port and which databases belong to whom before using either. Test against a disposable database you create, and never reset or migrate one you didn't.
8. **Record** which services are running (and how to restart them) in the task report, including the PID of each process you started.

## Health-check snippet (Node 18+)
```js
const res = await fetch('http://localhost:5000/health');
console.log(res.status, await res.text());
```

## Pitfalls
- Debugging application code when the real problem is a stopped service.
- Leaving duplicate servers fighting over the same port.
- Stopping a server with `pkill -f <pattern>`, which can match another project's process. Stop the PID you started.
- Giving each git worktree its own full install: it fills the disk. Share dependencies on purpose and never commit the symlink ([field notes](../../rules/09-field-notes.md#parallel-agents-and-worktrees)).
- Running demo credentials or seed data against non-local environments.
