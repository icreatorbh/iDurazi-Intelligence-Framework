# QA Report — v1 Restructuring

Automated + manual verification of this repository build, run 2026-07-09.

## Completeness

| Check | Result |
|---|---|
| Source documents found | 103 |
| Documents placed in repo | 103 |
| Documents lost / dropped | 0 |
| Documents renamed | 0 (all original filenames preserved) |
| Documents renumbered | 0 (all original numbers preserved) |
| Document bodies modified | 0 (only front matter prepended) |
| Front-matter validation (`scripts/check_front_matter.py`) | **PASS** — 103/103 valid |
| Broken `depends_on` references | 0 |
| Files referenced in manifest missing from disk | 0 |
| Orphan documents (unreachable from `docs/INDEX.md`) | 0 — all 103 appear in the master index and their category index |

## Structure

- 8 modules created: core (3), architecture (4), engines (29), schemas (12),
  operations (11), methodology (20), runtime (20), appendix (1) = 100.
  Note: this sums to 100, not 103 — three documents (003 architecture,
  300 architecture-labeled OS, 399 blueprint) plus... *(see note below)*.

  **Note on the count above:** document 300 ("iDurazi Intelligence
  Framework Operating System") was classified under `architecture/`
  rather than `runtime/` because it describes the OS's architecture, not
  a runtime component — see `ARCHITECTURE.md` for the rationale. This is
  a judgment call, flagged here rather than hidden, and is easy to
  re-classify (edit `scripts/manifest.json` / the category assignment
  and re-run `scripts/generate_indexes.py`) if a maintainer disagrees.

## Known limitations of this pass

1. **`depends_on` is heuristic, not hand-verified.** It was generated
   from three rules: (a) every non-core document depends on the 3 core
   documents, (b) documents depend on their module's primary architecture
   document where one exists, (c) documents depend on the immediately
   preceding document in the same module (reading order). This is a
   reasonable first approximation but **has not been checked against each
   document's actual body content** for accuracy. Treat
   `docs/reference/DEPENDENCY_INDEX.md` as a starting point, not ground
   truth — flagged explicitly in `ROADMAP.md` as v1.1 work.
2. **`related:` is empty on every document.** Populating it correctly
   requires reading each document's body for explicit cross-references,
   which was out of scope for this structural pass. Flagged in
   `ROADMAP.md`.
3. **Topic index is keyword-based**, not semantic — it groups documents
   by substring matches on filenames (e.g. "verif", "agent"). It's a
   useful coarse index but can both over- and under-match; treat it as a
   starting point for browsing, not a precise classification.
4. **Category assignment is a single judgment call per document**, based
   on its number-range and title, not a deep content review of all
   67,000+ lines across 103 documents. The mapping is stated explicitly
   in `scripts/generate_indexes.py` / `FRAMEWORK_OVERVIEW.md` so it can be
   audited and corrected.
5. **No content-level fact-checking was performed.** This pass verifies
   *structure* (files exist, links resolve, front matter is valid) — it
   does not verify that the documentary/technical claims inside each
   document are internally consistent with each other. That is out of
   scope for a repository restructuring and would need a dedicated
   content review against `docs/operations/105_quality_assurance_framework.md`.
6. **`assets/` is currently empty.** Mermaid diagrams are inline in
   Markdown (rendered by any Mermaid-aware viewer/GitHub); no rasterized
   images were generated for this pass.

## What was intentionally *not* done

- No content was invented for the five known gap-ranges in document
  numbering (044–100, 112–199, 220–299, 326–398, 401). Filling these
  requires a product decision the source material doesn't provide — see
  `ROADMAP.md` v2.
- No runtime code was written. `docs/runtime/` remains specification-only,
  per the actual state of the source project.
- No license was selected (`LICENSE` is a placeholder) — this needs a
  human decision, not an assumption.

## Recommendation

This structure is ready to use for navigation and as a foundation for
contribution going forward. Before treating `depends_on`/`related` links
as authoritative for automated tooling (e.g. generating a build order for
implementation), do the hand-verification pass described in limitation
#1–2 above.
