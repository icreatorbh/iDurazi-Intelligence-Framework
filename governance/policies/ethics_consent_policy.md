---
id: GOV-004
title: "Ethics and Consent Policy"
category: operations
status: FINAL
version: 1.0.0
owner: "iDurazi Core Team"
depends_on:
  - docs/methodology/217_documentary_community_collaboration_methodology.md
  - docs/core/001_system_constitution.md
related: []
last_updated: "2026-07-09"
---

# Ethics and Consent Policy

Operational rules governing consent, identity protection, and sensitive
material as knowledge objects move through the agent pipeline. Grounded
in the "Sensitive Contributions" section of
[`docs/methodology/217_documentary_community_collaboration_methodology.md`](../../docs/methodology/217_documentary_community_collaboration_methodology.md),
which requires Restricted Review, Private Storage, Consent Review,
Delayed Publication, or Ethics Approval for some contributions.

## Rules

1. **AI never decides community truth, and never decides consent.**
   Per `docs/methodology/217`: agents may cluster, deduplicate, and
   summarize community contributions, but a consent or sensitivity
   determination is always a human decision, routed via
   `policies/escalation_policy.md`.
2. **Sensitive-material flag propagates, it does not disappear.**
   If any upstream object (an interview segment, an archive item, a
   community submission) is marked sensitive/restricted, every
   downstream `KnowledgeObject`, `Entity`, or `Relationship` derived from
   it inherits a `visibility: restricted` value (per the `Visibility`
   field in the Universal Object Structure,
   `docs/schemas/034_unified_object_specification.md`) until a human
   explicitly clears it.
3. **Identity Verification (`IVA`) does not imply publication consent.**
   Confirming *who someone is* is a separate decision from *whether their
   material may be published*. Pipeline stage `identity_verification`
   never auto-advances to a publishing pipeline (WTL-004) without a
   separate, logged consent decision.
4. **Living individuals get stricter defaults than historical/deceased
   subjects.** Where an entity's status with respect to being living is
   unknown, treat it as living for consent purposes until confirmed
   otherwise.
5. **Delayed publication is a valid, first-class pipeline state**, not a
   failure. A `WorkflowProvenanceRecord` may remain `AWAITING_CHECKPOINT`
   indefinitely for consent reasons without being treated as stuck or
   escalated for cleanup.

## Scope note

This policy covers the operational agent pipeline only. Broader ethical
and institutional review processes (IRB-style approval, community ethics
boards) are outside this repository's scope and are referenced, not
re-implemented, here — see `docs/methodology/217` for the full
methodology.
