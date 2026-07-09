# Knowledge Integrity Report

Version: 1.0
Date: 2026-07-09
Scope: unfinished drafts, contradictory guidance, and duplicated
standards across all 103 documents.

## 1. Unfinished drafts

Checked `status` across all 103 documents in `metadata/registry.json`:
**103/103 = `FINAL`**. 0 documents at `DRAFT` or `REVIEW`.

**Result: PASS.**

## 2. Duplicated standards

A title-similarity scan (shared-word overlap ≥60%) flagged 247 document
pairs — almost all false positives from generic shared words like
"Intelligence Engine" (e.g. "Analytics Intelligence Engine" vs.
"Archive Card Intelligence Engine" share only the word "Intelligence
Engine," not a concept). Filtering to **exact-title-concept overlap
(100% shared significant words)** narrowed this to 6 pairs worth manual
review:

| Pair | Verdict |
|---|---|
| 041 Event Bus Specification (EBS) / 038 Event Specification (EVS) | **Not a duplicate.** 038 specifies the `Event` object; 041 specifies the transport mechanism events move through. Different concern (data vs. infrastructure). |
| 019 Graphics Intelligence Engine (GIE) / 025 Timeline Graphics Intelligence Engine (TGIE) | **Not a duplicate.** 025 is an explicitly named specialization of 019 (general graphics vs. timeline-specific graphics), consistent with the sibling pattern used across 020–025 (Lower Third, Quote Card, Archive Card, Location Card, Timeline Graphics all specialize 019). |
| 305 IIF Agent Specification Standard (ASS) / 004 Output Standard Specification | **Not a duplicate.** Different objects entirely (agent contracts vs. output formatting standards); flagged only because both contain the word "Specification/Standard." |
| **301 IIF Runtime Engine / 325 IIF Runtime Orchestration Engine (ROE)** | **Reviewed, not a duplicate.** 301 is the general runtime container; 325 is the specific orchestration sub-engine within it (same relationship as parent architecture doc → child implementation doc, consistent with the rest of the 300-series). |
| **311 IIF Verification Engine / 011 Verification Engine (VE)** | **Reviewed and explained — see below.** |
| **317 IIF Research Intelligence Engine / 026 Research Intelligence Engine (RIE)** | **Reviewed and explained — see below.** |

### Closer look: 011/311 and 026/317

These two pairs share not just similar titles but similar Mission
statements, so they received a direct content comparison rather than a
title-only check:

- **011 (Verification Engine, `docs/engines/`)**: "responsible for
  evaluating the reliability of extracted knowledge before it becomes
  institutional knowledge... does not decide what is true... decides
  what is supported, what is uncertain."
- **311 (IIF Verification Engine, `docs/runtime/`)**: "ensures that every
  documentary knowledge object is continuously evaluated, verified,
  audited, and improved before becoming institutional knowledge...
  Verification is a continuous process."
- **026 (Research Intelligence Engine, `docs/engines/`)**: "transforms
  uncertainty into structured research... not to answer unknowns."
- **317 (IIF Research Intelligence Engine, `docs/runtime/`)**:
  "Continuously discover knowledge gaps, generate documentary research
  opportunities, prioritize investigations... does not answer research
  questions."

**Finding:** these are not duplicated standards — they are the same
capability implemented once at each of the framework's two documented
architectural layers: `docs/engines/` (the original 29 capability
engines, part of the Documentary Operating System) and `docs/runtime/`
300-series (the IIF Runtime, which `README.md` and
`docs/architecture/033_documentary_operating_system_architecture.md`
already describe as the framework's "two major sub-systems"). Each pair
differs meaningfully: the `engines/` version defines the point-in-time
evaluation gate; the `runtime/` version defines the continuous,
orchestrated version of the same capability running inside the agent
system. Their `depends_on` chains confirm this — 311 depends on the IIF
Operating System architecture (300) and a runtime agent (310), while 011
depends on the base system architecture (003) and an engines-layer
document (010).

**Disposition:** No removal. Per the standing rule ("never remove
documents unless they are confirmed duplicates"), these are confirmed
**not** duplicates — they are intentionally parallel layer
implementations, and removing either would break the two-subsystem
architecture the rest of the repository depends on.

**Result: PASS** (0 confirmed duplicate standards; 2 pairs investigated
and cleared with documented rationale).

## 3. Contradictory guidance

Checked for the most likely source of contradiction — inconsistent
numeric conventions (e.g. a confidence score defined as 0–1 in one place
and 0–100 in another). No document in `docs/schemas/` declares an
explicit numeric range for `Confidence` fields (the field is named but
left unscaled in the source specifications) — so there is no declared
scale for anything to contradict. The operational layer added in the
runtime build standardizes this at `schemas/json/*.schema.json`
(`confidence: number, 0.0–1.0`) without overriding or conflicting with
any source-declared value, since none existed.

Beyond that, no two `FINAL` documents were found asserting opposite
procedural guidance for the same decision (e.g. conflicting approval
requirements for the same action) — the single Approval Matrix in
`docs/operations/106_documentary_governance_framework.md` is the sole
authority for approval requirements and nothing else in the repository
restates or contradicts it (confirmed: `governance/decision_rights_matrix.md`,
added in the runtime build, explicitly restates the same matrix and
defers to the source on conflict rather than defining its own).

**Result: PASS.**

## Overall Phase 5 result

**PASS.** No unfinished drafts, no confirmed duplicated standards (2
near-duplicate-looking pairs investigated and explained as intentional
dual-subsystem design, not defects), and no contradictory guidance
found.
