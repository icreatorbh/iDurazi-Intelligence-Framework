# Command Coverage Report

## Pipeline coverage

5 of 5 pipelines in `pipelines/*.pipeline.yaml` have exactly one
corresponding command:

| Pipeline | ID | Command |
|---|---|---|
| `001_complete_interview_intelligence.pipeline.yaml` | WTL-001 | `new_interview` |
| `002_archive_intelligence.pipeline.yaml` | WTL-002 | `import_archive` |
| `003_lexicon_discovery.pipeline.yaml` | WTL-003 | `discover_lexicon` |
| `004_story_production.pipeline.yaml` | WTL-004 | `produce_story` |
| `005_community_knowledge_collection.pipeline.yaml` | WTL-005 | `submit_community_knowledge` |

**Coverage: 100% (5/5).**

## Agent coverage

10 of 10 agents in `agents/registry.json` appear in at least one
command's `agent_chain`:

| Agent | Appears in |
|---|---|
| KEA | `new_interview` (primary), `import_archive` (primary), `discover_lexicon` (primary) |
| ERA | `new_interview`, `import_archive` |
| REA | `new_interview` |
| TEA | `new_interview` |
| SDA | `new_interview`, `produce_story` (primary) |
| EVA | `new_interview`, `import_archive` |
| SRA | `new_interview`, `import_archive` |
| HVA | `new_interview`, `import_archive`, `produce_story` |
| CVA | `discover_lexicon`, `submit_community_knowledge` (primary) |
| IVA | `new_interview`, `submit_community_knowledge` |

**Coverage: 100% (10/10).** No agent is orphaned; none is invoked
outside a pipeline stage it's actually assigned to in the source
pipeline file.

## Engine coverage (informational, not a gap)

`runtime/engine_registry.json` declares 13 engines; `docs/engines/`
narratively describes 24 (006–032, with some gaps in numbering). Only
the engines with a dedicated agent contract (306–316, i.e. the 10
agents above) are reachable through this operational layer's commands.
This is not a coverage gap in the OCL — it mirrors the base framework's
own documented scope boundary (`agents/README.md` → "Scope note"): only
agents with a dedicated specification document have operational
contracts, and extending coverage is tracked in the base framework's
own `ROADMAP.md`, not something this layer should paper over by
inventing contracts.

## Schema coverage

All 7 files in `schemas/json/` are referenced by at least one command:

- `knowledge_object.schema.json` — `new_interview`, `import_archive`, `discover_lexicon`
- `entity.schema.json` — `new_interview`, `import_archive`, `submit_community_knowledge`
- `relationship.schema.json` — `new_interview`
- `event.schema.json` — `new_interview`
- `agent.schema.json` — referenced transitively via every `agent_chain` (agents validate against it, not commands directly)
- `workflow.schema.json` — referenced transitively via every pipeline run (`WorkflowProvenanceRecord`, per `runtime/STATE_MODEL.md`)
- `prompt_protocol.schema.json` — referenced transitively via every agent call's response envelope

**Coverage: 100% (7/7), 4 directly referenced by commands, 3 referenced transitively through the agent/pipeline layer they wrap.**

## Requested-but-not-implemented commands

6 commands named in the build brief's own Phase 2 example list were
evaluated and rejected for lack of backing implementation:

| Requested | Reason not registered | Tracked in |
|---|---|---|
| `create_reel` | No agent contract for graphics/lower-third engines (019–021) | `FUTURE_COMMANDS.md` |
| `publish_episode` | No agent contract for publishing (029) | `FUTURE_COMMANDS.md` |
| `archive_search` | No query/search agent or schema | `FUTURE_COMMANDS.md` |
| `verify_fact` | EVA/SRA/HVA exist but only as pipeline-internal stages, no standalone contract | `FUTURE_COMMANDS.md` |
| `build_timeline` | TEA exists but only as a pipeline-internal stage, no standalone contract | `FUTURE_COMMANDS.md` |
| `generate_questions` | No agent contract for question generation | `FUTURE_COMMANDS.md` |

`validate_story` and `community_submission` from the same example list
were effectively covered: `submit_community_knowledge` implements the
`community_submission` example, and story verification is covered
within `new_interview` (SDA + HVA stages) and `produce_story` rather
than needing a separate `validate_story` command.

## Orphan check

Ran automated cross-validation (see Framework Readiness Report):
- No command references an agent, pipeline, or schema that doesn't exist.
- No router route or trigger points to an unregistered command.
- No registered command lacks a router route or trigger entry.

**Result: zero orphans.**
