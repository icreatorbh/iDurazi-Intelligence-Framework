# Contributing

## Ground rules (from the System Constitution, `docs/core/001`)

- Truth over polish. Do not smooth over uncertainty in source material.
- The interview/source is evidence, not raw content — treat it that way.
- Every claim needs provenance.

These rules apply to framework contributions too: don't add a document,
diagram, or index entry you can't trace back to something real.

## Kinds of contribution

| Change | Where it goes | Process |
|---|---|---|
| Fix a typo / broken link in an existing document | Same file | Small PR, no review of content, just the fix |
| Add a genuinely new document | `docs/<module>/`, next available number in that module's range | Start from `templates/DOCUMENT_TEMPLATE.md`, follow `DOCUMENT_LIFECYCLE.md` |
| Add a template | `templates/` | PR + one maintainer review |
| Add/change an engine or agent spec | `docs/engines/` or `docs/runtime/` | Must not contradict `docs/core/001` or `docs/schemas/*`; PR + review |
| Fix the repo structure itself (scripts, indexes) | `scripts/` | PR; re-run `generate_indexes.py` and commit the regenerated indexes |

## Rules that must not be broken

1. **Never rewrite a FINAL document's body** to change its meaning.
   Corrections to the *body* of a FINAL document require bumping its
   `version` in front matter and logging the change in `CHANGELOG.md`.
2. **Never renumber an existing document.** Numbers are permanent
   identifiers referenced elsewhere.
3. **Never delete a document.** If it's superseded, mark
   `status: DEPRECATED` in front matter and point `related:` at its
   successor.
4. **No orphan documents.** Every new document must be added to its
   module's `INDEX.md` (via `scripts/generate_indexes.py`) and reachable
   from `docs/INDEX.md`.
5. **Front matter is required** on every document — see
   `templates/DOCUMENT_TEMPLATE.md` for the schema.

## Workflow

```bash
# 1. Create your document from a template
cp templates/DOCUMENT_TEMPLATE.md docs/<module>/<next-number>_<slug>.md

# 2. Fill in front matter + content

# 3. Regenerate derived indexes
python3 scripts/generate_indexes.py

# 4. Validate
python3 scripts/check_front_matter.py

# 5. Open a PR, referencing which document(s) this depends on / relates to
```

## Document status values

`DRAFT` → `REVIEW` → `FINAL` → (optionally) `DEPRECATED`. See
`DOCUMENT_LIFECYCLE.md` for what each state means and who can move a
document between states.
