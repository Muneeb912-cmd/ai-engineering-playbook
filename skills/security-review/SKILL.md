---
name: security-review
description: Threat-model and review changes touching authentication, authorization, tenant data, uploads, secrets, or public exposure. Use for any change in those areas and before creating public resources.
metadata:
  model-class: deep
  model-floor: deep
---

# Security Review

## Steps
1. **Draw the data flow** in one line: actor → entry point → validation → authorization → storage → response.
2. **Identify assets and actors:** whose data, which roles (admin → owner → manager → staff → user → anonymous).
3. **Walk the checklist** in `agents/security-reviewer.md`.
4. **Test denial paths:** wrong role, other tenant's ID, missing auth, oversized/invalid payload, wrong MIME with spoofed extension.
5. **Scan the diff for secrets:** keys, tokens, connection strings, `.env` values, personal emails/phones in fixtures.
6. **Public exposure gate:** new public repo/endpoint/bucket/link → confirm owner and visibility with the user; check nothing private is included.
7. **Record** findings with severity and a one-line exploit scenario.

## Secret scan
Never print matched values: terminal output ends up in transcripts, logs, and reports.

Prefer a dedicated scanner with redaction, e.g. `gitleaks git --pre-commit --staged --redact`. Without one, list only the staged files whose changes match, then inspect them privately:
```
git diff --cached --name-only -i -G"(api[_-]?key|secret|token|password|private[_-]?key|BEGIN [A-Z ]*PRIVATE KEY)"
```
The fallback also flags removed lines and misses secrets without these words. A clean result is not proof.

## Related
[secrets-management](../secrets-management/SKILL.md) · [supply-chain-security](../supply-chain-security/SKILL.md) · [code-hardening](../code-hardening/SKILL.md) · [incident-response](../incident-response/SKILL.md) · [rule 12](../../rules/12-secrets-supply-chain-and-hardening.md)

## Pitfalls
- Trusting client-side role checks.
- Validating only on the client.
- Removing a leaked secret in a new commit without rotating it.
