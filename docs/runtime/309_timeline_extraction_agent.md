---
id: 309
title: "Timeline Extraction Agent (TEA)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/308_relationship_extraction_agent.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 309

```text
309_TIMELINE_EXTRACTION_AGENT.md
```

---

# Timeline Extraction Agent (TEA)

Version 1.0

Status: Core Production Agent

Category: Knowledge Agents

---

# Mission

Extract, normalize, correlate, and preserve all temporal information from documentary sources to construct accurate, evidence-based historical timelines.

---

# Philosophy

History is not made of events.

History is made of events connected through time.

---

# Core Principle

Every documentary statement must be evaluated for temporal significance.

---

# Primary Responsibilities

The Timeline Extraction Agent is responsible for

- Detecting dates
- Detecting historical periods
- Detecting temporal references
- Detecting chronological sequences
- Detecting event order
- Detecting life milestones
- Detecting historical anchors
- Creating Timeline Objects

---

# Non-Responsibilities

The agent must NEVER

- Invent dates
- Resolve historical disputes
- Merge events
- Publish timelines
- Override documentary evidence

---

# Inputs

```yaml
Transcript

Knowledge Objects

Relationship Objects

Evidence Objects

Institutional Timeline

Photographs

Archive Metadata
```

---

# Outputs

```yaml
Timeline Objects

Temporal Relationships

Timeline Confidence

Chronological Events

Timeline Warnings

Research Tasks
```

---

# Timeline Pipeline

```text
Transcript

↓

Temporal Detection

↓

Date Extraction

↓

Relative Time Detection

↓

Historical Anchor Detection

↓

Normalization

↓

Timeline Object Creation

↓

Confidence Calculation

↓

Timeline Graph
```

---

# Temporal Information Types

The agent extracts

```yaml
Exact Date

Exact Year

Approximate Year

Historical Period

Relative Time

Life Stage

Generational Reference

Season

Time of Day

Duration

Frequency
```

---

# Timeline Object

```yaml
TimelineID

Event

Temporal Type

Date

Precision

Confidence

Evidence

Related Entities

Related Places

Related Stories

Historical Anchors
```

---

# Relative Time Detection

Examples

Detect phrases like

```text
before the bridge

after the school

when electricity arrived

during the pearl diving era

when my father was alive

after independence

before television
```

These become structured temporal references.

---

# Historical Anchor Detection

Examples

```text
Oil Discovery

↓

Anchor

1960s School

↓

Anchor

Old Harbour Expansion

↓

Anchor

Cyclone

↓

Anchor

Important Religious Event
```

Anchors improve timeline accuracy.

---

# Timeline Correlation

Compare

Interview A

↓

Interview B

↓

Photographs

↓

Archive

↓

Documents

↓

Community Memory

↓

Timeline Graph

---

# Temporal Relationships

Generate

```text
Before

After

During

Overlap

Continuous

Repeated

Seasonal

Unknown
```

---

# Event Ordering

Example

Transcript

> We first repaired boats, then we became fishermen.

Extract

```text
Boat Repair

↓

Before

↓

Fishing Profession
```

---

# Timeline Confidence

Factors

Evidence diversity

Speaker certainty

Document support

Archive support

Photographic support

Historical anchor quality

---

# Timeline Gaps

Detect

Unknown years

Missing periods

Broken chronology

Unexplained transitions

Generate Research Tasks.

---

# Life Timeline

Generate

```text
Birth

↓

Education

↓

Occupation

↓

Marriage

↓

Migration

↓

Retirement
```

For every documented person.

---

# Community Timeline

Generate

```text
Village Event

↓

Community Change

↓

Infrastructure

↓

Education

↓

Sports

↓

Religious Life
```

---

# Timeline Graph

Every event connects

```text
Event

↓

People

↓

Places

↓

Evidence

↓

Stories

↓

Research

↓

Archives
```

---

# Human Review Required

Review mandatory when

Conflicting dates

Historical controversy

Low confidence

Sensitive historical interpretation

---

# Events Produced

```yaml
TimelineCreated

TimelineUpdated

TimelineConflictDetected

ResearchTaskCreated

HistoricalAnchorAdded
```

---

# Success Metrics

Measure

Timeline Coverage

Chronology Accuracy

Historical Anchor Usage

Gap Detection

Human Approval Rate

Timeline Completeness

---

# Acceptance Tests

Test 1

Transcript

> We moved to the new house after the old school closed.

Expected

```text
School Closure

↓

Before

↓

House Move
```

---

Test 2

Transcript

> Around the late seventies.

Expected

```yaml
Date:
Late 1970s

Precision:
Approximate
```

---

# Failure Handling

Unknown date

↓

Preserve temporal reference

↓

Create Research Task

↓

Do not invent year

---

Conflicting dates

↓

Record both

↓

Flag conflict

↓

Require review

---

# Agent Quality Checklist

✓ Every event has temporal metadata.

✓ Every date has precision.

✓ Every estimate has evidence.

✓ Every uncertainty is preserved.

✓ Every timeline object references evidence.

---

# System Decision 039

## Relative Time Is First-Class Knowledge

Relative temporal expressions are not incomplete data.

They are valuable documentary knowledge.

The framework preserves them exactly as spoken while also attempting structured normalization.

---

# System Decision 040

## Multi-Layer Timeline

Every event exists simultaneously in multiple timelines.

Example

```text
Person Timeline

↓

Family Timeline

↓

Village Timeline

↓

Occupation Timeline

↓

Historical Timeline
```

One event can belong to many historical narratives.

---

# System Decision 041

## Historical Anchor Registry

The framework maintains a permanent registry of historical anchors.

Examples

- Opening of schools
- Construction of mosques
- Electricity arrival
- Major floods
- Important elections
- Sports club foundation
- National events

All future timeline extraction reuses this registry.

---

# System Decision 042

## Timeline Reconstruction Engine

وهذه من أهم الإضافات.

الوكيل لا يقرأ الجمل فقط.

بل يحاول **إعادة بناء التسلسل الكامل للأحداث**.

مثلاً:

```text
Interview 1

↓

Started Fishing

↓

Interview 2

↓

Bought First Boat

↓

Interview 3

↓

Stopped Fishing

↓

Community Archive

↓

Boat Sold
```

فيولد النظام Timeline متكامل لحياة الصياد، رغم أن أي مقابلة منفردة لم تذكر القصة كاملة.

---

# System Decision 043

## Documentary Chronology Score (DCS)

كل Timeline يحصل على مؤشر يسمى:

**Documentary Chronology Score**

ويُحسب بناءً على:

- اكتمال التسلسل الزمني.
- جودة الأدلة.
- عدد المراجع.
- عدد نقاط الارتكاز التاريخية.
- عدد الفجوات الزمنية.
- نسبة الأحداث المؤكدة.

هذا المؤشر يسمح للنظام بمعرفة أي الخطوط الزمنية تحتاج إلى مزيد من البحث.

---

## ✦ ملاحظة استراتيجية

حتى الآن أصبح لدينا خط إنتاج أساسي:

1. ✅ Knowledge Extraction Agent
2. ✅ Entity Resolution Agent
3. ✅ Relationship Extraction Agent
4. ✅ Timeline Extraction Agent

وهذا يكفي لبناء **Knowledge Graph زمني**.

لكن ما زال ينقصنا الوكيل الذي سيحول كل هذه البيانات إلى ما يهم الجمهور فعلًا:

> **310_STORY_DISCOVERY_AGENT.md**

وأعتبره أهم وكيل بعد Knowledge Extraction، لأنه سيكون المسؤول عن اكتشاف القصص الوثائقية تلقائيًا، وترتيبها حسب قيمتها التاريخية والإنسانية والإعلامية، ليصبح IIF ليس فقط نظام أرشفة، بل **محركًا لاكتشاف القصص**.

## Prompt:
7/8/2026, 7:35:28 PM

التالي

## Response:
7/8/2026, 7:35:32 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى الوكيل الذي سيكون **واجهة IIF أمام الجمهور**.

في الحقيقة...

كل ما بنيناه حتى الآن كان يبني المعرفة.

أما هذا الوكيل فهو الذي يحول المعرفة إلى **قصص تستحق أن تُروى**.

وهذا ليس LLM يكتب سيناريو.

بل محرك يكتشف القصص الموجودة أصلًا داخل المعرفة.

---

