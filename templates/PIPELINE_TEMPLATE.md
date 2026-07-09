---
id: NNN
title: "Pipeline: Name"
category: operations
status: DRAFT
version: 1.0.0
owner: ""
depends_on:
  - docs/operations/104_orchestration_engine.md
related: []
last_updated: "YYYY-MM-DD"
---

# Pipeline — Name

## Trigger

What starts this pipeline (event, schedule, manual).

## Stages

```mermaid
flowchart LR
    A[Stage 1] --> B[Stage 2] --> C[Stage 3]
```

| Stage | Engine/Agent | Input object | Output object |
|---|---|---|---|
|  |  |  |  |

## Failure handling

What happens when a stage fails or an agent returns low confidence — per
`docs/operations/105_quality_assurance_framework.md`.

## Owning workflow

Which entry in `docs/operations/102_workflow_template_library.md` this
pipeline implements.
