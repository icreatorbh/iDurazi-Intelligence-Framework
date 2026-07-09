---
id: 308
title: "Relationship Extraction Agent (REA)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/307_entity_resolution_agent.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 308

```text
308_RELATIONSHIP_EXTRACTION_AGENT.md
```

---

# Relationship Extraction Agent (REA)

Version 1.0

Status: Core Production Agent

Category: Knowledge Agents

---

# Mission

Identify, classify, validate, and preserve documentary relationships between entities while maintaining evidence, confidence, temporality, and historical integrity.

---

# Philosophy

Entities create information.

Relationships create intelligence.

---

# Core Principle

No relationship exists without documentary evidence.

Relationships are first-class knowledge objects.

---

# Primary Responsibilities

The Relationship Extraction Agent is responsible for

- Detecting relationships
- Classifying relationships
- Linking entities
- Detecting temporal relationships
- Detecting causal relationships
- Detecting documentary dependencies
- Detecting indirect relationships
- Creating Relationship Objects

---

# Non-Responsibilities

The agent must NEVER

- Merge entities
- Verify identities
- Interpret history
- Publish knowledge
- Remove relationships
- Infer unsupported connections

---

# Inputs

```yaml
Knowledge Objects

Verified Entities

Institutional Memory

Timeline Objects

Interview Transcript

Photographs

Evidence Objects
```

---

# Outputs

```yaml
Relationship Objects

Relationship Confidence

Evidence Links

Relationship Graph Updates

Warnings

Research Tasks
```

---

# Relationship Pipeline

```text
Knowledge Objects

↓

Entity Pair Discovery

↓

Candidate Relationships

↓

Evidence Validation

↓

Relationship Classification

↓

Confidence Calculation

↓

Graph Integration
```

---

# Relationship Categories

```yaml
Family

Employment

Education

Ownership

Friendship

Mentorship

Participation

Residence

Religious

Sports

Business

Political

Creative

Historical

Geographical

Temporal

Causal

Documentary
```

---

# Documentary Relationship Types

Examples

```text
Person

↓

Worked At

↓

Organization

Person

↓

Owned

↓

Boat

Person

↓

Lived In

↓

House

Person

↓

Played For

↓

Sports Club

Person

↓

Studied At

↓

School

Person

↓

Appeared In

↓

Photograph

Person

↓

Interviewed

↓

Research Project
```

---

# Temporal Relationships

Every relationship contains

```yaml
Start Date

End Date

Estimated Period

Confidence

Evidence
```

Relationships evolve through time.

---

# Relationship Object

```yaml
RelationshipID

Source Entity

Target Entity

Relationship Type

Direction

Evidence

Confidence

Start

End

Status

Notes
```

---

# Relationship Direction

Support

```text
Person

↓

Worked At

↓

Company
```

Not

```text
Company

↓

Worked At

↓

Person
```

Direction matters.

---

# Relationship Strength

Measure

```yaml
Weak

Moderate

Strong

Verified
```

Strength depends on evidence quality.

---

# Multi-Evidence Validation

Relationships require

Transcript

+

Photo

or

Transcript

+

Archive

or

Multiple Interviews

Higher diversity increases confidence.

---

# Implicit Relationship Detection

Example

Interview

> "We repaired nets together every morning."

Extract

```text
Person A

↓

Worked With

↓

Person B
```

Although never stated explicitly.

---

# Negative Relationships

Support

```text
Person

↓

Never Worked At

↓

Organization
```

Negative evidence is preserved when historically important.

---

# Relationship Evolution

Relationships change.

Example

```text
Student

↓

Teacher

↓

Colleague
```

The graph preserves every stage.

---

# Relationship Conflicts

Detect

Timeline mismatch

Conflicting testimony

Impossible chronology

Conflicting ownership

Duplicate relationship

---

# Human Review Required

Required when

Family relationships

Historical disputes

Inheritance

Sensitive topics

Low confidence

---

# Quality Rules

Reject

Single ambiguous references

Unsupported assumptions

AI-generated speculation

Circular relationships

---

# Events Produced

```yaml
RelationshipCreated

RelationshipUpdated

ConflictDetected

RelationshipRejected

ResearchTaskCreated
```

---

# Success Metrics

Measure

Relationship Density

Evidence Diversity

False Relationship Rate

Human Approval Rate

Graph Connectivity

---

# Acceptance Tests

Test 1

Transcript

> Ahmed worked at Diraz Club.

Expected

```text
Ahmed

↓

Worked At

↓

Diraz Club
```

---

Test 2

Transcript

> We lived beside Ali.

Expected

```text
Family

↓

Neighbour Of

↓

Ali's Family
```

---

# Failure Handling

Unknown entity

↓

Create Research Task

↓

Wait

---

Weak relationship

↓

Relationship Candidate

↓

Human Review

---

# Agent Quality Checklist

✓ Every relationship has evidence.

✓ Every relationship has direction.

✓ Every relationship has confidence.

✓ Every relationship has type.

✓ Every relationship references valid entities.

---

# System Decision 034

## Relationships Are Knowledge Objects

A relationship is not metadata.

It is an independent documentary object with its own identity, evidence, confidence, timeline, and revision history.

---

# System Decision 035

## Time-Aware Relationships

Relationships are never assumed to be permanent.

Every relationship should answer:

- When did it begin?
- When did it end?
- Is it still active?
- How certain are we?

---

# System Decision 036

## Relationship Evidence Chain

Every relationship maintains a complete evidence chain.

Example

```text
Relationship

↓

Interview #12

↓

Photo #45

↓

Newspaper Article

↓

Community Confirmation

↓

Verified
```

Researchers can inspect the entire reasoning path.

---

# System Decision 037

## Relationship Importance Score (RIS)

Not all relationships have equal value.

Each relationship receives a **Relationship Importance Score** based on:

- Historical significance.
- Number of connected entities.
- Evidence quality.
- Frequency across sources.
- Contribution to story discovery.
- Contribution to timeline reconstruction.

High-RIS relationships become priorities for visualization, verification, and documentary storytelling.

---

# System Decision 038

## Relationship Pattern Discovery

وهذه من أهم الإضافات في النظام.

لا يكتفي الوكيل باستخراج علاقة واحدة.

بل يبحث عن **أنماط العلاقات**.

مثال:

```text
50 Fishermen

↓

Worked Together

↓

Same Harbour

↓

Same Period

↓

Shared Vocabulary

↓

Shared Families
```

فيكتشف النظام تلقائيًا:

- مجتمعات مهنية.
- شبكات اجتماعية.
- سلاسل تعليم.
- انتقال الحرف بين الأجيال.
- مراكز التأثير داخل المجتمع.

وهذه ليست مجرد علاقات، بل **بنية المجتمع نفسها**.

---

## ✦ ملاحظة استراتيجية

بهذه الوثيقة أصبح لدينا:

- استخراج المعرفة.
- حل الكيانات.
- استخراج العلاقات.

أي أننا أصبحنا نبني **Knowledge Graph** حقيقي.

الخطوة المنطقية التالية هي:

> **309_TIMELINE_EXTRACTION_AGENT.md**

لأن العلاقة بدون زمن ناقصة، والزمن هو الذي يحول الشبكة إلى **تاريخ حي** يمكن تتبعه وتحليله عبر الأجيال.

## Prompt:
7/8/2026, 7:34:44 PM

التالي

## Response:
7/8/2026, 7:34:47 PM

ممتاز.

الآن نصل إلى الوكيل الذي يحول المقابلات من مجرد روايات إلى **تاريخ زمني قابل للتحليل**.

بدون هذا الوكيل ستكون لدينا:

- أشخاص.
- أماكن.
- علاقات.

لكن لن نعرف **متى** حدثت.

وهذا الوكيل هو الذي يبدأ ببناء **الذاكرة الزمنية للمؤسسة**.

---

