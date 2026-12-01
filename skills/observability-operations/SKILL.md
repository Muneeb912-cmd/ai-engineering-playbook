---
name: observability-operations
description: Add logging, metrics, tracing, alerts, health checks, and recovery readiness so production problems are detected and diagnosed. Use when shipping a service or critical flow, or when failures are hard to see or debug.
metadata:
  model-class: standard
---

# Observability and Operations

## Steps
1. **Name the critical user journeys** and what "healthy" means for each (success rate, latency).
2. **Log structured events** with severity and a correlation ID. Never log secrets or personal data.
3. **Measure** traffic, errors, latency, and saturation, plus the business outcome of each critical journey.
4. **Trace** calls across services where diagnosis needs it.
5. **Check health:** liveness (process is up) separate from readiness (can serve).
6. **Alert** on user impact, with an owner and a first action. Delete alerts nobody acts on.
7. **Write a short runbook:** symptoms, checks, mitigation, rollback, who to contact.
8. **Prove recovery:** backups are automated and a restore has been tested; state acceptable data loss and downtime.
9. **After deploy,** compare signals with the pre-deploy baseline.

## Checks
- A deliberately triggered failure in a non-production environment shows up and alerts.

## Pitfalls
- User IDs or other unbounded values as metric labels.
- Health checks that always return OK.
- Backups that have never been restored.
- Changing production settings or alerts without approval.

Active incident: [incident-response](../incident-response/SKILL.md).
