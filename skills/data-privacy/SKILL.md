---
name: data-privacy
description: Handle personal and sensitive data responsibly through its whole lifecycle. Use when a change collects, stores, displays, shares, exports, logs, or deletes personal data, or sends data to a third party or AI service.
metadata:
  model-class: deep
---

# Data Privacy

This is engineering practice, not legal advice. Which laws apply is for the user or their advisors to decide.

## Steps
1. **Inventory** the personal data involved: what, why, where stored, who can read it, where it flows.
2. **Minimize:** drop fields with no stated purpose.
3. **Classify** sensitive categories (health, financial, biometric, precise location, children's data, government IDs) and flag them for review.
4. **Protect:** encrypt in transit and at rest, restrict access, audit sensitive reads.
5. **Set retention** and automate deletion. Cover backups, caches, logs, exports, and vendors.
6. **Support the person's requests** the product must honor, such as access, correction, export, and deletion.
7. **Check sharing:** new third parties, analytics, regions, or AI services need user approval.
8. **Use synthetic data** in development and tests.

## Checks
- You can say where each field goes and when it is deleted.
- Deletion is verified across every store in the inventory, or exceptions are documented.

## Pitfalls
- Copying production data to a laptop, test environment, or prompt.
- Personal data in URLs, logs, analytics events, or error reports.
- Treating hashed or pseudonymized data as anonymous.
