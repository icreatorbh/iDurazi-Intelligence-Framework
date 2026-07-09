# Improvement Recommendations

Version: 1.0
Date: 2026-07-09
Source: consolidated from every phase report produced during the
`FRAMEWORK_CERTIFICATION.md` audit. Nothing here is new — each item is
duplicated from its source report, gathered in one place for planning.
None are required before production use (see `FRAMEWORK_CERTIFICATION.md`,
"Certification statement").

## Priority 1 — do before the repository approaches ~1,000–5,000 documents

From `SCALABILITY_REPORT.md` §3–4:

1. **Replace the orphan-check algorithm in `quality/check_links.py`.**
   Currently O(documents × total repo text size) via substring search;
   switch to building an indexed set of referenced paths once, then O(1)
   membership checks per document.
2. **Introduce sub-categories under the largest `docs/` directories**
   (currently `engines/` at 26, `runtime/` at 23, `methodology/` at 20)
   before any of them grows past a few hundred files in one flat
   directory. Update `scripts/generate_indexes.py` to walk one directory
   level deeper.
3. **Auto-derive `scripts/manifest.json`** from `docs/` front matter
   (the way `metadata/build_registry.py` already does) instead of
   hand-maintaining it as source data, so it can't drift as document
   count grows.

## Priority 2 — content enrichment (editorial, not scripting)

From `METADATA_REPORT.md` §3:

4. **Populate `related:` cross-references.** All 103 documents currently
   have `related: []`. `depends_on` (the structural/hierarchical
   relationship) is fully populated and validated; `related` (soft,
   lateral "see also" links) is not. This requires editorial judgment
   about conceptual connections the original authors didn't record, so
   it isn't something to infer automatically — tracked as `ROADMAP.md`
   v1.2.

## Priority 3 — documentation shape consistency

From `RUNTIME_REPORT.md` §5:

5. **Reconcile `templates/PIPELINE_TEMPLATE.md` and
   `templates/SCHEMA_TEMPLATE.md`** with how pipelines and schemas are
   actually implemented (`pipelines/*.pipeline.yaml`,
   `schemas/json/*.schema.json` — machine files with a shared README,
   not one prose doc per item). Either update the templates to match the
   implementation shape, or add narrative docs per pipeline/schema under
   `docs/` if that documentation style is still wanted going forward.

## Priority 4 — nice to have

From `AI_READINESS_REPORT.md` recommendations:

6. **Add `GEMINI_USAGE.md`** alongside the existing `AI_USAGE.md` /
   `CLAUDE_USAGE.md` / `GPT_USAGE.md` if Gemini-specific tool-calling or
   context guidance would help.

## Explicitly not recommended

- **Do not** attempt to fix the 3 stray `sandbox:/mnt/data/...`
  references in `docs/appendix/400_institutional_methodology_pack.md`
  by editing that document's content — it's finalized. If they ever need
  removing, that's a deliberate `status: DEPRECATED` → replacement
  document decision per `DOCUMENT_LIFECYCLE.md`, not a quiet edit.
- **Do not** merge `docs/engines/011_verification_engine.md` /
  `docs/runtime/311_verification_engine.md` or
  `docs/engines/026_research_intelligence_engine.md` /
  `docs/runtime/317_research_intelligence_engine.md`. Investigated and
  confirmed as intentional dual-subsystem design in
  `KNOWLEDGE_INTEGRITY_REPORT.md` §2, not duplication.
