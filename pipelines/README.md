# pipelines/

Operational pipeline definitions — one YAML file per Workflow Template in
[`docs/operations/102_workflow_template_library.md`](../docs/operations/102_workflow_template_library.md),
composed from the agents registered in `agents/`.

| File | Workflow | Trigger |
|---|---|---|
| `001_complete_interview_intelligence.pipeline.yaml` | Complete Interview Intelligence | interview imported |
| `002_archive_intelligence.pipeline.yaml` | Archive Intelligence | archive material imported |
| `003_lexicon_discovery.pipeline.yaml` | Lexicon Discovery | knowledge object created |
| `004_story_production.pipeline.yaml` | Story Production | story candidate approved |
| `005_community_knowledge_collection.pipeline.yaml` | Community Knowledge Collection | community submission received |

## Reading a pipeline file

Each `stages` entry names an `agent` (matching `agents/registry.json`
`agent_id`), or `null` where the step is outside the agent layer (human
action, external service, or an engine from `docs/engines/` that doesn't
yet have an operational agent contract — see the scope note in
`agents/README.md`). `human_checkpoint: true` marks a stage that must
pause for manual approval, per Architecture Decision 105 in
`docs/operations/102_workflow_template_library.md` ("not every workflow
should be fully automatic").

## Composability

Per Architecture Decision 104 in the same document, these are meant to be
composed rather than duplicated — e.g. Story Production (004) consumes
the output of Complete Interview Intelligence (001) rather than
re-running extraction. Orchestration of that composition is the
responsibility of the Runtime Orchestration Engine
(`docs/runtime/325_runtime_orchestration_engine.md`); these files declare
*what* each pipeline does, not the scheduler that runs them.

## Provenance

Per Architecture Decision 106, every pipeline run should produce a
provenance record (`WorkflowID`, stage timestamps, agent versions used,
human-checkpoint decisions). That record's shape is defined by
`schemas/json/workflow.schema.json`.
