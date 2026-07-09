# governance/

Policy artifacts that operationalize the two existing governance
documents:

- [`GOVERNANCE.md`](../GOVERNANCE.md) — repository-level governance
  (roles, decision-making, merge authority).
- [`docs/operations/106_documentary_governance_framework.md`](../docs/operations/106_documentary_governance_framework.md) —
  the authoritative documentary-methodology governance framework
  (editorial standards, verification authority, community collaboration).

Where those two describe governance in prose, the files here are the
checkable policies a runtime or reviewer applies directly.

| File | Covers |
|---|---|
| [`decision_rights_matrix.md`](decision_rights_matrix.md) | Who/what can approve each type of decision (document promotion, agent contract change, human-checkpoint override, dispute resolution). |
| [`policies/change_control_policy.md`](policies/change_control_policy.md) | What requires review before merging, by change type. |
| [`policies/escalation_policy.md`](policies/escalation_policy.md) | How an agent escalation or a disputed output gets routed to a human, and by when. |
| [`policies/ethics_consent_policy.md`](policies/ethics_consent_policy.md) | Rules governing consent, identity protection, and sensitive-content handling in extracted knowledge objects. |

If a policy here ever conflicts with `docs/operations/106` or
`docs/core/001_system_constitution.md`, those documents take precedence —
these are operational summaries, not a new source of authority.
