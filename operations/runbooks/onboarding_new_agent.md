# Runbook: Onboarding a New Agent

Use when adding a new AI agent to the framework — e.g. extending coverage
from the taxonomy in `docs/runtime/304_agent_catalog.md` beyond the 10
agents currently registered in `agents/`.

## Prerequisites

- A narrative specification for the agent exists (or is being written) in
  `docs/runtime/`, following the structure in
  `docs/operations/101_agent_contract_specification.md`.
- The specification's `status` front matter is `FINAL`. Do not build an
  operational contract against a `DRAFT` specification — see
  `governance/policies/change_control_policy.md`.

## Steps

1. **Write or confirm the specification document.**
   Follow `templates/DOCUMENT_TEMPLATE.md`. It must define Mission,
   Responsibilities, Capabilities, Inputs, Outputs, Constraints, and
   Failure Policy per the Agent Contract Specification.
2. **Add the document to the manifest and regenerate indexes.**
   ```bash
   # edit scripts/manifest.json to add the new document entry
   python3 scripts/generate_indexes.py
   python3 scripts/check_front_matter.py
   ```
3. **Create the operational contract.**
   Add `agents/<id>_<code>.agent.yaml` following the structure of an
   existing contract (e.g. `agents/306_kea.agent.yaml`). Register it in
   `agents/registry.json`, including its `upstream`/`downstream`
   neighbors.
4. **Create the prompt implementation.**
   Add `prompts/<id>_<code>.prompt.md` using `templates/PROMPT_TEMPLATE.md`.
   It must reference the base system prompt
   (`prompts/system/BASE_SYSTEM_PROMPT.md`) and declare input/output
   contracts matching the agent's schema.
5. **Add or reuse JSON Schemas.**
   If the agent produces a new object type, add
   `schemas/json/<type>.schema.json` per `schemas/README.md`. If it
   reuses an existing object type, no new schema is needed.
6. **Wire it into a pipeline.**
   Add a `stage` entry to the relevant `pipelines/*.pipeline.yaml`,
   setting `agent: <code>` and updating neighboring stages'
   `pipeline_position`.
7. **Regenerate the metadata registry.**
   ```bash
   python3 metadata/build_registry.py
   ```
8. **Run the quality gates.**
   See `quality/QUALITY_GATES.md`. All gates must pass before the new
   agent is considered `ACTIVE`.
9. **Update `agents/README.md`'s registered-agents table and
   `CHANGELOG.md`.**

## Rollback

If the agent needs to be withdrawn, set its `status` to `DEPRECATED` in
`agents/<id>_<code>.agent.yaml` (do not delete the file — see
`VERSIONING.md`), remove it from any `pipelines/*.pipeline.yaml` stage
list, and note the reason in `CHANGELOG.md`.
