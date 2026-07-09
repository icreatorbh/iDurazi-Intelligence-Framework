# agents/

Operational agent contracts — the loadable, machine-readable counterpart to
the narrative agent specifications in `docs/runtime/` (306–316) and the
contract structure defined by `docs/operations/101_agent_contract_specification.md`.

Each `<id>_<code>.agent.yaml` file declares one agent's identity, mission,
inputs/outputs, pipeline position, constraints, and failure policy in a
form a runtime or orchestrator can parse directly, instead of extracting it
by hand from prose. **The source `.md` document is still the authority** on
edge cases, philosophy, and worked examples — these YAML files are a
derived operational summary, not a replacement.

## Registered agents

| Code | Name | Domain | Source doc |
|---|---|---|---|
| KEA | Knowledge Extraction Agent | Knowledge Agents | [306](../docs/runtime/306_knowledge_extraction_agent.md) |
| ERA | Entity Resolution Agent | Verification Agents | [307](../docs/runtime/307_entity_resolution_agent.md) |
| REA | Relationship Extraction Agent | Knowledge Agents | [308](../docs/runtime/308_relationship_extraction_agent.md) |
| TEA | Timeline Extraction Agent | Knowledge Agents | [309](../docs/runtime/309_timeline_extraction_agent.md) |
| SDA | Story Discovery Agent | Story Intelligence Agents | [310](../docs/runtime/310_story_discovery_agent.md) |
| EVA | Evidence Verification Agent | Verification Agents | [312](../docs/runtime/312_evidence_verification_agent.md) |
| SRA | Source Reliability Agent | Verification Agents | [313](../docs/runtime/313_source_reliability_agent.md) |
| HVA | Historical Verification Agent | Verification Agents | [314](../docs/runtime/314_historical_verification_agent.md) |
| CVA | Community Verification Agent | Verification Agents | [315](../docs/runtime/315_community_verification_agent.md) |
| IVA | Identity Verification Agent | Verification Agents | [316](../docs/runtime/316_identity_verification_agent.md) |

`registry.json` is the same table in machine-readable form, including each
agent's upstream/downstream neighbors in the default pipeline (see
`pipelines/` for how they're composed end to end).

## Scope note

`docs/runtime/304_agent_catalog.md` describes a broader agent taxonomy
(capture, archive, publishing, community, analytics, governance, and
system agents) beyond the 10 above. Only the agents with a dedicated
specification document (306–316) have operational contracts here, since a
contract generated without a source specification would be invented rather
than derived. Extending coverage to the rest of the catalog is tracked as
follow-up work — see `ROADMAP.md`.

## Adding a new agent contract

1. Write (or locate) the narrative specification in `docs/runtime/`.
2. Add an entry to `agents/registry.json` and a matching `<id>_<code>.agent.yaml`
   following the structure in `docs/operations/101_agent_contract_specification.md`.
3. Add a corresponding prompt template in `prompts/`.
4. Reference the agent from any `pipelines/*.yaml` stage that uses it.
5. Run `python3 metadata/build_registry.py` and `python3 scripts/generate_indexes.py` if the source doc changed.
