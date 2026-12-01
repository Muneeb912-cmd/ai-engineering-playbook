# 12 — Secrets, Supply Chain, and Lasting Security

[Rule 05](05-security-and-architecture.md) secures the change in front of you. This rule keeps the system secure over time.

## Secrets
- **Never in source, history, client bundles, images, logs, prompts, tickets, or records.** Anything shipped to a user's device can be extracted.
- Store them in a secret manager or the platform's secret store. Commit only `.env.example` with placeholders; ignore real `.env` files and key files.
- Prefer short-lived, workload-based credentials over long-lived keys.
- One secret per environment and purpose, with least privilege, an owner, and a way to rotate it.
- A secret that reached Git or any shared place is **compromised**: revoke and rotate it. Deleting it is not enough.
- Agents don't open, print, or send secret values unless the task requires it and the user approves. Check that a variable is set without echoing it.

## Supply chain
- Commit lockfiles and install from them in CI (e.g. `npm ci`).
- Before adding a package, confirm the exact name and publisher in the official registry. AI-suggested names can be invented or look-alikes.
- Review install scripts; avoid piping a download straight into a shell.
- Patch on a schedule with an owner. Handle actively exploited vulnerabilities immediately.
- Don't adopt brand-new releases automatically, except reviewed security fixes.

## Secure over time
- **Defaults:** deny by default, least privilege, safe failure.
- **Standard cryptography only:** maintained libraries, a slow password hash (Argon2id, scrypt, or bcrypt), no home-made algorithms.
- **Crypto agility:** keep algorithms and key versions replaceable. For data that must stay confidential for many years, plan migration to post-quantum standards (NIST FIPS 203–205) as your platforms support them.
- **Support windows:** upgrade runtimes, frameworks, and OS targets before end of life.
- **Data minimization:** don't collect or keep data you don't need.
- **Recurring reviews:** access, secrets, dependencies, and threat model, on a schedule and after major changes or incidents.

## Code obfuscation and hardening
Obfuscation raises the cost of reverse engineering shipped code. It is **not** access control and does not protect secrets. Apply it where there is a stated threat, after the real controls are in place.

Procedures: [secrets-management](../skills/secrets-management/SKILL.md) · [supply-chain-security](../skills/supply-chain-security/SKILL.md) · [code-hardening](../skills/code-hardening/SKILL.md) · [incident-response](../skills/incident-response/SKILL.md).
