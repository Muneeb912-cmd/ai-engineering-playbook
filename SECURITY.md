# Security Policy

## Scope
This repository contains documentation, workflow rules, role definitions, skills, and templates for AI-assisted software engineering. It does not ship executable runtime services.

## Reporting a Concern
- **Unsafe guidance** (a security anti-pattern in a rule, checklist, or snippet): open a [GitHub issue](https://github.com/Muneeb912-cmd/ai-engineering-playbook/issues).
- **Exposed sensitive information:** do not describe it publicly. Use **Report a vulnerability** on the repository's Security tab. If that button isn't available, open an issue that only asks for a private contact channel.

Never post real secrets or credentials.

## Core Security Principles Enforced by This Playbook
- Never commit or log secrets, tokens, keys, or personal data.
- Always enforce authentication, authorization, and tenant isolation on the server.
- Validate untrusted input and file uploads at the boundary.
