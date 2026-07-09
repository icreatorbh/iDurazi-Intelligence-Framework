# examples/

One worked example showing an object moving through the runtime layer
end to end: raw input → agent call → schema-validated output → pipeline
provenance record. Intended as a concrete reference when implementing a
real runtime against the contracts in `agents/`, `prompts/`,
`pipelines/`, and `schemas/`.

## `sample_interview_to_knowledge_object/`

Walks the first three stages of `pipelines/001_complete_interview_intelligence.pipeline.yaml`:

1. [`01_input_transcript.json`](sample_interview_to_knowledge_object/01_input_transcript.json) — a minimal `Transcript` input.
2. [`02_kea_output.json`](sample_interview_to_knowledge_object/02_kea_output.json) — the `KnowledgeObject` the Knowledge Extraction Agent (`KEA`) produces, validating against `schemas/json/knowledge_object.schema.json`.
3. [`03_era_output.json`](sample_interview_to_knowledge_object/03_era_output.json) — the `Entity` the Entity Resolution Agent (`ERA`) resolves from it, validating against `schemas/json/entity.schema.json`.
4. [`04_workflow_provenance.json`](sample_interview_to_knowledge_object/04_workflow_provenance.json) — the resulting `WorkflowProvenanceRecord`, validating against `schemas/json/workflow.schema.json`.

These are illustrative fixtures, not real interview data — every name,
quote, and ID is invented for demonstration.
