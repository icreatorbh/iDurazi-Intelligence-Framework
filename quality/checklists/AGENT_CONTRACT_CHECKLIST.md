# Checklist: Agent Contract Review

Use before merging a new or changed `agents/*.agent.yaml`.

- [ ] `agent_id` matches the abbreviation used in `docs/runtime/304_agent_catalog.md` (or is a deliberate, documented new addition)
- [ ] `doc_ref` points to a `FINAL` document in `docs/runtime/`
- [ ] `mission` states exactly one responsibility (no "X and Y" missions — see `docs/operations/101_agent_contract_specification.md`, "Mission: Defines one responsibility only")
- [ ] Every entry in `inputs` maps to an object type in `docs/schemas/034_unified_object_specification.md` or another agent's `outputs`
- [ ] Every entry in `outputs` has a corresponding file in `schemas/json/` (or an explicit note that none exists yet, with a follow-up filed)
- [ ] `pipeline_position.upstream` / `downstream` match the agent's actual position in every `pipelines/*.pipeline.yaml` stage list that references it
- [ ] `constraints` includes, at minimum: schema rejection, no-fabrication, provenance requirement
- [ ] `failure_policy` defines behavior for at least: low confidence, schema violation, missing dependency
- [ ] A matching `prompts/<id>_<code>.prompt.md` exists and references this contract file
- [ ] `agents/registry.json` includes this agent with the correct `file`, `upstream`, `downstream`
- [ ] `agents/README.md`'s registered-agents table is updated
- [ ] `python3 metadata/build_registry.py` and `python3 quality/check_links.py` both run clean after the change
