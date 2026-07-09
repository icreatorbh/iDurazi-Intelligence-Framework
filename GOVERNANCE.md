# Governance

This file governs the **repository** (structure, process, tooling). For
the governance of the *documentary methodology itself* (editorial
standards, verification authority, community collaboration), see
`docs/operations/106_documentary_governance_framework.md`, which is the
authoritative source and takes precedence over anything below if the two
ever conflict.

## Roles

- **Maintainers** — can merge PRs, move documents between lifecycle
  states, and make MAJOR version decisions. Named in this repo's project
  settings.
- **Contributors** — anyone submitting a PR under `CONTRIBUTING.md`.
- **Document owners** — the `owner` field in each document's front matter;
  defaults to "iDurazi Core Team" and should be updated as ownership
  becomes more specific.

## Decision-making

- Non-controversial fixes (typos, broken links, index regeneration):
  single maintainer approval.
- New documents, template changes, structural changes: at least one
  maintainer review, checked against `docs/core/001_system_constitution.md`
  for consistency.
- Changes that would contradict a FINAL core or architecture document:
  require explicit maintainer consensus and a logged rationale in
  `CHANGELOG.md`.

## Escalation

Disputes about document accuracy or methodology follow
`docs/operations/106_documentary_governance_framework.md`. Disputes about
repository process/structure are resolved by maintainers per this file.
