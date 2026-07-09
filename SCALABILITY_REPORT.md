# Scalability Report

Version: 1.0
Date: 2026-07-09
Scope: how the repository's structure, scripts, and conventions hold up
at 100, 500, 1000, and 5000 documents. Current actual size is 103
documents; figures beyond that are extrapolated from measured
algorithmic complexity at current scale, not benchmarked at true scale —
this is stated explicitly wherever it applies.

## Measured baseline (103 documents, actual)

| Script | Time | Complexity |
|---|---|---|
| `scripts/generate_indexes.py` | 0.061s | O(n) — one pass over the manifest per index |
| `scripts/check_front_matter.py` | 0.032s | O(n) — one regex pass per document |
| `metadata/build_registry.py` | 0.041s | O(n) — one regex pass per document |
| `quality/check_links.py` | 0.053s | See "Orphan check" below — not purely O(n) |

## 1. At 100 documents (current: 103)

Already validated as the working state of this repository. All checks
pass in well under a second combined. **No action needed.**

## 2. At 500 documents (~5x current)

- **Scripts:** all four remain O(n) or effectively so at this scale;
  extrapolated runtime well under 1 second combined. No changes needed.
- **Folder structure:** the largest current category (`docs/engines/`,
  27 files) would grow to roughly 130 files if categories scale
  proportionally. A single flat directory of ~130 markdown files is
  still very manageable in any editor, IDE, or `ls` output.
- **`scripts/manifest.json`:** currently 103 hand-structured entries;
  at 500 this remains a single JSON array, parseable in milliseconds,
  but hand-editing it for every new document becomes the practical
  bottleneck rather than anything technical — see recommendation below.

**Assessment: Ready as-is.**

## 3. At 1,000 documents (~10x current)

- **Scripts:** still comfortably sub-second, extrapolating linearly.
- **`quality/check_links.py` orphan check specifically does not scale
  linearly** (see "Orphan check complexity" below) — at 1,000 documents
  this is still fast in absolute terms (low single-digit seconds,
  extrapolated) but is the first point where its growth pattern becomes
  worth watching rather than ignoring.
- **Folder structure:** the largest category could reach ~260 files.
  Still workable but starting to be the point where sub-categorization
  (e.g. `docs/engines/publishing/`, `docs/engines/graphics/`) improves
  browsability rather than being optional polish.

**Assessment: Ready, with the orphan-check algorithm and manifest
maintenance flagged as things to address before 5,000, not immediately.**

## 4. At 5,000 documents (~48x current)

- **`scripts/generate_indexes.py`, `check_front_matter.py`,
  `metadata/build_registry.py`:** all remain O(n) single-pass scripts;
  extrapolated runtime in the low seconds — still acceptable for a CI
  gate or pre-commit check.
- **`quality/check_links.py` orphan check does not scale acceptably at
  this size.** It currently works by concatenating every non-document
  file's text into one large string and running a substring search per
  document (`fname in all_other_text`). This is O(documents ×
  total_repo_text_size) rather than O(documents). At 5,000 documents
  with proportionally larger total repository text, this check would be
  the slowest step in the pipeline by a wide margin (not measured
  directly — this environment only has 103 documents to test against —
  but the algorithmic shape makes the problem clear without needing to
  simulate 5,000 files to know it). **Recommendation: replace the
  substring-scan orphan check with an indexed reference set** (build a
  set of all referenced filenames/paths once via regex extraction, then
  do O(1) set-membership checks per document) before document count
  approaches this range.
- **Folder structure:** the largest category could reach ~1,300 files in
  a single flat directory at proportional growth. This is the point
  where a flat `docs/engines/*.md` directory becomes a real usability
  problem (slow to browse, unwieldy git diffs when many files change at
  once, harder code review). **Recommendation: introduce a
  sub-category layer** (e.g. `docs/engines/<subdomain>/NNN_name.md`)
  before reaching this scale, with `scripts/generate_indexes.py` updated
  to walk one directory level deeper.
- **`scripts/manifest.json` as a single hand-maintained file:** at 5,000
  entries this file itself is still fast to parse, but manually keeping
  it in sync with `docs/` becomes impractical by hand.
  **Recommendation:** derive `manifest.json` from `docs/` front matter
  automatically (a variant of what `metadata/build_registry.py` already
  does) rather than maintaining it as hand-authored source data, closing
  the loop so the manifest can never drift from the documents themselves.

**Assessment: NOT ready as-is without the three changes above.** None of
the three is a redesign — each is a targeted fix to an existing script
or convention, consistent with "prefer fixing over replacing." None are
urgent at the current 103-document scale.

## Summary

| Scale | Scripts | Folder structure | Manifest | Overall |
|---|---|---|---|---|
| 100 (current) | ✅ | ✅ | ✅ | **Ready** |
| 500 | ✅ | ✅ | ⚠️ maintenance burden, not broken | **Ready** |
| 1,000 | ⚠️ orphan check growth pattern to watch | ⚠️ sub-categorization becomes worth doing | ⚠️ maintenance burden | **Ready, with recommendations** |
| 5,000 | ❌ orphan check needs the indexed-lookup fix | ❌ needs sub-categorization | ❌ needs auto-derivation | **Not ready without 3 targeted fixes** |

None of the three fixes require touching document content, changing
numbering, or altering architecture — they are script and convention
improvements, filed as recommendations in `FRAMEWORK_CERTIFICATION.md`
and `ROADMAP.md` rather than performed in this certification pass (which
scopes to validation, not new engineering work at a scale the repository
hasn't reached).
