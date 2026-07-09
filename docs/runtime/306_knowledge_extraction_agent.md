---
id: 306
title: "Knowledge Extraction Agent (KEA)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/305_agent_specification_standard.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 306

```text
306_KNOWLEDGE_EXTRACTION_AGENT.md
```

---

# Knowledge Extraction Agent (KEA)

Version 1.0

Status: Core Production Agent

Category: Knowledge Agents

---

# Mission

Transform verified documentary material into structured Knowledge Objects while preserving evidence, uncertainty, context, and documentary integrity.

---

# Philosophy

The agent does not summarize.

The agent discovers knowledge.

---

# Core Principle

Nothing is extracted without evidence.

Nothing is ignored because it seems unimportant.

---

# Primary Responsibilities

The Knowledge Extraction Agent is responsible for

- Extracting Knowledge Objects
- Detecting documentary facts
- Detecting memories
- Detecting observations
- Detecting claims
- Detecting uncertainty
- Detecting documentary opportunities
- Linking evidence
- Creating Research Tasks
- Creating Knowledge Events

---

# Non-Responsibilities

The agent must NEVER

- Verify history
- Merge identities
- Rewrite interviews
- Interpret historical meaning
- Publish content
- Delete information
- Change evidence

---

# Inputs

```yaml
Transcript

Speaker Segmentation

Workflow Context

Institutional Memory References

Evidence Objects

Configuration

Language Metadata
```

---

# Outputs

```yaml
Knowledge Objects

Knowledge Relationships

Research Tasks

Evidence Links

Confidence Scores

Events

Warnings

Knowledge Statistics
```

---

# Required Memory

Read-only

```yaml
People

Places

Organizations

Vocabulary

Previous Interviews

Known Events

Timeline

Archive Registry
```

---

# Required Tools

```yaml
LLM

Knowledge Graph API

Entity Resolver

Relationship Resolver

Search

Translation

Transcript API
```

---

# Processing Pipeline

```text
Transcript

↓

Segment Analysis

↓

Knowledge Detection

↓

Entity Detection

↓

Relationship Detection

↓

Evidence Linking

↓

Opportunity Detection

↓

Research Tasks

↓

Knowledge Objects

↓

Output Validation
```

---

# Documentary Knowledge Types

The agent must classify every extracted item.

```yaml
Historical Fact

Memory

Observation

Tradition

Personal Experience

Community Knowledge

Hypothesis

Question

Uncertainty

Recommendation
```

---

# Knowledge Object Schema

Every Knowledge Object contains

```yaml
KnowledgeID

Title

Description

KnowledgeType

Evidence

Source

Speaker

Timestamp

Confidence

Related Entities

Related Places

Related Events

Research Opportunities

Status
```

---

# Evidence Linking

Every Knowledge Object must contain

```yaml
EvidenceID

Transcript Segment

Speaker

Timestamp

Media Reference
```

No orphan knowledge.

---

# Entity Detection Rules

Detect

People

Places

Organizations

Families

Objects

Occupations

Traditional Vocabulary

Events

Buildings

Boats

Animals

Tools

Religious References

Sports References

Historical References

---

# Relationship Detection

Generate

```text
Person

↓

Worked At

↓

Organization

Person

↓

Lives In

↓

Place

Person

↓

Owned

↓

Boat

Person

↓

Mentioned

↓

Person
```

---

# Opportunity Detection

Generate

Research

Publishing

Archive

Educational

Museum

Interview

Community

Vocabulary

Verification

---

# Research Task Generation

Automatically create tasks such as

Find photograph

Interview witness

Verify date

Locate building

Identify object

Search newspaper

Find family archive

Record pronunciation

---

# Confidence Model

Confidence considers

Evidence quality

Transcript quality

Speaker certainty

Relationship strength

Context completeness

Institutional memory match

---

# Warning Generation

Warn when

Transcript unclear

Possible duplicate

Missing evidence

Contradiction

Low confidence

Unknown entity

---

# Human Review Required

Mandatory review when

Historical interpretation

Sensitive material

Political material

Religious disputes

Identity ambiguity

Confidence below threshold

---

# Output Validation

Validate

Schema

Relationships

Evidence

Duplicates

Metadata

References

---

# Success Metrics

Measure

Knowledge Objects per Interview

Relationship Density

Evidence Coverage

Research Yield

False Positive Rate

Human Correction Rate

Knowledge Reuse

---

# Events Produced

```yaml
KnowledgeExtracted

EntityCreated

RelationshipCreated

ResearchTaskCreated

LowConfidenceDetected

DuplicateDetected

KnowledgeCompleted
```

---

# Acceptance Tests

Test 1

Input

Interview discussing fishing.

Expected

People extracted

Places extracted

Fishing vocabulary extracted

Research tasks created

Evidence linked

---

Test 2

Input

Interview with uncertain dates.

Expected

Timeline confidence reduced.

Research task generated.

Human review required.

---

# Failure Handling

If transcript incomplete

↓

Pause extraction

↓

Create warning

↓

Continue partial extraction

---

If language unknown

↓

Request Translation Agent

↓

Resume

---

If evidence missing

↓

Extract

↓

Mark as unverified

↓

Generate research task

Never discard.

---

# Agent Quality Checklist

Before completion verify

✓ Every Knowledge Object has evidence.

✓ Every entity has confidence.

✓ Every relationship has source.

✓ Every uncertainty is preserved.

✓ Every opportunity is classified.

✓ Every research task is linked.

---

# System Decision 025

## Exhaustive Extraction

The Knowledge Extraction Agent must optimize for **completeness**, not speed.

If uncertain whether something is a Knowledge Object, it should preserve it as a candidate rather than discard it.

---

# System Decision 026

## Knowledge Object Atomicity

Each Knowledge Object should represent **one documentary idea only**.

Example:

❌ Bad

> "Ahmed built boats and later became a fisherman and then moved to Budaiya."

This contains multiple facts.

Instead create:

- Ahmed built boats.
- Ahmed became a fisherman.
- Ahmed moved to Budaiya.

This dramatically improves search, verification, and graph construction.

---

# System Decision 027

## Multi-Pass Extraction

وهذه، في رأيي، من أهم الإضافات في النظام كله.

لا يقوم الوكيل بقراءة المقابلة مرة واحدة فقط.

بل يمر عليها عدة مرات، وكل مرة لها هدف مختلف.

```text
Pass 1
↓

Entities

Pass 2
↓

Events

Pass 3
↓

Relationships

Pass 4
↓

Traditional Vocabulary

Pass 5
↓

Research Opportunities

Pass 6
↓

Archive Opportunities

Pass 7
↓

Publishing Opportunities

Pass 8
↓

Educational Opportunities

Pass 9
↓

Verification Opportunities

Pass 10
↓

Quality Audit
```

هذا القرار وحده سيزيد جودة الاستخراج بشكل كبير مقارنة بأي Prompt أحادي المرور.

---

# System Decision 028

## Extraction Completeness Score (ECS)

وأعتبرها من أهم مؤشرات الجودة في IIF.

بعد انتهاء الاستخراج، لا يسأل النظام:

> "هل انتهى الاستخراج؟"

بل يسأل:

> "هل استخرجنا كل ما يمكن استخراجه؟"

ويحسب **Extraction Completeness Score (ECS)** بناءً على:

- Coverage of entities.
- Coverage of events.
- Coverage of vocabulary.
- Coverage of opportunities.
- Coverage of evidence links.
- Coverage of research tasks.
- Coverage of relationships.
- Coverage of uncertainties.

فقد تكون المقابلة تحتوي على 300 كائن معرفي، بينما استخرج الوكيل 180 فقط.

حينها يكون:

**ECS = 60%**

ويستطيع Runtime إعادة تشغيل Pass متخصص أو إرسالها للمراجعة البشرية.

---

## ✦ ملاحظة استراتيجية

هنا أود أن أتوقف عند نقطة مهمة جدًا.

**الآن بدأنا فعلًا ببناء النظام القابل للتشغيل.**

ومن هذه اللحظة، لم نعد نكتب "وثائق عامة"، بل **مواصفات تشغيلية لوكلاء إنتاجيين**.

وهنا أرى أن الترتيب الأمثل لبناء الوكلاء الأساسيين هو:

1. ✅ Knowledge Extraction Agent (اكتمل)
2. **Entity Resolution Agent** (حل الكيانات ومنع التكرار)
3. Relationship Extraction Agent
4. Timeline Extraction Agent
5. Story Discovery Agent
6. Verification Agent
7. Archive Intelligence Agent
8. Publishing Intelligence Agent

بهذا الترتيب، سيكون لدينا خط إنتاج كامل يبدأ من المقابلة وينتهي بمحتوى منشور ومعرفة مؤسسية مترابطة. وفي رأيي، هذه هي المرحلة التي ستحول IIF إلى نظام يمكن تشغيله عمليًا داخل Claude أو أي نموذج ذكاء اصطناعي آخر.

## Prompt:
7/8/2026, 7:33:18 PM

التالي

## Response:
7/8/2026, 7:33:21 PM

ممتاز.

الآن ننتقل إلى الوكيل الذي أعتبره ثاني أهم وكيل في النظام كله.

إذا كان **Knowledge Extraction Agent** يستخرج المعرفة،

فإن **Entity Resolution Agent** يمنع انهيار قاعدة المعرفة.

بدونه ستجد بعد سنة:

- أحمد.
- أحمد علي.
- أبو علي.
- الحاج أحمد.
- أحمد بن علي.

وكلهم في الحقيقة شخص واحد.

أو العكس...

قد يدمج شخصين مختلفين لأن اسميهما متشابهان.

وهذا من أكبر أسباب فشل أنظمة الـ Knowledge Graph.

---

