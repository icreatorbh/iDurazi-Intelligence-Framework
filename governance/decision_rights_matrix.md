---
id: GOV-001
title: "Decision Rights Matrix"
category: operations
status: FINAL
version: 1.0.0
owner: "iDurazi Core Team"
depends_on:
  - docs/operations/106_documentary_governance_framework.md
related: []
last_updated: "2026-07-09"
---

# Decision Rights Matrix

Operational restatement of the Approval Matrix in
[`docs/operations/106_documentary_governance_framework.md`](../docs/operations/106_documentary_governance_framework.md)
("Governance Roles" and "Approval Matrix"), extended to cover the agents
and pipelines added in this runtime layer. Where this table and the
source document disagree, the source document governs.

## Roles (from the Documentary Governance Framework)

Researcher, Archivist, Editor, Producer, Historian, Lexicon Reviewer,
Community Reviewer, Institution Administrator, System Administrator.
Repository-level roles (Maintainer, Contributor, Document Owner) are
defined separately in [`GOVERNANCE.md`](../GOVERNANCE.md).

## Approval matrix

| Action | AI (agent) | Human | Committee |
|---|---|---|---|
| Extract Entity (`ERA`) | ✅ | Optional | ❌ |
| Extract Relationship (`REA`) | ✅ | Optional | ❌ |
| Extract Timeline Event (`TEA`) | ✅ | Optional | ❌ |
| Merge verified entities | ❌ | ✅ | Optional |
| Approve Knowledge Object | Candidate (`KEA`) | ✅ | Optional |
| Delete Knowledge Object | ❌ | ✅ | ✅ |
| Historical claim (`HVA` output) | Candidate | ✅ | Optional |
| Community contribution (`CVA` output) | Candidate | ✅ | Optional (Community Reviewer) |
| Identity verification (`IVA` output) | Candidate | ✅ | Optional |
| Publish story package (WTL-004) | ❌ | ✅ | ✅ |
| New/changed agent contract (`agents/*.agent.yaml`) | ❌ | ✅ (maintainer) | Optional |
| New/changed JSON schema (`schemas/json/`) | ❌ | ✅ (maintainer) | ✅ (breaking changes only) |

## Reading this table

- **AI = ✅** means the agent may produce the object autonomously; it
  still carries a confidence score and provenance, and remains subject to
  downstream verification agents.
- **AI = Candidate** means the agent's output is a proposal, not a
  finalized fact — it must pass through a verification agent
  (`HVA`/`CVA`/`IVA`) or human approval before being treated as
  institutional knowledge.
- **Human = ✅** is a hard requirement, matching `human_checkpoint: true`
  stages in `pipelines/*.pipeline.yaml`. A pipeline must not skip this
  step even under time pressure — see
  `policies/escalation_policy.md`.
- **Committee = ✅** requires the review process described in
  `docs/operations/106_documentary_governance_framework.md`
  ("Approval Workflow": Proposal → Evidence Review → Historical Review →
  Community Review (optional) → Approval → Audit Log).
