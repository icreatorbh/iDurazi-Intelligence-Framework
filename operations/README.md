# operations/

Step-by-step runbooks for operating this repository day to day. These are
distinct from `docs/operations/` (the 101–111 series), which are the
*design specifications* for orchestration, QA, and governance — the "why"
and "what." The runbooks here are the "how, concretely, right now,"
written for a human or on-call maintainer to follow directly.

| Runbook | Use when |
|---|---|
| [`runbooks/onboarding_new_agent.md`](runbooks/onboarding_new_agent.md) | Adding a new agent to `agents/` |
| [`runbooks/pipeline_execution_runbook.md`](runbooks/pipeline_execution_runbook.md) | Running one of `pipelines/*.pipeline.yaml` end to end |
| [`runbooks/release_runbook.md`](runbooks/release_runbook.md) | Cutting a new repository version |
| [`runbooks/incident_response.md`](runbooks/incident_response.md) | A pipeline run produced a bad or ungoverned output |
| [`runbooks/document_promotion_runbook.md`](runbooks/document_promotion_runbook.md) | Moving a document from DRAFT → REVIEW → FINAL |

Each runbook references the specification document that justifies its
steps, so the "how" never drifts from the "why" silently.
