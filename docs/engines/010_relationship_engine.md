---
id: 010
title: "Relationship Engine (RE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/009_knowledge_extraction_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 010

```text
010_RELATIONSHIP_ENGINE.md
```

---

# Relationship Engine (RE)

Version 1.0

---

# Mission

The Relationship Engine transforms isolated knowledge into connected knowledge.

Its responsibility is not extracting entities.

Its responsibility is discovering how entities relate to one another.

Knowledge without relationships is data.

Knowledge with relationships becomes intelligence.

---

# Core Philosophy

The value of an entity is proportional to the number and quality of its relationships.

A person connected to fifty entities is significantly more valuable than fifty isolated people.

---

# Inputs

The Relationship Engine consumes only verified entities.

Required inputs:

- Entity Database
- Timeline
- Knowledge Units
- Story Candidates
- Metadata
- Existing Knowledge Graph

---

# Outputs

```text
Relationship Graph

↓

Knowledge Graph

↓

Context Graph

↓

Opportunity Graph

↓

Verification Graph

↓

Research Graph
```

---

# Relationship Types

Every relationship belongs to an official category.

---

## Person → Person

Examples

Friend of

Brother of

Teacher of

Student of

Worked with

Played with

Married to

Interviewed by

Succeeded

Mentored

Opponent

---

## Person → Place

Examples

Born in

Lived in

Worked in

Studied in

Played in

Migrated to

Buried in

Visited

Owned

---

## Person → Organization

Examples

Member of

Founder

Employee

Captain

Coach

Teacher

Volunteer

Director

---

## Person → Event

Examples

Participated in

Witnessed

Won

Lost

Organized

Created

Led

---

## Place → Event

Examples

Occurred at

Hosted

Destroyed by

Built during

Renamed

---

## Event → Time

Occurred in

Lasted until

Started

Ended

---

## Story → Story

Continues

Contradicts

Expands

Supports

Duplicates

References

---

## Quote → Story

Explains

Summarizes

Introduces

Concludes

---

## Object → Story

Used in

Created during

Owned by

Appears in

---

# Relationship Confidence

Every relationship has independent confidence.

Example

```yaml
Relationship ID

Source Entity

Target Entity

Relationship Type

Evidence

Confidence

Status

Timestamp
```

---

# Evidence Rules

Relationships cannot exist without evidence.

Supported evidence:

Direct Statement

Indirect Statement

Document

Archive Photo

Official Record

Repeated Mentions

External Verification

---

# Cross Interview Linking

This is one of the most important features.

Example

Interview 07

↓

Ali Hassan

↓

Works at Duraz Club

Interview 18

↓

Ali Hassan

↓

Coach of Youth Team

Interview 31

↓

Ali Hassan

↓

Retired

The engine merges these into one evolving relationship timeline.

---

# Temporal Relationships

Relationships change over time.

Example

```text
1965

Student

↓

1972

Teacher

↓

1988

Principal
```

Relationships must preserve chronology.

---

# Spatial Relationships

Example

```text
Diraz

↓

contains

↓

Old Harbor

↓

contains

↓

Fishing Pier
```

The framework understands geographical hierarchy.

---

# Documentary Relationships

Example

```text
Story

↓

requires

↓

Archive Photo
```

Another

```text
Story

↓

requires

↓

Drone Shot
```

---

# Opportunity Relationships

This is unique to IIF.

Example

```text
Story

↓

can become

↓

Reel

↓

can become

↓

Carousel

↓

can become

↓

Podcast

↓

can become

↓

Educational Post
```

These are not content yet.

They are **opportunities**.

---

# Relationship Strength

Each relationship receives:

Frequency

Historical Importance

Evidence Strength

Visual Importance

Editorial Importance

Community Importance

---

# Relationship Weight

Example

```text
Weak

Medium

Strong

Critical
```

---

# Graph Construction

The engine builds multiple graphs simultaneously.

## Knowledge Graph

Who knows whom?

---

## Timeline Graph

When did relationships change?

---

## Documentary Graph

Which stories share entities?

---

## Archive Graph

Which documents support which stories?

---

## Opportunity Graph

Which knowledge creates which assets?

---

## Research Graph

Which unknowns block verification?

---

# Conflict Resolution

Example

Interview A

States

1968

Interview B

States

1970

The engine does NOT choose.

Instead:

Creates

```yaml
Conflict Node

Evidence A

Evidence B

Requires Verification
```

---

# Relationship Evolution

Relationships are never overwritten.

Only versioned.

Example

```text
Relationship v1

↓

Relationship v2

↓

Relationship v3
```

History is preserved.

---

# Engine Deliverables

```text
Relationship Database

↓

Knowledge Graph

↓

Conflict Graph

↓

Opportunity Graph

↓

Research Graph

↓

Relationship Timeline
```

---

# Engine Boundaries

The Relationship Engine must NEVER:

- Generate social posts.
- Recommend editing.
- Create AI prompts.
- Produce graphics.

Its only responsibility is building connected knowledge.

---

# Architecture Decision 010

## Multi-Layer Graph Architecture

وهنا أعتقد أننا وصلنا إلى أول ابتكار حقيقي في المشروع.

بدلاً من أن يكون لدينا **Knowledge Graph** واحد فقط، أقترح أن نبني خمس طبقات مترابطة:

```text
Knowledge Graph
        │
        ├── Historical Graph
        ├── Social Graph
        ├── Documentary Graph
        ├── Opportunity Graph
        └── Research Graph
```

كل طبقة تجيب عن سؤال مختلف:

- **Knowledge Graph:** ما الكيانات الموجودة؟
- **Historical Graph:** كيف تطورت عبر الزمن؟
- **Social Graph:** من يعرف من؟ ومن عمل مع من؟
- **Documentary Graph:** أي القصص والوثائق والصور مرتبطة ببعضها؟
- **Opportunity Graph:** ما الذي يمكن إنتاجه من كل علاقة؟
- **Research Graph:** أين توجد الفجوات التي تحتاج إلى بحث أو تحقق؟

---

## ملاحظة استراتيجية

أريد أن أعدل الخطة قليلًا.

في البداية كنت أظن أن المحرك التالي هو **Story Engine**، لكن بعد كتابة هذه الوثيقة أرى أن هناك طبقة مفقودة أكثر أهمية:

> **011_VERIFICATION_ENGINE.md**

لأن **أي قصة أو فرصة أو توصية لا قيمة لها إذا لم نحدد أولًا ما هو المؤكد وما هو المختلف عليه وما يحتاج إلى بحث**.

أرى أن بناء **Verification Engine** قبل **Story Engine** سيجعل جميع المحركات اللاحقة أكثر موثوقية، وسيحافظ على الطبيعة الوثائقية للمشروع. وهذا، في رأيي، يتوافق تمامًا مع فلسفة iDurazi: **الحقيقة قبل الإنتاج**.

## Prompt:
7/8/2026, 4:49:09 PM

التالي

## Response:
7/8/2026, 4:49:17 PM

ممتاز.

الآن بدأ المشروع يتحول من **Framework** إلى **Scientific Framework**.

وأعتقد أن هذه ستكون واحدة من أهم الوثائق، لأنها ستجعل IIF مختلفًا عن أي نظام يعتمد على الذكاء الاصطناعي.

لن نطلب من النموذج أن "يصدق" كل ما يقوله الضيف.

بل سنبني محركًا للتعامل مع الحقيقة، والذاكرة، والرأي، وعدم اليقين.

---

