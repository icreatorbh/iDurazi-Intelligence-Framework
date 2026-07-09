# Runbook: Incident Response

Use when a pipeline run produced a bad, ungoverned, or disputed output —
e.g. an agent returned `status: escalate`, a schema-valid but factually
wrong `KnowledgeObject` was discovered downstream, or a community member
disputes a `VerificationRecord`.

This runbook implements the escalation path referenced by every agent
contract's `failure_policy` and by
`docs/operations/106_documentary_governance_framework.md`.

## Triage

1. **Classify the incident:**
   - `schema_violation` — an agent's output failed validation. This
     should have been caught automatically; if it reached this stage,
     also file a `quality/` gate gap.
   - `low_confidence_escalation` — an agent legitimately couldn't reach a
     confident answer and escalated per its contract. Not a bug — this is
     the system working as designed.
   - `disputed_output` — a human (editorial, community, or subject-matter
     reviewer) disagrees with an otherwise valid, high-confidence output.
   - `fabrication` — an output contains a claim with no traceable
     provenance. This is the most serious category; treat as a contract
     violation, not a quality nit.

2. **Halt the affected pipeline run.** Do not let downstream stages
   consume a disputed or fabricated object. Mark the
   `WorkflowProvenanceRecord` stage `status: failed` or `escalated`.

## Resolution by category

| Category | Resolution |
|---|---|
| `schema_violation` | Fix the agent prompt or contract; re-run the single stage, not the whole pipeline. Add a regression case to `quality/`. |
| `low_confidence_escalation` | Route to the human checkpoint role defined for that pipeline stage. Their decision (approve / correct / reject) is appended to the provenance record. |
| `disputed_output` | Route to Community Verification Agent (CVA) / Historical Verification Agent (HVA) per `docs/runtime/315_community_verification_agent.md` and `314_historical_verification_agent.md`. Do not silently overwrite — preserve both positions per the neutrality rule in `prompts/system/BASE_SYSTEM_PROMPT.md`. |
| `fabrication` | Immediately quarantine the object (do not delete — mark `status: DISPUTED` with a note). Escalate to a maintainer. Review the producing agent's recent outputs for the same pattern. |

## Post-incident

- Log the incident, resolution, and any contract/prompt changes in
  `CHANGELOG.md`.
- If the root cause was a gap in a quality gate, add the gate to
  `quality/QUALITY_GATES.md` before closing the incident.
