# Runbook: Executing a Pipeline

Use when running one of `pipelines/*.pipeline.yaml` — e.g. processing a
newly imported interview through WTL-001 (Complete Interview
Intelligence).

## Steps

1. **Validate the trigger input** against its schema in `schemas/json/`
   before starting. Do not start a pipeline on unvalidated input — every
   agent contract's `constraints` require rejecting non-conforming input,
   and doing that validation once up front avoids each agent rejecting it
   independently mid-run.
2. **Open a `WorkflowProvenanceRecord`**
   (`schemas/json/workflow.schema.json`) with a new `workflowId` and the
   `pipelineId` from the pipeline file (e.g. `WTL-001`).
3. **Walk `stages` in order.** For each stage:
   - If `agent` is set, invoke that agent's prompt
     (`prompts/<id>_<code>.prompt.md`) with the base system prompt
     prepended, using the current accumulated object state as input.
   - Validate the response against `schemas/json/prompt_protocol.schema.json`,
     then against the agent's specific output schema.
   - Record `stage`, timestamps, agent contract version, and `status` in
     the provenance record.
   - If `human_checkpoint: true`, stop and route to the reviewer named in
     the relevant `docs/operations/106_documentary_governance_framework.md`
     role, per `runtime/runtime.config.yaml`'s
     `human_checkpoint_default_timeout_hours`.
4. **On any agent `status: escalate` or `status: out_of_scope`**, follow
   `operations/runbooks/incident_response.md` rather than retrying
   silently.
5. **On successful completion**, mark the provenance record `COMPLETED`
   and persist all produced objects (`Entity`, `Relationship`,
   `KnowledgeObject`, `TimelineEvent`, etc.) to institutional memory per
   `runtime/runtime.config.yaml`'s `memory` section.
6. **Emit the corresponding event-bus topic** listed in
   `runtime/runtime.config.yaml` (e.g. `knowledge_object.created`) so
   downstream pipelines (e.g. WTL-003 Lexicon Discovery) can trigger.

## Reference

State transitions for a pipeline run are formalized in
`runtime/STATE_MODEL.md` (§2, "Pipeline run state").
