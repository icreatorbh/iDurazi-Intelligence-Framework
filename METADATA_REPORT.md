# Metadata Report

Version: 1.0
Date: 2026-07-09
Scope: front matter across all 103 `docs/` documents (`metadata/registry.json`)
plus the 15 front-matter-bearing documents in the operational layer
(`governance/`, `prompts/`).

## Required fields

`id`, `title`, `category`, `status`, `version`, `depends_on`, `related`,
`owner`, `last_updated`.

## 1. Field completeness — `docs/`

| Field | Present on | Result |
|---|---|---|
| `id` | 103 / 103 | PASS |
| `title` | 103 / 103 | PASS |
| `category` | 103 / 103 | PASS |
| `status` | 103 / 103 | PASS |
| `version` | 103 / 103 | PASS |
| `owner` | 103 / 103 | PASS |
| `last_updated` | 103 / 103 | PASS |
| `depends_on` | 103 / 103 (present as a field; empty list is valid for foundational documents) | PASS |
| `related` | 103 / 103 (present as a field; **0 non-empty**) | PASS (present), **flagged below** |

Verified via `scripts/check_front_matter.py` (exit 0, "103 documents
validated") and independently via `metadata/registry.json`.

## 2. Field validity

- **`status`**: 103/103 = `FINAL`. No `DRAFT` or `REVIEW` documents in
  the current repository — consistent with this being a certification
  pass over completed work, not new authoring.
- **`version`**: 103/103 = `1.0.0`. Consistent with no document having
  been revised since initial finalization.
- **`owner`**: 103/103 = `iDurazi Core Team`. Single consistent owner
  value, no typos or variant spellings found.
- **`depends_on`**: every listed dependency (checked programmatically
  across all 103 documents) resolves to a real file in the repository,
  and every resolved target has `status: FINAL`. **0 broken references,
  0 references to non-final documents.**

## 3. Known limitation: `related` field is universally empty

**Finding:** `related` is `[]` on all 103 documents. This is not a
missing-field defect (the field is present and schema-valid on every
document) — it's a content gap: no document declares a lateral,
non-dependency cross-reference to another.

**Why this doesn't block certification:** `depends_on` (which carries
the actual reading-order and architectural dependency data) is fully
populated and 100% valid. `related` is designed for softer,
non-hierarchical links ("see also") that the original document set never
declared. This gap was already identified and tracked before this
certification pass — see `ROADMAP.md`, v1.2: "Hand-verify `related:`
links... only `depends_on` is populated by heuristic from document
numbering." Populating `related` correctly requires editorial judgment
about conceptual (not structural) connections between documents, which
is out of scope for an automated audit and would risk asserting
relationships the original authors didn't intend — exactly the kind of
invented content this certification is instructed not to introduce.

**Disposition:** Not a certification blocker. Carried forward as
`ROADMAP.md` v1.2 work, now cross-referenced from this report.

## 4. Operational-layer metadata (new in the runtime build)

15 documents outside `docs/` also carry front matter (4 in `governance/`,
11 in `prompts/`), following the same field set with an operational ID
namespace (`GOV-00N`, `PROMPT-<CODE>`) rather than the numeric `docs/`
scheme, to keep the two namespaces visually distinct:

| Field | Present on | Result |
|---|---|---|
| All required fields | 15 / 15 | PASS |
| Unique `id` | 15 / 15 unique, 0 collisions (checked against each other and against the 103 `docs/` ids — no overlap, different formats) | PASS |
| `status` | 15 / 15 = `FINAL` | PASS |

`agents/*.agent.yaml`, `pipelines/*.pipeline.yaml`, and
`schemas/json/*.schema.json` intentionally use a different metadata
shape (`agent_id`/`pipeline_id`/`$id` plus a `doc_ref` pointing back to
their governing `docs/` document) rather than the `docs/` front-matter
schema, since they are contracts/configuration, not documents — this is
by design (see `agents/README.md`, `pipelines/README.md`,
`schemas/README.md`), not a gap.

## 5. Metadata registry health

`metadata/registry.json` was regenerated as part of this certification
pass and matches current front matter exactly (0 drift). Distribution:

| Category | Count |
|---|---|
| engines | 26 |
| runtime | 23 |
| methodology | 20 |
| schemas | 14 |
| operations | 11 |
| architecture | 5 |
| core | 3 |
| appendix | 1 |
| **Total** | **103** |

## Overall Phase 2 result

**PASS WITH RECOMMENDATIONS.** All required fields are present and valid
on every document; all `depends_on` references resolve and point to
`FINAL` documents; 0 duplicate or malformed IDs anywhere in the
repository. The one open item — populating `related` — is a content
enrichment, not a validity defect, and is already tracked in
`ROADMAP.md` v1.2.
