---
id: 009
title: "Knowledge Extraction Engine (KEE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/008_ingestion_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 009

```text
009_KNOWLEDGE_EXTRACTION_ENGINE.md
```

---

# Knowledge Extraction Engine (KEE)

Version 1.0

---

# Mission

The Knowledge Extraction Engine transforms documentary language into structured knowledge.

It is responsible for identifying, classifying, validating, and organizing every piece of reusable knowledge contained within an interview.

No knowledge may enter the framework without passing through this engine.

---

# Core Philosophy

People speak in stories.

The framework stores knowledge.

---

# Extraction Pipeline

```text
Transcript

↓

Sentence

↓

Statement

↓

Knowledge Unit

↓

Entity

↓

Relationship

↓

Evidence

↓

Knowledge Object
```

---

# Definition

## Knowledge Unit

The smallest meaningful piece of documentary knowledge.

Example

> "كنا نذهب إلى البرحة بعد المدرسة."

This sentence contains multiple Knowledge Units:

- وجود "برحة"
- وجود مدرسة
- وجود عادة اجتماعية
- وجود زمن يومي
- وجود مجموعة أطفال

---

# Extraction Levels

## Level 1

Literal Extraction

Extract exactly what was said.

No interpretation.

---

## Level 2

Semantic Extraction

Extract implied meaning.

Example

> "كنا نمشي ساعة حتى نصل البحر."

Extract:

- Distance
- Transportation habit
- Daily routine
- Historical geography

---

## Level 3

Contextual Extraction

Infer documentary context.

Example

Walking one hour may indicate:

- Limited transportation
- Village layout
- Historical lifestyle

These are marked as **Insights**, not Facts.

---

# Entity Extraction

The engine identifies every entity.

## Human

Required fields:

```yaml
Entity ID:
Name:
Aliases:
Role:
Mention Count:
Confidence:
Evidence:
```

---

## Place

Extract:

Village

Street

Neighborhood

Harbor

School

Mosque

House

Farm

Sea

Field

---

## Time

Extract:

Exact year

Approximate year

Decade

Era

Season

Time of day

Age references

---

## Organization

Examples

Club

School

Association

Government

Religious institution

---

## Occupation

Examples

Fisherman

Teacher

Farmer

Merchant

Craftsman

---

## Object

Examples

Boat

Net

Book

Football

Pearl

Radio

Television

Document

---

## Event

Any action involving change.

Examples

Marriage

Championship

Migration

Opening

Flood

Fire

Death

Birth

---

## Quote

A sentence with independent documentary value.

---

## Story Candidate

A sequence of related knowledge units.

---

# Hidden Knowledge Detection

The framework must identify knowledge not explicitly highlighted.

Example

Guest says:

> "لم يكن عندنا كهرباء."

Possible extractions:

- Infrastructure history
- Daily life
- Historical period
- Community conditions

---

# Cultural Knowledge Extraction

Special category.

Includes:

Traditional expressions

Customs

Food

Clothing

Celebrations

Occupations

Religious practices

Local terminology

Oral traditions

Songs

Poems

Children's games

---

# Linguistic Knowledge

Extract

Nicknames

Local words

Rare vocabulary

Idioms

Metaphors

Pronunciation notes

Dialect-specific expressions

---

# Historical Knowledge

Extract

Historical claims

Historical memories

Historical dates

Historical uncertainty

Historical conflicts

---

# Educational Knowledge

Extract lessons.

Example

Guest describes learning fishing.

Knowledge

Traditional apprenticeship.

---

# Documentary Knowledge

Detect

Visual moments

Strong memories

Emotional turning points

Historical transitions

Identity moments

Community moments

---

# Knowledge Classification

Each extracted item receives:

```yaml
Knowledge ID:
Category:
Entity Type:
Importance:
Confidence:
Evidence:
Timestamp:
Source:
Verification Status:
```

---

# Knowledge Importance

Levels

Critical

High

Medium

Low

Background

---

# Knowledge Lifecycle

Every extracted item follows:

```text
Detected

↓

Verified

↓

Connected

↓

Indexed

↓

Published

↓

Archived

↓

Updated

↓

Never Deleted
```

---

# Duplicate Detection

Never create duplicate entities.

If:

"الحاج علي"

and

"أبو حسن"

refer to the same person,

Create one entity.

Store aliases.

---

# Ambiguity Handling

Unknown information becomes

```yaml
Status:
Requires Verification
```

Never fabricate.

---

# Cross-Interview Linking

When possible:

Automatically link knowledge with previous interviews.

Example

The same person appears in Episode 3 and Episode 18.

One entity.

Two evidence sources.

---

# Quality Metrics

The engine is evaluated by:

Entity Precision

Entity Recall

Duplicate Rate

False Positives

Historical Accuracy

Traceability

---

# Engine Deliverables

```text
Entity Database

↓

Knowledge Units

↓

Relationship Candidates

↓

Quote Candidates

↓

Story Candidates

↓

Historical Claims

↓

Research Questions

↓

Verification Tasks
```

---

# Engine Boundaries

This engine must NEVER:

- Suggest reels.
- Plan editing.
- Create AI prompts.
- Recommend graphics.
- Generate social posts.

Its only responsibility is extracting and structuring knowledge.

---

# Architecture Decision 009

## Atomic Knowledge Principle

وهنا أعتقد أننا وصلنا إلى القرار الذي سيجعل IIF مختلفًا عن أي نظام تحليل آخر.

**لا نخزن "المعلومات" كما وردت في الجمل.**

بل نفككها إلى **ذرات معرفة (Atomic Knowledge Units)**.

مثال:

> "في عام 1968 بدأنا نلعب في البرحة بعد المدرسة."

بدل تخزينها كسطر واحد، تتحول إلى عدة وحدات مستقلة:

- تاريخ: 1968
- نشاط: لعب كرة القدم
- مكان: البرحة
- زمن يومي: بعد المدرسة
- فئة: أطفال
- موضوع: رياضة
- سياق: الحياة الاجتماعية

كل واحدة تصبح قابلة للبحث، والربط، وإعادة الاستخدام.

---

## ملاحظة استراتيجية

أعتقد أننا الآن انتهينا من **مرحلة جمع المعرفة**.

الوثيقة التالية **لن تكون Story Engine** كما قد يبدو طبيعيًا.

بل أقترح أن تكون:

> **010_RELATIONSHIP_ENGINE.md**

لأن المعرفة وحدها ليست كافية. القيمة الحقيقية تبدأ عندما نربط الأشخاص بالأماكن، والأحداث بالسنوات، والقصص بالوثائق، والاقتباسات بالشخصيات. عندها فقط يصبح لدينا **Knowledge Graph** حقيقي يمكن البناء عليه في جميع المراحل اللاحقة.

## Prompt:
7/8/2026, 4:48:16 PM

التالي

## Response:
7/8/2026, 4:48:23 PM

ممتاز.

الآن وصلنا إلى المرحلة التي أعتقد أنها ستكون **الابتكار الحقيقي في IIF**.

معظم الأنظمة تستطيع استخراج الأشخاص والأماكن...

لكن القليل جدًا يستطيع **فهم العلاقات بينهم**.

وأنا أعتقد أن العلاقات أغلى من المعلومات نفسها.

---

