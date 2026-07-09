# Runtime Layer QA Report

Version: 1.1.0
Date: 2026-07-09
Scope: the operational runtime layer added on top of the v1.0.0 document
repository (`idurazi-framework-v1`), producing
`idurazi-framework-runtime-v1`. This report covers the **new layer only**;
`QA_REPORT.md` remains the QA record for the underlying 103 documents,
which were not modified in content or file location.

## Summary

| Check | Result |
|---|---|
| Documents in `docs/` | 103 / 103, unchanged from v1.0.0 |
| Front matter validation (`scripts/check_front_matter.py`) | ✅ 103/103 valid |
| Orphan documents (`quality/check_links.py`) | ✅ 0 / 103 |
| Broken relative links, repo-wide | 3 (pre-existing, in one finalized appendix document — see below) |
| New operational files added | 69, across 11 top-level directories |
| Agent contracts (`agents/*.agent.yaml`) | 10 / 10 registered, consistent with `agents/registry.json` |
| Agent codes referenced by pipelines | 100% resolve to a registered agent (checked programmatically) |
| JSON Schemas (`schemas/json/*.json`) | 7 / 7 parse as valid JSON |
| Example fixtures (`examples/`) | 3 / 3 validate against their JSON Schemas (`knowledge_object`, `entity`, `workflow`) |
| Metadata registry (`metadata/registry.json`) | Regenerated; matches current front matter, 103 entries |

## What was audited

Every document in `docs/` was already audited during the v1.0.0 build
(purpose, category, dependencies, maturity, status, related documents —
see `QA_REPORT.md` and `metadata/registry.json`). For this build, that
audit was used as the *input* to derive the operational layer:

- The 10 agents with individual specification documents
  (`docs/runtime/306`–`316`) were converted into operational contracts
  (`agents/`) and prompts (`prompts/`), grounded in their actual Mission
  statements, not invented.
- The 5 Workflow Templates in `docs/operations/102_workflow_template_library.md`
  were converted into pipeline definitions (`pipelines/`), using the
  documented stage sequences.
- The field structures in `docs/schemas/034`–`038` (Unified Object,
  Entity, Relationship, Knowledge Object, Event specifications) were
  converted into executable JSON Schemas (`schemas/json/`).
- The Approval Matrix and roles in
  `docs/operations/106_documentary_governance_framework.md` were
  converted into a decision rights matrix and policies (`governance/`).

Object types and agents described in `docs/` but without an individual
specification document (the broader taxonomy in
`docs/runtime/304_agent_catalog.md`, and several object types in
`docs/schemas/034`) were **not** given operational contracts, to avoid
inventing behavior the source documents don't actually define. This is
tracked as `v1.2` work in `ROADMAP.md`, not silently skipped.

## Validation performed

1. **Front matter** — `scripts/check_front_matter.py`: 103/103 pass,
   unchanged from v1.0.0.
2. **Index consistency** — `scripts/generate_indexes.py` re-run; output
   diffed against the previous version. Found and fixed a generator bug
   (see "Findings" below); all indexes now regenerate cleanly.
3. **Metadata registry** — `metadata/build_registry.py` re-run;
   `metadata/registry.json` and `metadata/COVERAGE_REPORT.md` regenerated
   from current front matter, 0 documents missing required fields.
4. **Link integrity** — `quality/check_links.py`, a new checker written
   for this build, scanned 557 relative links across every `.md`,
   `.yaml`, and `.json` file in the repository.
5. **Orphan check** — same tool; every one of the 103 documents in
   `docs/<category>/` is referenced by at least one other file
   (its category index, the master index, a `depends_on`/`related`
   cross-reference, an agent contract's `doc_ref`, or a pipeline's
   `doc_ref`).
6. **Schema validity** — every file in `schemas/json/` parses as valid
   JSON and was exercised against the worked example in `examples/`.
7. **Cross-reference consistency** — every `agent:` value in every
   `pipelines/*.pipeline.yaml` file resolves to a registered agent in
   `agents/registry.json` (checked programmatically, see command log at
   the end of this report).
8. **Agent/registry consistency** — every file in `agents/*.agent.yaml`
   is listed in `agents/registry.json` and vice versa (checked
   programmatically).

## Findings

### Fixed: link-generation bug in `scripts/generate_indexes.py`

`docs/INDEX.md`, `docs/reference/TOPIC_INDEX.md`, and
`docs/reference/LEARNING_PATHS.md` were generated with links relative to
the **repository root** (e.g. `docs/core/000_project_charter.md`) even
though these three files live **inside** `docs/` and `docs/reference/`.
On GitHub, this resolved one directory level too deep and the links were
broken. This was a bug in the generator script, not in any document's
content — fixed in `scripts/generate_indexes.py` (three call sites) and
all three affected files regenerated. Verified: link check on these
files now passes. See `CHANGELOG.md` for detail.

### Accepted, not fixed: stray artifact references in one finalized document

`docs/appendix/400_institutional_methodology_pack.md` contains 3
references to `sandbox:/mnt/data/...` paths, left over from its original
generation. These are not navigational links (nothing else in the repo
links to or from them) and don't affect the document's substantive
content. Per this build's explicit constraint — "do not rewrite
finalized documents unless necessary" — these were left unedited and are
tracked in `quality/QUALITY_GATES.md` → "Known, accepted exceptions"
rather than silently fixed or silently ignored.

## What this layer is, and isn't

This is a **specification-grade operational scaffold**: every agent
contract, prompt, pipeline, and schema is real, internally consistent,
and validated against its source document — but there is no running
service behind it. No code in this repository calls an LLM API or
listens on the event bus topics declared in `runtime/runtime.config.yaml`.
Building that service is the natural next step (tracked as `v3` in
`ROADMAP.md`) and this layer is designed so that step is wiring against
existing contracts, not new design work.

## Command log (reproducible)

```bash
python3 tools/cli.py release      # regenerate indexes + registry, then check
python3 -c "import json,glob; [json.load(open(f)) for f in glob.glob('schemas/json/*.json')]"
python3 -c "import json,jsonschema; ..."   # example fixtures, see examples/README.md
```

All checks above are re-runnable at any time; none rely on manual,
un-reproducible verification.
