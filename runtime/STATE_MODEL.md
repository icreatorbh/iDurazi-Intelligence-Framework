# Runtime State Model

Three distinct state machines operate in IIF. They're easy to conflate
because they all use words like "status" — this document is the single
place that disambiguates them.

## 1. Document lifecycle state (design-time)

Governs a `.md` file in `docs/`. Defined by
[`DOCUMENT_LIFECYCLE.md`](../DOCUMENT_LIFECYCLE.md) and enforced by
`front matter.status` (`scripts/check_front_matter.py`).

```mermaid
stateDiagram-v2
    [*] --> DRAFT
    DRAFT --> REVIEW
    REVIEW --> FINAL
    REVIEW --> DRAFT: changes requested
    FINAL --> DEPRECATED
    DEPRECATED --> [*]
```

All 103 documents in this repository are currently `FINAL`.

## 2. Pipeline run state (execution-time)

Governs one run of a `pipelines/*.pipeline.yaml` file, tracked in a
`WorkflowProvenanceRecord` (`schemas/json/workflow.schema.json`).

```mermaid
stateDiagram-v2
    [*] --> RUNNING
    RUNNING --> STAGE_COMPLETED: stage finishes cleanly
    STAGE_COMPLETED --> RUNNING: next stage starts
    RUNNING --> AWAITING_CHECKPOINT: stage has human_checkpoint: true
    AWAITING_CHECKPOINT --> RUNNING: approved
    AWAITING_CHECKPOINT --> HELD: timeout (see runtime.config.yaml)
    RUNNING --> ESCALATED: agent returns status: escalate
    RUNNING --> FAILED: schema violation / hard error
    RUNNING --> COMPLETED: all stages done
    COMPLETED --> [*]
    FAILED --> [*]
    HELD --> [*]
```

## 3. Agent output state (per-call)

Governs a single agent response, per the envelope in
`schemas/json/prompt_protocol.schema.json`.

```mermaid
stateDiagram-v2
    [*] --> ok: output validates against schema, confidence acceptable
    [*] --> escalate: low confidence / missing input / ambiguity
    [*] --> out_of_scope: request belongs to a different agent
    ok --> [*]
    escalate --> [*]: routed to pipeline AWAITING_CHECKPOINT
    out_of_scope --> [*]: routed to correct agent
```

These three state machines compose: a pipeline run (#2) invokes a
sequence of agent calls, each producing an output state (#3), while every
object involved traces back to `docs/` at a fixed document lifecycle
state (#1) — normally `FINAL`, since only finalized specifications back
production agent contracts.
