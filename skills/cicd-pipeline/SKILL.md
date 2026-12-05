---
name: cicd-pipeline
description: Create, secure, debug, and speed up CI/CD pipelines using measured results. Use when adding automation, changing workflow files, fixing failing or flaky builds, or reducing pipeline time and cost.
metadata:
  model-class: standard
---

# CI/CD Pipeline

Standard: [rules/11](../../rules/11-ci-cd.md). Examples use GitHub Actions terms; apply the same ideas elsewhere.

## Build or change
1. **Read** the existing pipeline, scripts, and branch protection.
2. **Reuse local commands** (`lint`, `typecheck`, `test`, `build`) so CI and laptops agree.
3. **Order to fail fast;** run independent jobs in parallel.
4. **Harden:**
   - Declare minimal token `permissions`; widen per job only.
   - Pin third-party actions to a full commit SHA; update them deliberately (e.g. an update bot).
   - Prefer OIDC or other short-lived credentials over stored cloud keys.
   - Never check out or run fork code in a privileged trigger (e.g. `pull_request_target`).
   - Pass event text (titles, branch names) through `env:`, never straight into a `run:` script.
   - Protect deploy environments with required reviewers.
5. **Bound it:** job timeouts; cancel superseded PR runs, but never cancel a deploy midway.
6. **Validate** the config with a linter if available, then observe a real run. Pushing or triggering it needs authorization.

## Optimize
1. **Measure** several recent runs: total time, queue time, slowest jobs and steps.
2. **Fix the biggest cost first:** dependency cache keyed on the lockfile · build cache · test sharding · affected-only runs · smaller images and layer order · fewer matrix entries.
3. **Re-measure** and report before → after. Keep full runs on the main branch or a schedule if PRs run a subset.

## Fix a failing or flaky pipeline
Read the first real error → reproduce locally → compare runner and local versions → fix the cause. Failures that only show on the host: image names that must be lowercase, tags built from a pull-request ref (`3/merge` contains `/`), and a runner whose default toolchain is older than the project needs (pin it). "Job was not acquired by Runner" is a capacity problem: re-run the failed jobs, don't edit code. Quarantine a flaky test only with an owner and a tracked item; retries hide, they don't fix.

## Checks
- A broken change actually fails the pipeline.
- Required checks still report when jobs are filtered out (in GitHub Actions, a required workflow skipped by path filters can leave a PR pending).
- Logs and artifacts contain no secrets.

## Pitfalls
- `continue-on-error` or `|| true` to force green.
- Caching build outputs under a key that ignores their inputs.
- Rebuilding separately for each environment.
- Claiming a speed-up from one run.
- Printing environment variables while debugging.
