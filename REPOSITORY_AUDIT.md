# Repository Audit

Version: 1.0
Date: 2026-07-09
Scope: `idurazi-framework-runtime-v1` as received — the canonical
implementation for this certification pass. No document was rewritten,
moved, or removed to produce this report; all findings below are
diagnostic, and any correction made is noted explicitly as a fix, not a
rebuild.

## Method

All checks below are reproducible, not manually eyeballed:

```bash
find . -type f -empty                          # empty files
find . -type f -exec md5sum {} \; | sort | ...  # duplicate files (byte-identical)
python3 quality/check_links.py                  # broken links + orphans
python3 -c "..."                                # duplicate titles/ids, naming convention
```

## 1. Folder structure

All 15 top-level directories required by the original build instructions
are present: `docs/`, `agents/`, `prompts/`, `runtime/`, `pipelines/`,
`schemas/`, `templates/`, `examples/`, `operations/`, `governance/`,
`metadata/`, `quality/`, `assets/`, `scripts/`, `tools/`.

All 9 required root files are present: `README.md`, `QUICK_START.md`,
`INSTALLATION.md`, `ARCHITECTURE.md`, `FRAMEWORK_OVERVIEW.md`,
`ROADMAP.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `LICENSE`.

**Result: PASS.**

## 2. Naming conventions

- Every document in `docs/<category>/` has a filename beginning with its
  numeric `id` (checked programmatically against `metadata/registry.json`
  — 0 mismatches across 103 documents).
- Every agent contract follows `<id>_<code>.agent.yaml`; every prompt
  follows `<id>_<code>.prompt.md`; every pipeline follows
  `<id>_<name>.pipeline.yaml`; every schema follows `<type>.schema.json`.
  All consistent, no exceptions found.

**Result: PASS.**

## 3. Missing files

None found. Every document referenced by `scripts/manifest.json` exists
on disk (confirmed by `scripts/check_front_matter.py` passing at
103/103, and by the metadata registry build completing without errors).
Every agent referenced by a pipeline stage resolves to a file in
`agents/` (confirmed programmatically during the runtime-layer build —
see `RUNTIME_QA_REPORT.md`).

**Result: PASS.**

## 4. Empty files

One empty file found: `assets/.gitkeep`. This is a standard, intentional
placeholder used to keep an otherwise-empty directory tracked in git — not
a defect.

**Result: PASS (0 unintentional empty files).**

## 5. Broken links

557 relative links checked across every `.md`, `.yaml`, and `.json` file
in the repository (`quality/check_links.py`). 3 broken links found, all
inside one finalized document:

- `docs/appendix/400_institutional_methodology_pack.md` → 3 stray
  `sandbox:/mnt/data/...` references, left over from the document's
  original generation.

These were identified and accepted (not fixed) during the previous
build, per the standing rule against rewriting finalized document
content — see `quality/QUALITY_GATES.md` → "Known, accepted exceptions."
This certification pass re-confirms the count is unchanged (still
exactly 3, not growing) and that nothing else in the repository links to
or depends on these references.

**Result: PASS WITH NOTED EXCEPTION** (3 non-navigational stray
references in 1 of 103 documents; documented and stable).

## 6. Duplicate files

Byte-for-byte duplicate check (MD5 hash) across all 222 tracked files:
**0 duplicates found.**

**Result: PASS.**

## 7. Duplicate concepts

Checked for duplicate document titles and duplicate document IDs across
all 103 documents in `metadata/registry.json`: **0 duplicate titles, 0
duplicate IDs.**

Beyond exact duplication, the repository's own structure already
prevents *conceptual* duplication by construction: each of the 8 document
categories (core, architecture, engines, schemas, operations,
methodology, runtime, appendix) owns a distinct concern, and the 29
intelligence engines, 10 agents, and 5 workflow templates are each
numbered and scoped to a single responsibility (enforced narratively in
`docs/operations/101_agent_contract_specification.md`, "Mission: Defines
one responsibility only"). No cross-category topic overlap was found
during review (e.g. verification logic lives once, in the Verification
Agents / `docs/runtime/311-316`, and is referenced — not restated — by
every pipeline and governance document that needs it).

**Result: PASS.**

## Overall Phase 1 result

**PASS.** No structural defects. One documented, stable, non-blocking
exception (3 stray references in 1 appendix document) carried forward
from the prior build.
