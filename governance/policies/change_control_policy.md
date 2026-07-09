---
id: GOV-002
title: "Change Control Policy"
category: operations
status: FINAL
version: 1.0.0
owner: "iDurazi Core Team"
depends_on:
  - GOVERNANCE.md
  - docs/operations/106_documentary_governance_framework.md
related: []
last_updated: "2026-07-09"
---

# Change Control Policy

What requires review before merging, by change type. Extends
`GOVERNANCE.md`'s "Decision-making" section to the runtime layer
(`agents/`, `prompts/`, `pipelines/`, `schemas/`).

| Change | Review requirement |
|---|---|
| Typo, broken link, index regeneration | Single maintainer approval |
| New document in `docs/` | ≥1 maintainer review, checked against `docs/core/001_system_constitution.md` |
| New/changed `agents/*.agent.yaml` | ≥1 maintainer review; must trace to a `FINAL` document in `docs/runtime/` |
| New/changed `prompts/*.prompt.md` | ≥1 maintainer review; must keep sync with the agent contract it implements |
| New/changed `pipelines/*.pipeline.yaml` | ≥1 maintainer review; human-checkpoint stages may not be removed without governance sign-off (see `decision_rights_matrix.md`) |
| New/changed `schemas/json/*.schema.json` | ≥1 maintainer review; breaking changes (removing/renaming a required field) require a MAJOR version bump per `VERSIONING.md` and committee-level review per the Approval Matrix |
| Change that would contradict a `FINAL` core or architecture document | Explicit maintainer consensus, logged rationale in `CHANGELOG.md` |
| Emergency incident fix (see `operations/runbooks/incident_response.md`) | May merge with single maintainer approval; retroactive full review within 5 business days |

## Principle

A change to the operational layer (agent contract, prompt, pipeline,
schema) is a change to a *contract*, not just code — it changes what the
system promises to do. It gets the same review discipline as a document
promotion, not a lighter one, because the operational layer is what
actually runs.
