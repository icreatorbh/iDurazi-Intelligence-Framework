# Quality Standard

Applies to repository documents generally. For documentary/editorial
quality (the actual output of the framework — verified facts, published
stories, graphics), the authoritative standard is
`docs/operations/105_quality_assurance_framework.md`.

## Before a document can move to REVIEW

- [ ] Front matter present and complete (see
      `templates/DOCUMENT_TEMPLATE.md` for the required fields)
- [ ] `depends_on` lists every document this one assumes the reader has
      read
- [ ] No contradiction with `docs/core/001_system_constitution.md`
- [ ] No contradiction with any FINAL document in the same module
- [ ] Placed in the correct module (see `FRAMEWORK_OVERVIEW.md` module map)
- [ ] Filename follows `NNN_slug.md` convention, next available number in
      its module's range

## Before a document can move to FINAL

- [ ] At least one maintainer review
- [ ] Added to its module's `INDEX.md` (via
      `scripts/generate_indexes.py`, not by hand)
- [ ] Reachable from `docs/INDEX.md` — no orphans
- [ ] Passes `scripts/check_front_matter.py`

## Ongoing

- Run `python3 scripts/generate_indexes.py` after every structural change
  and commit the regenerated index files in the same PR.
- Run `python3 scripts/check_front_matter.py` in CI (or manually) before
  merging.
