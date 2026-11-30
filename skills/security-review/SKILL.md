---
name: security-review
description: Threat-model and review changes touching authentication, authorization, tenant data, uploads, secrets, or public exposure. Use for any change in those areas and before creating public resources.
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

## Quick secret scan (adapt to your shell)
```
git diff --cached | grep -nEi "(api[_-]?key|secret|token|password|private[_-]?key|BEGIN [A-Z ]*PRIVATE KEY)"
```

## Pitfalls
- Trusting client-side role checks.
- Validating only on the client.
- Removing a leaked secret in a new commit without rotating it.
