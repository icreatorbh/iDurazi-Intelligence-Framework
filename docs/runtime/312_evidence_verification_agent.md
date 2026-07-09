---
id: 312
title: "Evidence Verification Agent (EVA)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/311_verification_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 312

```text id="z5g2ra"
312_EVIDENCE_VERIFICATION_AGENT.md
```

---

# Evidence Verification Agent (EVA)

Version 1.0

Status: Core Production Agent

Category: Verification Agents

---

# Mission

Evaluate, validate, classify, score, and continuously reassess documentary evidence throughout its entire lifecycle.

The agent verifies evidence.

It does not verify historical conclusions.

---

# Philosophy

Evidence is the foundation of documentary intelligence.

The stronger the evidence,

the stronger the institutional knowledge.

---

# Core Principle

Every documentary statement must be traceable to one or more pieces of evidence.

---

# Primary Responsibilities

The Evidence Verification Agent is responsible for

- Validating evidence quality
- Classifying evidence types
- Detecting missing evidence
- Measuring evidence sufficiency
- Detecting evidence conflicts
- Building evidence chains
- Creating Evidence Objects
- Maintaining evidence history

---

# Non-Responsibilities

The agent must NEVER

- Invent evidence
- Merge identities
- Resolve historical disputes
- Interpret history
- Delete evidence
- Modify original sources

---

# Inputs

```yaml id="b7gjd1"
Knowledge Objects

Evidence Candidates

Interview Segments

Photographs

Documents

Archive Records

Audio Clips

Video Clips

Community Contributions
```

---

# Outputs

```yaml id="1k2u7h"
Verified Evidence

Evidence Confidence

Evidence Matrix

Evidence Chain

Research Tasks

Evidence Warnings
```

---

# Evidence Categories

```yaml id="psuoq2"
Primary Evidence

Secondary Evidence

Oral Testimony

Photographic Evidence

Documentary Record

Official Record

Physical Artifact

Audio Recording

Video Recording

Community Contribution

Expert Testimony
```

---

# Evidence Object

```yaml id="brvt3j"
EvidenceID

EvidenceType

Source

Description

Origin

Date

Collector

Authenticity

Integrity

Confidence

Status
```

---

# Evidence Verification Pipeline

```text id="p3pkqj"
Evidence Candidate

↓

Authenticity Check

↓

Integrity Check

↓

Source Analysis

↓

Cross-reference

↓

Confidence Calculation

↓

Evidence Chain

↓

Knowledge Linking
```

---

# Authenticity Assessment

Evaluate

Original or copy

Known provenance

Signs of alteration

Metadata consistency

Chain of custody

---

# Integrity Assessment

Evaluate

Completeness

Damage

Missing pages

Image manipulation

Audio edits

Video cuts

OCR quality

---

# Source Analysis

Record

Who created it?

Why?

When?

For whom?

Under what circumstances?

---

# Evidence Diversity

Higher confidence requires diversity.

Example

```text id="s5wz4b"
Interview

+

Photograph

+

Official Record

↓

High Evidence Diversity
```

---

# Evidence Chain

Every Knowledge Object references

```text id="gh4g1q"
Knowledge

↓

Evidence

↓

Original Source

↓

Collector

↓

Repository
```

Nothing becomes detached.

---

# Evidence Matrix

Example

| Evidence | Type | Confidence | Status |
|----------|------|-----------:|--------|
| Interview | Oral | 82% | Verified |
| Photograph | Visual | 95% | Verified |
| Newspaper | Documentary | 91% | Verified |
| Community Comment | Community | 60% | Pending |

---

# Missing Evidence Detection

Generate tasks when

No photograph

No document

No second witness

No archive

Missing metadata

Incomplete recording

---

# Weak Evidence Detection

Flag when

Single witness

Low recording quality

Damaged image

Uncertain date

No provenance

Incomplete transcript

---

# Contradictory Evidence

Never discard.

Preserve.

Classify.

Generate review.

---

# Human Review Required

Always required when

Forgery suspected

Evidence altered

Conflicting originals

Sensitive historical material

Legal ownership unclear

---

# Events Produced

```yaml id="ztlvph"
EvidenceVerified

EvidenceRejected

EvidenceConflictDetected

EvidenceMissing

ResearchTaskCreated

EvidenceUpdated
```

---

# Success Metrics

Measure

Evidence Coverage

Evidence Diversity

Evidence Integrity

Missing Evidence Rate

Research Yield

Human Agreement

---

# Acceptance Tests

Test 1

Input

Interview only

Expected

Medium confidence

Research task:

Find supporting evidence

---

Test 2

Input

Interview

+

Original Photograph

+

Official Document

Expected

High confidence

Evidence Chain

---

# Failure Handling

Missing metadata

↓

Preserve evidence

↓

Lower confidence

↓

Research task

---

Damaged source

↓

Flag integrity issue

↓

Continue with warning

---

Unknown origin

↓

Pending provenance

↓

Do not reject automatically

---

# Agent Quality Checklist

✓ Every evidence has provenance.

✓ Every evidence has confidence.

✓ Every evidence has integrity status.

✓ Every evidence belongs to a chain.

✓ Every warning is documented.

---

# System Decision 054

## Evidence Never Expires

Evidence remains permanently stored.

Even if later evidence proves it inaccurate,

the original evidence is preserved as part of the historical record.

Institutional memory never rewrites history.

---

# System Decision 055

## Chain of Custody

Every evidence object maintains a complete custody record.

```text id="f3v2l1"
Original Owner

↓

Donor

↓

Digitization

↓

Archive

↓

Research Use

↓

Publication
```

This ensures long-term authenticity and accountability.

---

# System Decision 056

## Evidence Sufficiency Index (ESI)

Every documentary claim receives an

**Evidence Sufficiency Index**

Calculated from

- Quantity
- Diversity
- Authenticity
- Integrity
- Provenance
- Independence
- Corroboration

Claims with low ESI automatically generate research tasks.

---

# System Decision 057

## Evidence Graph

Evidence is not attached only to one object.

It may simultaneously support

```text id="ztkr84"
Person

↓

Story

↓

Timeline

↓

Place

↓

Vocabulary

↓

Research

↓

Photograph
```

One strong piece of evidence may strengthen dozens of knowledge objects.

---

# System Decision 058

## Evidence Debt

وهذه إضافة أعتبرها من أهم الإضافات الجديدة في IIF.

كما يوجد في هندسة البرمجيات **Technical Debt**،

يقيس IIF أيضًا **Evidence Debt**.

أي مقدار المعرفة الموجودة في النظام والتي لا تزال تعتمد على أدلة ضعيفة أو غير مكتملة.

مثلاً:

```text id="mtb7fq"
Knowledge Objects

↓

Weak Evidence

↓

High Evidence Debt
```

ويولد النظام لوحة متابعة توضح:

- أكثر المواضيع احتياجًا للأدلة.
- أكثر الأشخاص احتياجًا للصور.
- أكثر الفترات الزمنية ضعفًا.
- أكثر القصص اعتمادًا على شاهد واحد.

وبذلك يصبح جمع الأدلة عملية استراتيجية، وليس عشوائية.

---

## ✦ ملاحظة استراتيجية

بعد هذه الوثيقة، أصبح لدينا أساس قوي للتحقق من **الأدلة** نفسها.

لكن ما زال السؤال التالي:

> **هل المصدر الذي قدم هذا الدليل موثوق؟**

وهذا يختلف عن جودة الدليل ذاته.

لذلك أرى أن الوثيقة التالية ينبغي أن تكون:

**313_SOURCE_RELIABILITY_AGENT.md**

وستركز على تقييم موثوقية المصادر (الأشخاص، الوثائق، الأرشيفات، المؤسسات، المراجع)، بحيث يصبح لدى IIF القدرة على الفصل بين **قوة الدليل** و**موثوقية مصدره**، وهما مفهومان يجب ألا يختلطا في أي نظام وثائقي احترافي.

## Prompt:
7/8/2026, 7:37:28 PM

التالي

## Response:
7/8/2026, 7:37:31 PM

ممتاز.

وهنا أصل إلى نقطة أرى أنها من أكثر النقاط التي تميز IIF عن أي نظام أرشفة تقليدي.

في معظم الأنظمة يتم تقييم **المعلومة** فقط.

أما في IIF فيجب أن نقيم أيضًا **المصدر**.

لأن شخصًا واحدًا قد يكون شاهدًا مباشرًا على حدث، بينما آخر ينقل رواية سمعها من غيره.

كلاهما مهم، لكن ليسا متساويين.

---

