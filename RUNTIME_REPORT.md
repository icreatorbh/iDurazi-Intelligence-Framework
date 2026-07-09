# Runtime Report

Version: 1.0
Date: 2026-07-09
Scope: `runtime/`, `agents/`, `pipelines/`, `schemas/`, `templates/`,
`prompts/`, `operations/`, `governance/`, `metadata/`, `quality/`.

## 1. `runtime/`

- `runtime.config.yaml` parses as valid YAML; top-level keys present:
  `runtime`, `memory`, `event_bus`, `orchestration`, `validation`.
- `engine_registry.json`: 13/13 declared engines resolve to a real,
  `FINAL` document (`doc` field checked against the filesystem).
- `STATE_MODEL.md`: 3 state machines (document lifecycle, pipeline run,
  agent output), each with a valid Mermaid diagram.

**Result: PASS.**

## 2. `agents/`

- 10/10 `*.agent.yaml` files present, each with a matching entry in
  `agents/registry.json` (checked both directions — 0 files on disk
  missing from the registry, 0 registry entries missing from disk).
- Every `doc_ref` resolves to a `FINAL` document in `docs/runtime/`
  (verified in `DEPENDENCY_REPORT.md` §5).
- Every agent's `inputs`/`outputs` reference an object type covered by a
  file in `schemas/json/`.

**Result: PASS.**

## 3. `pipelines/`

- 5/5 pipeline files present, one per Workflow Template in
  `docs/operations/102_workflow_template_library.md`.
- Every `agent:` value in every pipeline stage resolves to a registered
  agent code (checked programmatically — 0 invalid references across all
  5 files and every stage).
- Every `doc_ref` resolves to a `FINAL` document (verified in
  `DEPENDENCY_REPORT.md` §5).

**Result: PASS.**

## 4. `schemas/`

- 7/7 files in `schemas/json/` parse as valid JSON.
- All 3 example fixtures in `examples/` validate against their
  respective schemas using the `jsonschema` library (KnowledgeObject,
  Entity, WorkflowProvenanceRecord — see `examples/README.md`).

**Result: PASS.**

## 5. `templates/`

7 templates present: `DOCUMENT_TEMPLATE.md`, `INTERVIEW_TEMPLATE.md`,
`MEETING_TEMPLATE.md`, `PIPELINE_TEMPLATE.md`, `PROMPT_TEMPLATE.md`,
`RESEARCH_TEMPLATE.md`, `SCHEMA_TEMPLATE.md`.

**Finding (recommendation, not a defect):** `PIPELINE_TEMPLATE.md` and
`SCHEMA_TEMPLATE.md` are shaped as *documentation pages* (front matter +
prose + an embedded code block), for a markdown doc that would live in
`docs/`. The actual pipeline and schema artifacts built in the runtime
layer are pure machine-readable files (`pipelines/*.pipeline.yaml`,
`schemas/json/*.schema.json`) with a shared `pipelines/README.md` /
`schemas/README.md` rather than one documentation page per item. Neither
approach is wrong — the templates describe how to *document* a new
pipeline/schema in prose; the runtime layer describes how to *implement*
one — but they aren't literally the same artifact shape today. `PROMPT_TEMPLATE.md`,
by contrast, matches exactly what `prompts/*.prompt.md` uses. Recommend
either (a) using the existing templates to add one narrative doc per
pipeline/schema under `docs/operations/` or `docs/schemas/` in a future
pass, or (b) updating the two templates to describe the YAML/JSON
implementation shape actually in use. Filed as a `FRAMEWORK_CERTIFICATION.md`
recommendation, not fixed in this pass (would mean authoring new content,
which is out of scope for a certification audit).

**Result: PASS WITH RECOMMENDATION.**

## 6. `prompts/`

- 10/10 agents have a matching `*.prompt.md` file, each declaring
  `depends_on` back to its agent contract and source document.
- `prompts/system/BASE_SYSTEM_PROMPT.md` present and referenced by
  every individual prompt file's front matter.
- Structure matches `templates/PROMPT_TEMPLATE.md` exactly (Agent →
  Input contract → Prompt → Output contract → Versioning notes).

**Result: PASS.**

## 7. `operations/`

5 runbooks present (`onboarding_new_agent.md`,
`pipeline_execution_runbook.md`, `release_runbook.md`,
`incident_response.md`, `document_promotion_runbook.md`), each
referencing the specification document it operationalizes. All internal
links resolve.

**Result: PASS.**

## 8. `governance/`

4 files present (`decision_rights_matrix.md` + 3 policies), all with
valid, unique front matter (`GOV-001`–`GOV-004`), all deferring to
`docs/operations/106_documentary_governance_framework.md` as the
authoritative source rather than asserting new authority.

**Result: PASS.**

## 9. `metadata/`

`registry.json` regenerated during this certification pass: 103/103
documents, 0 drift from current front matter. `COVERAGE_REPORT.md`
regenerated alongside it and confirms 0 missing fields.

**Result: PASS.**

## 10. `quality/`

`check_links.py` re-run during this certification pass: 558 links
checked (1 more than the runtime build's 557, due to the QUICK_START.md
navigation fix in `NAVIGATION_REPORT.md`), 3 broken — the same
documented, stable exception. `QUALITY_GATES.md` and
`checklists/AGENT_CONTRACT_CHECKLIST.md` both current and consistent
with the actual `agents/` contents.

**Result: PASS.**

## Overall Phase 6 result

**PASS WITH RECOMMENDATIONS.** Every operational directory is internally
consistent, cross-referenced correctly, and machine-verified. One
non-blocking documentation-shape recommendation identified in
`templates/` (§5).
