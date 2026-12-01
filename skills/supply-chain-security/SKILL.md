---
name: supply-chain-security
description: Vet and maintain dependencies, build tools, CI actions, and release artifacts. Use when adding or upgrading a package, responding to a vulnerability advisory, or running a periodic dependency and security-posture review.
metadata:
  model-class: standard
---

# Supply Chain Security

## Adding a dependency
1. **Need:** can the platform or an existing package do it?
2. **Identity:** exact name in the official registry, linked source repo, publisher. Watch for look-alike or invented names.
3. **Health:** maintenance, open advisories, license, transitive dependency count, install scripts.
4. **Pin** through the lockfile and review its diff.

## Handling an advisory
1. Confirm the affected version is actually installed (lockfile, not manifest).
2. Assess reachability and exposure; actively exploited and exposed means now.
3. Apply the smallest fixed upgrade and run tests. Read changelogs for major upgrades; review forced auto-fixes before accepting them.
4. If no fix exists: mitigate, record the accepted risk with owner and review date.

## Periodic review
1. Run the ecosystem's audit and outdated commands (e.g. `npm audit`, `npm outdated`).
2. Turn on automated alerts and update PRs where the host offers them.
3. Check support end dates for runtimes, frameworks, and base images.
4. Review who and what has access: collaborators, tokens, deploy keys, third-party apps.
5. Add unresolved items to the [debt register](../../templates/TECH_DEBT_REGISTER.md) or, if they are live vulnerabilities, escalate.

## Release integrity
Build in CI from a known commit. Where the platform supports it, produce a software bill of materials and signed provenance, and verify them at deploy.

## Pitfalls
- A clean audit read as "secure"; audits only know published advisories.
- Deleting the lockfile to fix an install.
- Running an unfamiliar package or script with production credentials in the environment.
