---
id: GOV-003
title: "Escalation Policy"
category: operations
status: FINAL
version: 1.0.0
owner: "iDurazi Core Team"
depends_on:
  - docs/operations/106_documentary_governance_framework.md
  - runtime/runtime.config.yaml
related: []
last_updated: "2026-07-09"
---

# Escalation Policy

How an agent escalation or a disputed output is routed to a human, and by
when. Implements the "Conflict Resolution" and "Approval Workflow"
sections of `docs/operations/106_documentary_governance_framework.md` at
the operational level.

## Triggers

An escalation occurs when:

1. An agent returns `{"status": "escalate", "reason": "..."}` per
   `schemas/json/prompt_protocol.schema.json`.
2. A pipeline stage is marked `human_checkpoint: true`
   (`pipelines/*.pipeline.yaml`).
3. Conflicting evidence is found by a verification agent (`HVA`, `SRA`,
   `EVA`) for the same claim.
4. A community member disputes a published or pending output.

## Routing

| Escalation source | Routed to | Timeout |
|---|---|---|
| `KEA`/`ERA`/`REA`/`TEA` low confidence | Researcher or Archivist role | 72h (`runtime.config.yaml` default) |
| `EVA`/`SRA` evidence/source dispute | Historian role | 72h |
| `HVA` historical claim conflict | Historian + Editor (per Approval Matrix, "Optional" committee) | 72h |
| `CVA` community contribution dispute | Community Reviewer | 72h |
| `IVA` identity verification failure | Institution Administrator | 72h |
| Pipeline-level schema/system failure | System Administrator | Immediate (see `operations/runbooks/incident_response.md`) |

## On timeout

Per `runtime/runtime.config.yaml`, `on_checkpoint_timeout: hold_pipeline`
— an unaddressed escalation **never auto-approves**. It holds the
pipeline run in `AWAITING_CHECKPOINT` / `HELD` state
(`runtime/STATE_MODEL.md` §2) until a human acts, is re-routed, or the
run is explicitly cancelled by a maintainer.

## Audit trail

Every escalation and its resolution must be recorded in the relevant
`WorkflowProvenanceRecord` (`schemas/json/workflow.schema.json`), which
constitutes the Audit Log required by the Approval Workflow in
`docs/operations/106_documentary_governance_framework.md`.
