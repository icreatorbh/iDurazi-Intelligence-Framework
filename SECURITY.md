# Security Policy

## Scope

This repository is currently documentation and specifications (no shipped
runtime code yet — see `ROADMAP.md`). Security concerns at this stage are
mainly:

- Specifications (`docs/schemas/`, `docs/runtime/`) that, if implemented
  as written, would create a vulnerability (e.g. an API or event-bus spec
  missing authentication/authorization).
- Documentation that inadvertently includes real credentials, private
  interview subject data, or other sensitive material in examples.

## Reporting a vulnerability or sensitive-data issue

Do not open a public issue for sensitive findings. Instead, contact the
maintainers listed in `GOVERNANCE.md` directly. Include:

- Which document(s) or spec(s) are affected
- What the concern is and why it's a security/privacy issue
- Suggested remediation, if you have one

## When the runtime ships

Once `docs/runtime/` is implemented as running code, this policy will be
expanded to cover the standard items: supported versions, disclosure
timeline, and a security contact address. Track this in `ROADMAP.md`.
