# schemas/

Executable JSON Schemas (Draft-07), the operational counterpart to the
prose specifications in [`docs/schemas/`](../docs/schemas/). Agents,
prompts, and pipelines validate objects against these files rather than
against the narrative documents.

| File | Derived from |
|---|---|
| [`json/entity.schema.json`](json/entity.schema.json) | `docs/schemas/035_entity_specification.md` |
| [`json/relationship.schema.json`](json/relationship.schema.json) | `docs/schemas/036_relationship_specification.md` |
| [`json/knowledge_object.schema.json`](json/knowledge_object.schema.json) | `docs/schemas/037_knowledge_object_specification.md` |
| [`json/event.schema.json`](json/event.schema.json) | `docs/schemas/038_event_specification.md` |
| [`json/agent.schema.json`](json/agent.schema.json) | `docs/schemas/042_ai_agent_specification.md`, `docs/operations/101_agent_contract_specification.md` |
| [`json/prompt_protocol.schema.json`](json/prompt_protocol.schema.json) | `docs/schemas/043_prompt_protocol_specification.md` |
| [`json/workflow.schema.json`](json/workflow.schema.json) | `docs/operations/102_workflow_template_library.md` (Architecture Decision 106) |

## Scope

`docs/schemas/034_unified_object_specification.md` defines more object
types than are schematized here (Story, Claim, Evidence, Archive, Quote,
Lexicon, ResearchTask, and others). Only the object types actually
produced by a registered agent (`agents/`) have a schema file today, so
that every schema traces to a concrete producer. Extending coverage to
the remaining object types is tracked in `ROADMAP.md`; add the schema
file, then wire it into the relevant agent contract's `outputs`.

## Validating

```bash
pip install jsonschema --break-system-packages
python3 -c "
import json, jsonschema
schema = json.load(open('schemas/json/entity.schema.json'))
obj = {'entityId': 'e1', 'entityType': 'Person', 'canonicalName': 'Example',
       'confidence': 0.9, 'provenance': [{'sourceRef': 'interview-001#00:12:03'}]}
jsonschema.validate(obj, schema)
print('valid')
"
```

## Relationship to `docs/schemas/`

`docs/schemas/*.md` remain the authoritative, human-readable
specifications — including philosophy, edge cases, and the full field
taxonomy. These `.json` files are a deliberately narrower, machine-checkable
subset: the fields an agent must populate to be considered
schema-conformant per its contract's `quality_requirements`. If the two
disagree, the markdown spec wins and the schema should be corrected to
match.
