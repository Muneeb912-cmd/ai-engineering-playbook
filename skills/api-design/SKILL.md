---
name: api-design
description: Design or change HTTP APIs, events, and other contracts so they are consistent, safe to retry, and backward compatible. Use before adding or altering an endpoint, payload, event, or public interface.
metadata:
  model-class: deep
---

# API and Contract Design

## Steps
1. **Find the consumers,** including older app versions still installed.
2. **Follow existing conventions:** naming, errors, pagination, versioning, auth.
3. **Define the contract** before code: inputs, outputs, types, limits, error cases, and who is authorized.
4. **Return consistent errors:** correct status, stable machine-readable code, safe message, no internals.
5. **Bound everything:** paginate lists, cap sizes and page limits, set timeouts, rate-limit abusable operations.
6. **Make writes safe to retry** with idempotency keys or natural uniqueness; handle concurrent updates.
7. **Evolve additively:** new optional fields and defaults. A removal, rename, type change, or tighter validation is breaking.
8. **For breaking changes:** version or expand → migrate consumers → confirm no use → contract. Get approval.
9. **Update** the schema or docs in the same change.

## Checks
- Tests cover success, invalid input, unauthenticated, forbidden, and another tenant's resource.
- Old clients still work, or the break is approved and documented.

## Pitfalls
- Exposing database rows directly as the contract.
- Assuming clients ignore unknown enum values.
- Assuming a message or webhook arrives once and in order.
- Accepting a webhook without verifying its signature.
