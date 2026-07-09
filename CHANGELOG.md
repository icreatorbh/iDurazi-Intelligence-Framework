# Changelog

All notable changes to this repository (the operational framework, not the
underlying document content) are recorded here.

## [1.2.0] — 2026-07-09

### Added — Operational Command Layer
- `commands/` — 7 command definitions, each a thin, traceable wrapper
  around an existing pipeline/agent-chain/schema:
  - 5 documentary-production commands, one per existing pipeline:
    `new_interview` (WTL-001), `import_archive` (WTL-002),
    `discover_lexicon` (WTL-003), `produce_story` (WTL-004),
    `submit_community_knowledge` (WTL-005).
  - 2 maintenance commands wrapping existing `tools/cli.py` entry
    points: `validate_framework` (`cli.py check`),
    `regenerate_registries` (`cli.py regenerate`).
  - `commands/command_registry.yaml` — the index of all 7.
- `runtime/ocl/request_router.yaml` — natural-language → command
  signal-matching table, with worked positive and negative
  (`unresolved`) examples.
- `runtime/ocl/trigger_registry.yaml` — every valid trigger, each traced
  to an existing pipeline `trigger:` field or `runtime.config.yaml`
  event-bus topic.
- `COMMANDS.md` — user-facing documentation for all 7 commands.
- `START_HERE.md` — bootstrap document for any AI system or operator
  using the command layer.
- `FUTURE_COMMANDS.md` — 6 commands considered and explicitly not
  registered (`create_reel`, `publish_episode`, `archive_search`,
  `verify_fact`, `build_timeline`, `generate_questions`), each with the
  specific missing agent contract, schema, or standalone-invocation
  contract that would need to exist first.
- Six AI-tool integration notes: `CLAUDE.md`, `CHATGPT.md`, `CURSOR.md`,
  `OPENCODE.md`, `CLINE.md`, `ROO.md`.

### Verified before release
- 100% pipeline coverage (5/5 pipelines have exactly one command).
- 100% agent coverage (10/10 agents appear in at least one command's
  agent chain, only in stages they're actually assigned to).
- 100% schema coverage (7/7 schemas referenced, 4 directly + 3
  transitively through the agent/pipeline layer).
- Zero orphan commands; zero broken router/trigger cross-references
  (automated check: every command has ≥1 router route and ≥1 trigger
  entry; every route and trigger points to a registered command id).

### Changed
- `VERSIONING.md` — current version updated from 1.1.1 to 1.2.0, with
  reasoning.
- `ROADMAP.md` — the former "v1.2 — Fill navigational gaps" section
  renumbered to "v1.2.1" (it was not yet started, and this release
  claimed the v1.2.0 number first with different scope); a new
  "v1.2.0 — Operational Command Layer" section added marked complete.
- `README.md` — repository layout diagram and "Start here" section
  extended to include `commands/`, `runtime/ocl/`, and the new
  top-level docs. Existing prose unchanged.

### Unchanged
- All 103 documents under `docs/` — content and location untouched.
- All existing `agents/`, `pipelines/`, `schemas/json/`, `runtime/`
  (pre-existing files), `governance/`, `quality/`, `metadata/`,
  `templates/`, `prompts/`, `examples/`, `operations/`, `tools/` —
  audited for reference integrity, not modified.

### Migration notes
See `RELEASE_NOTES.md` → "Upgrade notes" for the v1.1.1 → v1.2.0 path.

## [1.1.1] — 2026-07-09

### Added — certification and hardening
- 9 phase reports from a full production-readiness audit:
  `REPOSITORY_AUDIT.md`, `METADATA_REPORT.md`, `NAVIGATION_REPORT.md`,
  `DEPENDENCY_REPORT.md`, `KNOWLEDGE_INTEGRITY_REPORT.md`,
  `RUNTIME_REPORT.md`, `AI_READINESS_REPORT.md`, `SCALABILITY_REPORT.md`,
  and `FRAMEWORK_CERTIFICATION.md` (overall verdict: **PASS WITH
  RECOMMENDATIONS**, score 94/100).
- `IMPROVEMENT_RECOMMENDATIONS.md` — consolidated, prioritized follow-up
  list from all 9 reports.
- `FINAL_QA_SUMMARY.md` — one-page summary tying every report together.
- `ROADMAP.md`: new `v1.1.1` (this release) and `v1.3` (scale hardening)
  sections.

### Fixed
- `QUICK_START.md` didn't route readers to the operational runtime layer
  added in v1.1.0. Added one additive step (step 6); steps 1–5 unchanged.

### Verified, no defect found
- 0 circular dependencies across all 103 `depends_on` edges (full DFS
  cycle detection).
- 0 orphan documents; 0 duplicate files (MD5 hash check across all 222
  tracked files); 0 duplicate document titles or IDs.
- 2 title-similar document pairs (011/311 "Verification Engine",
  026/317 "Research Intelligence Engine") investigated by direct content
  comparison and confirmed as intentional dual-subsystem design (see
  `KNOWLEDGE_INTEGRITY_REPORT.md` §2) — not merged or removed.
- All 10 agent contracts, all 5 pipeline definitions, and all 7 JSON
  Schemas cross-validated against each other and against their source
  documents with 0 broken references.

### Unchanged
- All 103 documents under `docs/` — content and location untouched.
- All v1.1.0 operational layer files (`agents/`, `prompts/`,
  `pipelines/`, `schemas/`, `runtime/`, `operations/`, `governance/`,
  `metadata/`, `quality/`, `examples/`, `tools/`) — audited, not rebuilt.

## [1.1.0] — 2026-07-09

### Added — operational runtime layer
- `runtime/` — global runtime configuration (`runtime.config.yaml`),
  system engine registry (`engine_registry.json`, 13 engines/protocols/
  standards), and the three-part execution state model (`STATE_MODEL.md`).
- `agents/` — 10 operational agent contracts (`*.agent.yaml`) for every
  individually-specified agent in `docs/runtime/306-316`, plus a
  machine-readable `registry.json`.
- `prompts/` — a runnable prompt implementation per registered agent,
  plus a shared `system/BASE_SYSTEM_PROMPT.md`.
- `pipelines/` — 5 pipeline definitions (`*.pipeline.yaml`), one per
  Workflow Template in `docs/operations/102_workflow_template_library.md`.
- `schemas/json/` — 7 executable JSON Schemas (Draft-07) for Entity,
  Relationship, KnowledgeObject, TimelineEvent, AgentContract,
  PromptProtocolResponse, and WorkflowProvenanceRecord.
- `operations/runbooks/` — 5 runbooks: onboarding a new agent, executing
  a pipeline, cutting a release, incident response, document promotion.
- `governance/` — decision rights matrix and 3 policies (change control,
  escalation, ethics/consent), operationalizing
  `docs/operations/106_documentary_governance_framework.md`.
- `metadata/` — `registry.json` (generated front-matter index of all 103
  documents) and `build_registry.py`.
- `quality/` — `QUALITY_GATES.md`, `check_links.py` (link + orphan
  checker), generated reports, and an agent-contract review checklist.
- `examples/sample_interview_to_knowledge_object/` — one worked example
  (transcript → KnowledgeObject → Entity → WorkflowProvenanceRecord),
  validated against the schemas above.
- `tools/cli.py` — single entry point (`check` / `regenerate` / `release`)
  over the existing maintenance scripts.
- `RUNTIME_QA_REPORT.md`, `RELEASE_NOTES.md`.

### Fixed
- `scripts/generate_indexes.py` generated root-relative links
  (`docs/core/x.md`) inside three files that already live under `docs/`
  (`docs/INDEX.md`, `docs/reference/TOPIC_INDEX.md`,
  `docs/reference/LEARNING_PATHS.md`), which resolved one directory level
  too deep on GitHub. Fixed the generator and regenerated all three
  files. No document content was changed.

### Changed
- `README.md`: repository layout diagram and "Start here" table extended
  to include the new top-level directories. Existing prose unchanged.

### Unchanged
- All 103 documents under `docs/` — content, front matter, and file
  location are untouched by this release.

## [1.0.0] — 2026-07-09

### Added
- Repository structure: 8 document modules under `docs/`, plus top-level
  operational files, `templates/`, `scripts/`, `assets/`.
- Front matter (id, title, category, status, version, owner, depends_on,
  related, last_updated) added to all 103 documents.
- Generated indexes: master (`docs/INDEX.md`), 8 category indexes, topic
  index, dependency index, learning-path index.
- Generated Mermaid dependency graphs: 1 module-level + 8 per-module.
- Operational documents: README, ARCHITECTURE, FRAMEWORK_OVERVIEW,
  INSTALLATION, QUICK_START, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY,
  ROADMAP, VERSIONING, GOVERNANCE, DOCUMENT_LIFECYCLE, QUALITY_STANDARD,
  AI_USAGE, PROMPTING_GUIDELINES, MEMORY_MODEL.
- 7 reusable templates under `templates/`.
- `QA_REPORT.md` covering completeness and known limitations of this pass.
- Original provenance files (`SUMMARY.md`, `VERIFICATION.md`,
  `MISSING_OR_UNFINALIZED.md`, original `README.md`) preserved unmodified
  under `docs/reference/source-record/`.

### Not changed
- No document body content was rewritten, shortened, or translated.
- No document was renumbered, merged, or deleted.
- No content was invented to fill the five known gap-ranges in the
  original numbering (see `ROADMAP.md`).

## [0.x] — prior

Document extraction and finalization from the original design conversation
into `idurazi-final-docs/` (103 documents, numbered 000–400). See
`docs/reference/source-record/SUMMARY.md` and `VERIFICATION.md` for that
process's own record.
