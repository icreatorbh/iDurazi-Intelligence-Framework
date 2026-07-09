# Release Notes — v1.2.0

**Repository:** `idurazi-framework-v1.2.0` (built from `idurazi-framework-certified-v1`, which was v1.1.1)
**Date:** 2026-07-09
**Type:** Minor, additive release — new capability layer added; no
existing architecture redesigned, no existing component replaced, no
finalized document rewritten.

## What this release is

The Operational Command Layer (OCL): a public interface between a
user's natural-language request and the runtime built in v1.1.0/v1.1.1.
Every command in this release is a thin, traceable wrapper around a
pipeline, agent chain, and schema that already existed — nothing new
was invented at the architecture level.

## What's new

| Addition | Contents |
|---|---|
| `commands/` | 7 command definitions + `command_registry.yaml` index |
| `runtime/ocl/` | `request_router.yaml` (natural language → command), `trigger_registry.yaml` |
| `COMMANDS.md` | Full command documentation |
| `START_HERE.md` | Bootstrap doc for any AI system/operator |
| `FUTURE_COMMANDS.md` | 6 evaluated-and-rejected commands, with reasons |
| `CLAUDE.md`, `CHATGPT.md`, `CURSOR.md`, `OPENCODE.md`, `CLINE.md`, `ROO.md` | AI-tool integration notes |

### The 7 commands

1. `new_interview` → `pipelines/001_complete_interview_intelligence.pipeline.yaml` (WTL-001)
2. `import_archive` → `pipelines/002_archive_intelligence.pipeline.yaml` (WTL-002)
3. `discover_lexicon` → `pipelines/003_lexicon_discovery.pipeline.yaml` (WTL-003)
4. `produce_story` → `pipelines/004_story_production.pipeline.yaml` (WTL-004)
5. `submit_community_knowledge` → `pipelines/005_community_knowledge_collection.pipeline.yaml` (WTL-005)
6. `validate_framework` → `tools/cli.py check`
7. `regenerate_registries` → `tools/cli.py regenerate`

### Explicitly not implemented

`create_reel`, `publish_episode`, `archive_search`, `verify_fact`,
`build_timeline`, `generate_questions` — each evaluated against the
certified framework and found to have no backing agent contract or
schema. Documented in `FUTURE_COMMANDS.md`, not silently omitted.

## Verified before release

- 100% pipeline coverage (5/5), 100% agent coverage (10/10), 100%
  schema coverage (7/7).
- Automated cross-check: every command has ≥1 router route and ≥1
  trigger registry entry; every route/trigger resolves to a real,
  registered command; zero orphans.
- All new YAML parses; all path references (`workflow:` fields in
  `commands/*.command.yaml`) resolve to real files from the repository
  root.

## Fixed in this release

- Path references inside the OCL files were originally written
  assuming a separate `idurazi-operational-layer-v1` package sitting
  alongside `idurazi-framework-certified-v1/`. Now that the OCL ships
  inside this repository, all internal cross-references
  (`runtime/request_router.yaml` → `runtime/ocl/request_router.yaml`,
  etc.) were corrected to resolve from the repository root.
- `commands/command_registry.yaml`'s own `source_framework` and
  `framework_version` fields previously read
  `idurazi-framework-certified-v1` / `"1.0.0"`. Both were wrong — the
  actual base was v1.1.1, not v1.0.0, and the repository has no
  `-v1`-suffixed identity beyond its directory name at the time. Both
  fields now read `idurazi-framework-v1.2.0` / `"1.2.0"`.

## Investigated and explicitly reconciled (not silently changed)

- `ROADMAP.md` had already reserved the number "v1.2" for a different,
  not-yet-started scope ("Fill navigational gaps"). Rather than
  overwrite that entry, it was renumbered to "v1.2.1" with an inline
  note explaining why, and this release's actual v1.2.0 entry was added
  alongside it. See `ROADMAP.md` for both.

## Migration notes: v1.1.1 → v1.2.0

This release is a strict additive superset of v1.1.1:

1. Copy the 2 new top-level directories (`commands/`, and the new
   `runtime/ocl/` subdirectory — do not touch existing files directly
   under `runtime/`) into your v1.1.1 tree.
2. Copy the 9 new root-level files (`COMMANDS.md`, `START_HERE.md`,
   `FUTURE_COMMANDS.md`, `CLAUDE.md`, `CHATGPT.md`, `CURSOR.md`,
   `OPENCODE.md`, `CLINE.md`, `ROO.md`).
3. Apply the patch to `VERSIONING.md` (current version line) and
   `ROADMAP.md` (v1.2 renumbering) described in `CHANGELOG.md`.
4. No changes are needed anywhere under `docs/`, `agents/`,
   `pipelines/`, `schemas/json/`, `governance/`, `quality/`,
   `metadata/`, `templates/`, `prompts/`, `examples/`, `operations/`,
   or `tools/` — none were modified.
5. No conflicts expected. This release does not change the meaning or
   behavior of anything that existed in v1.1.1; it only adds a new way
   to invoke what already existed.

## Known limitations (carried forward, not hidden)

- `produce_story` stops at `StoryPackage` — reel generation and
  publishing remain unimplemented (`FUTURE_COMMANDS.md`).
- The request router is keyword/signal-based, not ML-based — no smarter
  matcher exists anywhere in the certified framework to build on yet.
- Engine coverage remains at 10/24 narratively-described engines having
  operational agent contracts — a pre-existing, already-documented
  scope boundary (`agents/README.md`), not introduced by this release.

## Next steps

See `ROADMAP.md`: v1.2.1 (navigational gaps + expanded agent coverage,
renumbered from the former "v1.2") and v1.3 (scale hardening).

---

# Release Notes — v1.1.1

**Repository:** `idurazi-framework-certified-v1` (audited from
`idurazi-framework-runtime-v1`)
**Date:** 2026-07-09
**Type:** Patch — certification and hardening audit. No documents,
agents, pipelines, or schemas added or removed; no finalized content
rewritten.

## What this release is

A 9-phase production-readiness certification of the existing repository
per `iDurazi_Framework_Hardening_Certification.md`. This release audits,
validates, and lightly hardens what already existed — it does not
redesign or rebuild it.

## Certification result

**PASS WITH RECOMMENDATIONS — score 94/100.** Full category breakdown in
`FRAMEWORK_CERTIFICATION.md`. No category failed; no blocking issue was
found. Every recommendation is scoped, optional, and non-urgent at the
repository's current scale.

## What was checked

| Phase | Report | Result |
|---|---|---|
| 1. Repository integrity | `REPOSITORY_AUDIT.md` | PASS |
| 2. Metadata validation | `METADATA_REPORT.md` | PASS WITH RECOMMENDATIONS |
| 3. Navigation audit | `NAVIGATION_REPORT.md` | PASS (1 gap found & fixed) |
| 4. Dependency validation | `DEPENDENCY_REPORT.md` | PASS |
| 5. Knowledge integrity | `KNOWLEDGE_INTEGRITY_REPORT.md` | PASS |
| 6. Runtime validation | `RUNTIME_REPORT.md` | PASS WITH RECOMMENDATIONS |
| 7. AI readiness | `AI_READINESS_REPORT.md` | PASS WITH RECOMMENDATIONS |
| 8. Scalability | `SCALABILITY_REPORT.md` | Ready to ~1,000 docs; 3 fixes needed before 5,000 |
| 9. Certification | `FRAMEWORK_CERTIFICATION.md` | **PASS WITH RECOMMENDATIONS, 94/100** |

## Fixed in this release

- `QUICK_START.md` now includes a step pointing to the operational
  runtime layer (`runtime/README.md`). Previously it only covered the
  document layer.

## Investigated and explicitly cleared (not changed)

- `docs/engines/011_verification_engine.md` vs.
  `docs/runtime/311_verification_engine.md`, and
  `docs/engines/026_research_intelligence_engine.md` vs.
  `docs/runtime/317_research_intelligence_engine.md` — title- and
  mission-similar pairs, directly compared and confirmed as intentional
  parallel implementations across the framework's two documented
  subsystems (Documentary OS engines vs. IIF Runtime), not duplicates.
  See `KNOWLEDGE_INTEGRITY_REPORT.md` §2.
- 3 stray `sandbox:/mnt/data/...` references in
  `docs/appendix/400_institutional_methodology_pack.md` — re-confirmed
  present, stable (not growing), non-navigational, and left untouched
  per the "never rewrite finalized documentation" rule.

## Recommendations for future work

See `IMPROVEMENT_RECOMMENDATIONS.md` for the full, prioritized list.
Highlights: populate `related:` cross-references, reconcile two
templates with their actual implementation shape, and three scoped
scalability fixes to make before the repository approaches 5,000
documents (none urgent today).

## Upgrade notes

This release is a strict audit-plus-one-fix superset of v1.1.0: copy the
9 new report files, `IMPROVEMENT_RECOMMENDATIONS.md`,
`FINAL_QA_SUMMARY.md`, and the patched `QUICK_START.md` into an existing
v1.1.0 tree. No conflicts expected anywhere else.

---

# Release Notes — v1.1.0

**Repository:** `idurazi-framework-runtime-v1` (built from `idurazi-framework-v1`)
**Date:** 2026-07-09
**Type:** Minor, additive release — no document content changed or removed.

## What's new

This release adds the operational runtime layer requested in
`iDurazi_Framework_Runtime_Builder.md`: the "operating system" scaffold
around the 103 finalized specification documents from v1.0.0.

### New top-level directories

| Directory | Contents |
|---|---|
| `runtime/` | Global config, 13-engine registry, 3-part execution state model |
| `agents/` | 10 operational agent contracts + registry |
| `prompts/` | 10 prompt implementations + shared base system prompt |
| `pipelines/` | 5 workflow definitions covering every Workflow Template in `docs/operations/102` |
| `schemas/` | 7 executable JSON Schemas (Draft-07) |
| `operations/` | 5 operational runbooks |
| `governance/` | Decision rights matrix + 3 policies |
| `metadata/` | Generated front-matter registry + coverage report |
| `quality/` | Quality gates, link/orphan checker, reports, review checklist |
| `examples/` | One end-to-end worked example, schema-validated |
| `tools/` | `cli.py` — single entry point over maintenance scripts |

### Fixed

A pre-existing bug in `scripts/generate_indexes.py` produced broken
relative links in `docs/INDEX.md`, `docs/reference/TOPIC_INDEX.md`, and
`docs/reference/LEARNING_PATHS.md`. Fixed and regenerated; see
`RUNTIME_QA_REPORT.md` for detail.

### Unchanged

- All 103 documents under `docs/` — content and location untouched.
- `README.md`, `ARCHITECTURE.md`, and every other v1.0.0 operational
  document — only additive edits (new table rows, a new layout entry,
  one new section) were made to `README.md`; no existing prose was
  rewritten.

## Upgrade notes

If you have a fork or clone of `idurazi-framework-v1`, this release is a
strict superset: copy the 11 new directories and the 3 new root files
(`RUNTIME_QA_REPORT.md`, `RELEASE_NOTES.md`, and the patched
`scripts/generate_indexes.py`) into your existing tree. No merge
conflicts are expected in `docs/`.

## Validation

See `RUNTIME_QA_REPORT.md` for the full validation pass: front matter
(103/103), orphan check (0/103), link check (557 links checked, 3
pre-existing exceptions documented), schema validity (7/7), agent/registry
consistency (10/10), and example fixtures validated against their
schemas (3/3).

## Known limitations

- This is a contracts-and-config scaffold, not a running service — see
  "What this layer is, and isn't" in `RUNTIME_QA_REPORT.md`.
- `agents/` covers the 10 individually-specified agents only, not the
  full taxonomy in `docs/runtime/304_agent_catalog.md`. See `ROADMAP.md`
  (v1.2) for how this is tracked.
- 3 stray artifact references in `docs/appendix/400_institutional_methodology_pack.md`
  were left unedited per the "no rewriting finalized documents"
  constraint; see `quality/QUALITY_GATES.md`.

## Next steps

See `ROADMAP.md`: v1.2 (navigational gaps + expanded agent coverage) and
v3 (turning this scaffold into an actual running service).
