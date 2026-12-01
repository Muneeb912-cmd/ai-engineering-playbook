---
name: ui-design-system
description: Build or modernize UI that stays faithful to an existing design system and scales to real data, across devices, themes, and accessibility needs. Use when creating or changing screens, components, or layouts.
metadata:
  model-class: standard
---

# UI Within a Design System

## Steps
1. **Inventory the system:** tokens (color, type, spacing, radius, elevation, motion), primitives (Button, Card, Input, Badge, Modal, Drawer), and page patterns. Find where they live.
2. **Compose, don't invent.** New UI uses existing tokens and primitives. If something is genuinely missing, add it to the system once, then use it.
3. **Design every state:** loading (skeletons), empty (with a next action), error (with retry), disabled, success.
4. **Design for scale:** test with 10× data. For dense data offer search, filters (with counts), compact density, alternate layouts (columns ↔ timeline/rows), grouping, sticky headers. Choose defaults based on data size.
5. **Make domain language accurate:** generic models need generic labels ("space", not "court", when tables and pitches exist).
6. **Responsive:** no page-level horizontal scroll; inner regions scroll; sticky elements stay aligned.
7. **Accessible:** labels, roles, `aria-pressed`/`aria-selected` on toggles, visible focus, AA contrast, status never by color alone, ≥ 44px touch targets, screen-reader-only text clipped correctly.
8. **Themes & locales:** light/dark, RTL, long strings — where the product supports them.
9. **Verify visually** in a real browser/device; screenshot key states. If you can't, say so.

## Pitfalls
- One-off hex colors and magic pixel values.
- Fixed modal widths that cram rich forms — widen responsively instead.
- Hidden helper elements that create phantom scroll space.
- Assuming small data sets.
