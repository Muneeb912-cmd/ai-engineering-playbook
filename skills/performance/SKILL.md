---
name: performance
description: Diagnose and improve latency, throughput, memory, load time, or cost using measurements. Use when something is slow or expensive, before optimizing, or when a change could affect performance at scale.
metadata:
  model-class: standard
---

# Performance

## Steps
1. **Set the target:** which user-visible metric, for which scenario, and how good is enough.
2. **Measure a baseline** with realistic data volume and a production-like build. Record the method.
3. **Profile** to find where time or memory goes before editing.
4. **Fix the largest cost.** Check the usual causes: repeated queries (N+1), missing or unused indexes (read the query plan), unbounded lists, serial calls that could run together, oversized payloads and bundles, unnecessary re-rendering, leaks.
5. **Change one thing, re-measure** the same way several times, and compare percentiles (e.g. p95), not only averages.
6. **Cache last,** with a defined key, lifetime, and invalidation. Keys must include tenant and permissions where results differ.
7. **Guard** the gain with a budget, benchmark, or alert.

## Checks
- Report before → after with the method and data size.
- Behavior and tests are unchanged.

## Pitfalls
- Optimizing from intuition.
- Measuring a debug build or an empty database.
- Load testing production or third-party services without approval.
- Trading correctness or security for speed.
