---
name: incident-response
description: Contain, investigate, recover from, and learn from a security incident or serious production failure. Use when there is a suspected breach, leaked credential being misused, data exposure, malicious dependency, or damaging release.
metadata:
  model-class: deep
  model-floor: deep
---

# Incident Response

The agent assists; people decide. Follow the organization's incident plan if one exists.

## Steps
1. **Alert** the user or incident owner at once with observed facts.
2. **Preserve evidence:** note times, keep relevant logs. Don't delete, reboot, or "clean up" before the owner decides.
3. **Contain** with approval: revoke credentials, disable the affected path, roll back, isolate. For active harm, give the owner the exact action immediately.
4. **Scope:** what was reachable, what was accessed, since when. Separate confirmed from possible.
5. **Eradicate and recover:** fix the cause, rotate affected secrets, rebuild from trusted sources, restore from verified backups, monitor.
6. **Notify:** the owner decides on user, customer, and legal notifications. Flag that deadlines may apply.
7. **Review without blame:** timeline, cause, what detection missed, actions with owners.

## Records
Keep the timeline in a restricted location ([safe-record-keeping](../safe-record-keeping/SKILL.md)). Don't discuss unfixed vulnerabilities in public issues, commits, or PRs.

## Pitfalls
- Fixing the symptom while the attacker keeps access.
- Rotating one key when its neighbors were also exposed.
- Stating "no data was accessed" because no evidence was looked for.
