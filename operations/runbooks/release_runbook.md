# Runbook: Cutting a Release

Use when preparing a new tagged version of this repository, per
`VERSIONING.md` and `RELEASE_PROCESS.md`.

## Steps

1. **Regenerate all derived artifacts** — nothing generated should be
   hand-edited directly:
   ```bash
   python3 scripts/generate_indexes.py
   python3 scripts/check_front_matter.py
   python3 metadata/build_registry.py
   ```
2. **Run the full quality gate suite.** See `quality/QUALITY_GATES.md`.
   All gates must pass; a release does not proceed on a failing gate
   without an explicit, logged maintainer override (see
   `governance/policies/change_control_policy.md`).
3. **Diff the metadata registry** (`metadata/registry.json`) against the
   previous release to confirm the document count and category
   distribution changed only as expected.
4. **Update `CHANGELOG.md`** with every added/changed/deprecated
   document, agent, prompt, pipeline, or schema — not just documents, now
   that the runtime layer exists.
5. **Bump the repository version** in `VERSIONING.md` per semver:
   - MAJOR: schema-breaking changes in `schemas/json/`, structural
     reorganization, or agent contract removal.
   - MINOR: new agents, prompts, pipelines, schemas, or documents.
   - PATCH: corrections that don't change behavior or meaning.
6. **Produce the release QA report** — see
   `quality/reports/` for the automated portion; append manual
   verification notes.
7. **Tag the release** and archive the repository as a ZIP per the
   original build instructions in `iDurazi_Framework_Runtime_Builder.md`.
