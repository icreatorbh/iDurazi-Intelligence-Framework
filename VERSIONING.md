# Versioning

## Repository version

This repository as a whole follows [Semantic Versioning](https://semver.org):

- **MAJOR** — structural changes (module reorganization, renumbering
  policy changes, breaking changes to schemas in `docs/schemas/`)
- **MINOR** — new documents added, new modules, new templates
- **PATCH** — typo fixes, broken-link fixes, front-matter corrections

Current version: **1.2.0** (see `CHANGELOG.md`). MINOR bump from 1.1.1:
this release adds the Operational Command Layer (`commands/`,
`runtime/ocl/`, `COMMANDS.md`, `START_HERE.md`, `FUTURE_COMMANDS.md`,
and six AI-tool integration notes) — a new, additive capability on top
of the existing runtime, agents, and pipelines. No existing document,
agent, pipeline, or schema was redesigned, replaced, or rewritten.

## Per-document version

Each document carries its own `version` field in front matter, independent
of the repository version:

- `1.0.0` — initial finalized version (all 103 documents start here)
- Bump **PATCH** for corrections that don't change meaning
- Bump **MINOR** for additions that don't contradict existing content
- Bump **MAJOR** for changes that alter the document's meaning or
  supersede prior guidance — and set `status: DEPRECATED` on anything it
  replaces, linking forward via `related:`

## Document status lifecycle

See `DOCUMENT_LIFECYCLE.md` for the full state machine
(`DRAFT → REVIEW → FINAL → DEPRECATED`).
