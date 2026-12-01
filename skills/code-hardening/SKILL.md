---
name: code-hardening
description: Harden shipped mobile, desktop, and web builds with minification, code obfuscation, and release checks to slow reverse engineering of your own application. Use when preparing a release of client-side code or when asked to obfuscate or protect code.
metadata:
  model-class: standard
---

# Code Obfuscation and Release Hardening

## First
1. **Name the threat:** copying logic, tampering, cheating, license bypass. If none applies, minification may be enough.
2. **Fix real controls first:** no secrets in the client; authorization, pricing, and entitlement checks on the server. Obfuscation only adds cost for an attacker.
3. **Weigh the cost:** harder debugging, possible runtime breakage, build time, tool licensing, app store rules.

## Apply (confirm flags against current docs)
| Target | Typical measure | Keep privately, per release |
|---|---|---|
| Android | R8: enable code and resource shrinking for release builds | `mapping.txt` |
| Flutter | `flutter build <target> --obfuscate --split-debug-info=<dir>` (not for web) | Symbol files |
| React Native / web | Production minification; a JS obfuscator only if the threat justifies it | Source maps |
| iOS / native | Strip symbols from release binaries; dedicated tools if justified | dSYMs / symbol files |
| .NET / JVM | A maintained obfuscator suited to the platform | Mapping files |

## Also harden
- Disable debug flags, test backdoors, verbose logging, and debug endpoints in release.
- Don't publish source maps; upload them privately to your error tracker if needed.
- Sign releases; protect signing keys as secrets with a backup.
- Root, tamper, or integrity checks are signals for the server to weigh, not guarantees.

## Checks
- Test the **release** build end to end: reflection, serialization, dependency injection, and native bridges are common breakages. Add narrow keep rules.
- Inspect the built artifact: scan for secrets and confirm names are obfuscated as intended.
- Symbolicate a test crash with the saved mapping.

## Scope
Only for code you own or are authorized to protect. Not for hiding behavior from users, reviewers, or security tools. Keep source in the repository readable; obfuscate build output only.

## Pitfalls
- Losing mapping files, which leaves production crashes unreadable.
- Broad keep rules that quietly disable obfuscation.
- Calling a hardened app secure.
