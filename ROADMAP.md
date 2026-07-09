# Roadmap

## v1 — Operational framework (this release)

- [x] Audit all 103 finalized documents
- [x] Design 8-module knowledge architecture (core, architecture, engines,
      schemas, operations, methodology, runtime, appendix)
- [x] Build professional repository structure
- [x] Add front matter (id, category, status, version, owner, depends_on,
      related, last_updated) to every document
- [x] Generate master, category, topic, dependency, and learning-path
      indexes
- [x] Generate Mermaid dependency graphs (module-level + per-module)
- [x] Write operational documents (this file and its siblings)
- [x] Add reusable templates
- [x] Produce QA report

## v1.1 — Operational runtime layer (this release)

- [x] `runtime/` — engine registry, global config, execution state model
- [x] `agents/` — operational contracts for the 10 individually-specified
      agents (306–316), registry, and scope note on the rest of the
      catalog (304)
- [x] `prompts/` — runnable prompt per registered agent + shared base
      system prompt
- [x] `pipelines/` — 5 pipeline definitions covering all 5 Workflow
      Templates in `docs/operations/102`
- [x] `schemas/json/` — executable JSON Schemas for every object type a
      registered agent currently produces
- [x] `operations/` runbooks, `governance/` policies, `metadata/`
      registry, `quality/` gates and reports, one worked `examples/`
      fixture set, `tools/cli.py`
- [x] Fixed a pre-existing link-generation bug in
      `scripts/generate_indexes.py` (see `CHANGELOG.md`)
- [x] `RUNTIME_QA_REPORT.md`, `RELEASE_NOTES.md`

## v1.1.1 — Hardening & certification (this release)

- [x] 9-phase production certification audit (repository integrity,
      metadata, navigation, dependencies, knowledge integrity, runtime,
      AI readiness, scalability, certification) — see
      `FRAMEWORK_CERTIFICATION.md` and the individual phase reports
- [x] Fixed 1 navigation gap (`QUICK_START.md` didn't route to the
      runtime layer)
- [x] Investigated and cleared 2 title-similar document pairs as
      intentional dual-subsystem design, not duplication (see
      `KNOWLEDGE_INTEGRITY_REPORT.md`)
- [x] Verified 0 circular dependencies, 0 orphans, 0 duplicate files, 0
      broken depends_on references across the full repository
- [x] `IMPROVEMENT_RECOMMENDATIONS.md`, `FINAL_QA_SUMMARY.md`

## v1.2.0 — Operational Command Layer (this release)

- [x] `commands/` — 7 command definitions (5 documentary-production, 2
      maintenance) plus `command_registry.yaml`, each traced to an
      existing pipeline/agent-chain/schema, none invented
- [x] `runtime/ocl/` — natural-language request router
      (`request_router.yaml`) and trigger registry (`trigger_registry.yaml`)
- [x] `COMMANDS.md`, `START_HERE.md`, `FUTURE_COMMANDS.md`
- [x] Six AI-tool integration notes: `CLAUDE.md`, `CHATGPT.md`,
      `CURSOR.md`, `OPENCODE.md`, `CLINE.md`, `ROO.md`

## v1.2.1 (renumbered from the former "v1.2") — Fill navigational gaps

This was previously numbered v1.2 in earlier drafts of this roadmap.
Renumbered to v1.2.1 because v1.2.0 above was released first and covers
different scope (a new capability layer, not a documentation/coverage
fix pass) — SemVer requires the next MINOR release after 1.2.0 to be
1.3.0 for further new capabilities, or a PATCH (1.2.1) if this remains
scoped to fixes/completeness only, which matches the checklist below.

- [ ] Hand-verify `related:` links (currently empty; only `depends_on` is
      populated by heuristic from document numbering — see
      `docs/reference/DEPENDENCY_INDEX.md` for the current state and
      `QA_REPORT.md` for the heuristic's limitations)
- [ ] Add worked examples under `docs/engines/` and `docs/runtime/`
      cross-linking to `templates/`
- [ ] Extend `agents/` coverage to the rest of the taxonomy in
      `docs/runtime/304_agent_catalog.md` (capture, archive, publishing,
      community, analytics, governance, system agents) as their
      individual specification documents are written
- [ ] Reconcile `templates/PIPELINE_TEMPLATE.md` /
      `templates/SCHEMA_TEMPLATE.md` with the actual YAML/JSON
      implementation shape (see `IMPROVEMENT_RECOMMENDATIONS.md` §3)
- [ ] Add `GEMINI_USAGE.md` (see `IMPROVEMENT_RECOMMENDATIONS.md` §4)

## v1.3 — Scale hardening (before ~1,000–5,000 documents)

From `SCALABILITY_REPORT.md`, not urgent at current scale (103
documents):

- [ ] Replace `quality/check_links.py`'s substring-scan orphan check
      with an indexed reference-set lookup
- [ ] Introduce sub-categories under the largest `docs/` directories
      once any exceeds a few hundred files
- [ ] Auto-derive `scripts/manifest.json` from `docs/` front matter
      instead of hand-maintaining it

## v2 — Address the documented gaps

The original source explicitly never finalized documents 044–100, 112–199,
220–299, 326–398, and 401 (see
`docs/reference/source-record/MISSING_OR_UNFINALIZED.md`). Candidates for
v2, if the project decides to actually fill them (not assumed — needs a
product decision, not an AI guess):

- [ ] 044–100: whatever the "Architecture Decision" track was gesturing at
- [ ] 112–199: execution-layer detail beyond the bootstrap/dev guides
- [ ] 220–299: methodology topics beyond the 20 finalized in 200–219
- [ ] 326–398: additional runtime components beyond the 300–325 series
- [ ] 401: whatever followed the institutional methodology pack

## v3 — Runtime implementation

- [ ] Turn the `runtime/`, `agents/`, `prompts/`, `pipelines/`, and
      `schemas/` *contracts* (added in v1.1) into an actual running
      service that calls an LLM API and listens on the event bus
      topics in `runtime/runtime.config.yaml`
- [ ] Add real `INSTALLATION.md` prerequisites (language, package manager,
      services)
- [ ] Expand `SECURITY.md` with a real disclosure policy
