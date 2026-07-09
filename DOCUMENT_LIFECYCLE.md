# Document Lifecycle

Every document in `docs/` has a `status` field in its front matter. All 103
existing documents are `FINAL` (they were finalized in the source design
conversation before this repository existed). New documents should move
through this lifecycle explicitly.

## States

```mermaid
stateDiagram-v2
    [*] --> DRAFT
    DRAFT --> REVIEW
    REVIEW --> DRAFT: changes requested
    REVIEW --> FINAL: approved
    FINAL --> DEPRECATED: superseded
    DEPRECATED --> [*]
```

- **DRAFT** — author is still writing. Not indexed in reading paths, but
  present in `docs/INDEX.md` marked as DRAFT so it isn't orphaned.
- **REVIEW** — ready for maintainer review against `QUALITY_STANDARD.md`
  and consistency with `docs/core/001_system_constitution.md`.
- **FINAL** — approved, stable, citable by other documents via
  `depends_on` / `related`.
- **DEPRECATED** — superseded. Body is kept (never deleted), `related:`
  must point to the successor, and `docs/reference/DEPENDENCY_INDEX.md`
  will show it in every document that still references it so those can be
  updated.

## Rules

1. A document only becomes FINAL after passing the checks in
   `QUALITY_STANDARD.md`.
2. FINAL documents are not rewritten in place. Corrections bump `version`
   (see `VERSIONING.md`); meaning-changing edits create a new document and
   deprecate the old one.
3. Every state transition should be reflected in `CHANGELOG.md` for
   anything beyond a PATCH-level fix.
