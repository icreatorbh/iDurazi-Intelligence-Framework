# Navigation Report

Version: 1.0
Date: 2026-07-09
Scope: README, QUICK_START, INSTALLATION, all INDEX files, learning
paths, and repository-wide orphan status.

## 1. README.md

- All 15 top-level directories in the "Repository layout" tree exist on
  disk (verified in `REPOSITORY_AUDIT.md` §1).
- "Start here" table: all 10 linked targets resolve (verified by
  `quality/check_links.py`).
- Covers both the document layer (`docs/`, learning paths, dependency
  graph) and the operational layer (`runtime/`, `agents/`, `pipelines/`)
  added in the previous build.

**Result: PASS.**

## 2. QUICK_START.md

Originally covered the document layer only (constitution → module map →
learning paths → architecture → contributing) with no pointer to the
operational runtime layer added afterward. **Fixed** during this
certification pass: added one additive step (step 6) linking to
`runtime/README.md`, without altering steps 1–5. This is a navigation
completeness fix, not a content rewrite — no existing sentence was
changed.

**Result: PASS (1 gap found and fixed).**

## 3. INSTALLATION.md

Already references the operational layer (`grep` for `runtime/`,
`agents/`, `pipelines/` returns matches). All links checked and resolve.

**Result: PASS.**

## 4. INDEX files

| File | Entries | Links checked | Result |
|---|---|---|---|
| `docs/INDEX.md` (master) | 103 | All resolve | PASS |
| `docs/core/INDEX.md` | 3 | All resolve | PASS |
| `docs/architecture/INDEX.md` | 5 | All resolve | PASS |
| `docs/engines/INDEX.md` | 26 | All resolve | PASS |
| `docs/schemas/INDEX.md` | 14 | All resolve | PASS |
| `docs/operations/INDEX.md` | 11 | All resolve | PASS |
| `docs/methodology/INDEX.md` | 20 | All resolve | PASS |
| `docs/runtime/INDEX.md` | 23 | All resolve | PASS |
| `docs/appendix/INDEX.md` | 1 | All resolve | PASS |

Regenerated via `scripts/generate_indexes.py` during this pass; 0 drift
from the manifest.

**Note carried from the runtime build:** the master index and two
`docs/reference/` files previously had a link-depth bug (root-relative
paths inside files that live one level deep). That bug was already fixed
in `scripts/generate_indexes.py` before this certification pass began —
re-verified here as still fixed and stable.

## 5. Learning paths

`docs/reference/LEARNING_PATHS.md` defines 6 role-specific reading paths
(Interviewer, Verification Lead, Agent/Runtime Engineer, Editorial Lead,
Graphics Designer, Governance Lead) plus the full architect path. Every
document ID referenced by every path was checked against
`metadata/registry.json`: **0 missing IDs** across all 6 role paths.

**Result: PASS.**

## 6. Orphan documents

Repository-wide orphan check (`quality/check_links.py`): every one of
the 103 documents in `docs/<category>/` is referenced by at least one
other file (its category index, the master index, a cross-reference, an
agent contract's `doc_ref`, or a pipeline's `doc_ref`).

**0 orphans found.**

**Result: PASS.**

## Overall Phase 3 result

**PASS.** One real gap found (QUICK_START.md didn't route readers to the
operational layer) and fixed additively. No orphans, no broken
navigation links, no missing INDEX entries.
