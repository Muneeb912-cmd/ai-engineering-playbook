# 05 — Security and Architecture

## Security
- Validate untrusted input at the boundary (HTTP handlers, message consumers, file uploads, deep links).
- **Authorization is enforced on the server.** Client-side checks are UX, not security.
- Protect tenant / workspace boundaries on **every** read and write. Never trust a tenant or arena ID from the client without verifying membership server-side.
- Use parameterized queries / safe ORMs. No string-built SQL.
- File uploads: allow-list MIME types, verify magic bytes, cap size, store outside web root or behind signed URLs.
- Use secure storage for tokens and keys (Keychain/Keystore, secret managers). Never hard-code.
- Don't log personal or sensitive data. Redact identifiers where possible.
- Privileged roles (admins, owners) should require stronger auth (MFA) and leave an audit trail.

## Architecture
- Keep responsibilities clear: UI ↔ domain/business logic ↔ infrastructure.
- Avoid circular dependencies.
- Preserve public contracts (API shapes, DB schemas, events) unless a change is required. When it is:
  - Prefer additive, backward-compatible changes (new nullable columns with defaults, new optional fields).
  - Write forward-only, idempotent migrations (`IF NOT EXISTS`, guarded constraints).
  - Document breaking changes, migrations, and config changes.
- Generalize thoughtfully: extend an existing model (e.g. `courts` → typed bookable spaces) before creating a parallel one.
- Record important decisions and their reasons in the task report.

## Dependencies
Add a dependency only when its value outweighs its compatibility, security, build-size, and maintenance cost. Prefer the platform and existing packages.
