# Security Policy

## Scope
This repository contains documentation, workflow rules, role definitions, skills, and templates for AI-assisted software engineering. It does not ship executable runtime services.

## Reporting a Concern
If you spot a security anti-pattern in any rule, checklist, or example snippet — or accidental exposure of sensitive information — please open a private security advisory on GitHub or report it via [GitHub Issues](https://github.com/Muneeb912-cmd/ai-engineering-playbook/issues) (without posting any real secrets or credentials).

## Core Security Principles Enforced by This Playbook
- Never commit or log secrets, tokens, keys, or personal data.
- Always enforce authentication, authorization, and tenant isolation on the server.
- Validate untrusted input and file uploads at the boundary.
