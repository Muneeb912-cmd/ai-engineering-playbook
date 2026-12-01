---
name: secrets-management
description: Set up, scan for, rotate, and clean up secrets such as API keys, tokens, passwords, and certificates. Use when adding configuration or credentials, preparing a repo to be shared or made public, or when a secret may have leaked.
metadata:
  model-class: deep
---

# Secrets Management

Standard: [rules/12](../../rules/12-secrets-supply-chain-and-hardening.md). Never print secret values at any step.

## Set up
1. **Inventory** by name: what it is, where it lives, who owns it, what it can access, how to rotate it. Store no values.
2. **Store** in a secret manager or platform secret store, separated by environment.
3. **Keep out of Git:** ignore `.env*` (keep `!.env.example`), key stores, certificates, and service-account files. Ignoring does not untrack committed files; check `git ls-files`.
4. **Fail fast:** the app refuses to start when a required secret is missing, naming the variable only.
5. **Layer detection:** pre-commit scan, CI scan, and the host's secret scanning with push protection.

## Scan
```
gitleaks git --pre-commit --staged --redact   # staged changes
gitleaks git --redact                         # commit history
gitleaks dir <path> --redact                  # files, including untracked
```
Before making a repo public, scan the full history of every branch and tag, and review issues, CI logs, and artifacts.

## Rotate (planned)
Create the new secret → deploy it alongside the old → verify use of the new one → revoke the old → record date and owner, not values.

## Leaked secret
1. **Tell the user immediately:** type, location, exposure window. No value.
2. **Revoke or rotate first.** The owner approves and performs it, unless they delegate.
3. **Check provider audit logs** for misuse; escalate to [incident-response](../incident-response/SKILL.md) if found or unknown.
4. **Remove** from current code. Rewrite history only with explicit approval; clones, forks, and caches may keep copies.
5. **Prevent** recurrence with the missing guard.

## Pitfalls
- Treating base64, encryption with a bundled key, or obfuscation as protection.
- Putting private keys in mobile or web builds. Call the third party from your server instead.
- Passing secrets on command lines, where history and process lists record them.
- Publishable client identifiers still need provider-side restrictions and server-side rules.
