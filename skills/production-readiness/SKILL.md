---
name: production-readiness
description: Take an app, API, or portal from working to safe to release, and keep an honest list of what is still missing. Use for a production-readiness pass, a first release, or setting up dev, staging, and production environments.
metadata:
  model-class: standard
---

# Production Readiness

An L-tier task: it touches auth, secrets, release, and sometimes money. Integrate only with approval. This skill sets the order and hands each step to the skill that holds the detail.

## Steps
1. **Define "ready".** List the surfaces (API, web, mobile), the environments, and who signs off. Start a gap list (step 9) now, not at the end.
2. **Environments** ([local-environment](../local-environment/SKILL.md), [cicd-pipeline](../cicd-pipeline/SKILL.md))
   - Commit templates per environment; real values live in the platform's secret store or a private directory outside the repository.
   - Fail fast at startup: refuse placeholders, wildcard CORS, and credentials from the wrong environment (such as a development cloud project in production).
   - Give each environment its own app or bundle id so builds install side by side. A production release build refuses a debug signing key.
3. **Auth and data** ([security-review](../security-review/SKILL.md), [data-privacy](../data-privacy/SKILL.md))
   - Every route authenticates server-side, with a test for the denied path.
   - Migrations are additive and still work for the previous app version.
4. **Secrets and keys** ([secrets-management](../secrets-management/SKILL.md))
   - Keys sit outside the repository with owner-only permissions. Check them against the provider without printing them.
   - Identifiers meant to be public (client config) may be committed; keys never.
   - The owner sets secret values. Give them the variable names and never ask for values in chat.
5. **Honest first run.** Sample data appears in development builds only. Production starts with real defaults and clear empty states. A feature that can't ship yet (waiting on an account, a key, or a legal entity) is built behind a switch that is off, with tests, and listed as a gap.
6. **Values that change in the real world** (rates, prices, rules). Store them as dated, validated data with a fallback and a visible "last updated". Auto-publish only when a wrong value is no worse than a stale one; otherwise hold the first value for a person to approve.
7. **Visibility** ([observability-operations](../observability-operations/SKILL.md))
   - Crash and analytics reporting follow user consent. Confirm events actually arrive, not just that the SDK is installed.
   - Health and readiness endpoints, plus a runbook another person could follow.
8. **Platform and legal gates.** App stores restrict payments for digital goods, require an account-deletion path, and need signing keys and registered app ids. Find these early: they depend on owners, not code.
9. **Gap list.** Keep it in the repository (for example `docs/PRODUCTION_READINESS.md`): what is missing, severity, who can unblock it. Do not work around owner-only items. Name them.
10. **Report.** Split the evidence by what can prove it:
    - Observed in an emulator or simulator.
    - Accepted by the provider through a validate-only or dry-run call.
    - Needs a real device, account, or live service. State "not observed".

## Checks
- A fresh clone installs, passes tests, and builds with the committed templates only.
- Production refuses a bad configuration at startup (test it).
- The pipeline ran on the real host, not just locally ([rule 11](../../rules/11-ci-cd.md)).
- The gap list matches what you actually saw, including what you did not test.

## Pitfalls
- Declaring readiness from emulator results alone.
- Silent fallbacks to development credentials or sample data in production.
- Building a test or release artifact from a stale branch: fetch first and name the branch and commit.
- Leaving gaps in chat only. Put them where the next session will read them.
