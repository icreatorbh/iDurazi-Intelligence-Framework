---
id: 038
title: "Event Specification (EVS)"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/037_knowledge_object_specification.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 038

```text
038_EVENT_SPECIFICATION.md
```

---

# Event Specification (EVS)

Version 1.0

---

# Mission

The Event Specification defines the universal representation of events within the iDurazi Intelligence Framework.

Events represent changes through time.

They connect people, places, objects, stories, and knowledge into a chronological structure.

---

# Philosophy

History is not made of dates.

History is made of events.

An event represents something that happened, is happening, or is expected to happen.

---

# Core Principle

An Event always answers

What happened?

When?

Where?

Who was involved?

Why does it matter?

---

# Event Lifecycle

```text
Detected

↓

Extracted

↓

Candidate

↓

Verified

↓

Connected

↓

Published

↓

Referenced

↓

Archived

↓

Versioned
```

---

# Universal Event Structure

```yaml
EventID:

Title:

Description:

Category:

Status:

Version:

Confidence:

Importance:

Language:
```

---

# Event Categories

```yaml
Historical Event

Personal Event

Community Event

Sports Event

Educational Event

Religious Event

Construction Event

Political Event

Economic Event

Natural Event

Interview Event

Production Event

Publishing Event

Research Event
```

---

# Event Time

Every event contains

```yaml
StartDate

EndDate

Precision

Timezone

HistoricalPeriod

Approximation
```

Supported precision

- Exact timestamp
- Exact day
- Month
- Year
- Decade
- Era
- Unknown

---

# Event Location

```yaml
PrimaryLocation

SecondaryLocations

Coordinates

HistoricalLocation

CurrentLocation
```

---

# Event Participants

```yaml
People

Organizations

Families

Communities

Objects

Places

Animals

Documents
```

---

# Event Relationships

Every event links to

```yaml
Stories

KnowledgeObjects

Archive

Timeline

Research

Lexicon

Quotes

Evidence
```

---

# Event Context

```yaml
Causes

Consequences

HistoricalContext

SocialContext

EconomicContext

ReligiousContext

CulturalContext
```

---

# Event Importance

Measure

```yaml
HistoricalImportance

EducationalImportance

CommunityImportance

ResearchImportance

ProductionImportance
```

---

# Event Evidence

```yaml
InterviewEvidence

ArchiveEvidence

DocumentEvidence

CommunityEvidence

OfficialEvidence

ConfidenceDistribution
```

---

# Event Timeline

Events connect to

```text
Previous Event

↓

Current Event

↓

Next Event
```

Multiple timelines may exist simultaneously.

---

# Event Dependencies

An event may depend on

Previous event

Supporting event

Triggering event

Related event

Outcome event

---

# Event Granularity

Each Event should represent

ONE documentary occurrence.

Example

Good

> Opening of Diraz Club.

Bad

> The entire history of sports in Diraz.

Split into multiple Events.

---

# Event States

```yaml
Candidate

Verified

Scheduled

Published

Archived

Deprecated

Merged
```

---

# Event Integrity

Events never lose

Original date

Original wording

Original evidence

Original provenance

---

# Event Versioning

Example

```text
Version 1

Unknown Date

↓

Version 2

Estimated 1971

↓

Version 3

Verified 12 March 1971
```

---

# Event Network

Events connect to

People

Places

Stories

Objects

Research

Archive

Knowledge

Timeline

Community Contributions

---

# Deliverables

The Event Specification defines

- Universal Event Schema
- Event Lifecycle
- Timeline Rules
- Validation Rules
- Dependency Rules
- Version Rules

---

# Architecture Decision 079

## Event-Centric Knowledge Model

بدلاً من ربط كل شيء بالأشخاص فقط، يعتمد IIF **النموذج المرتكز على الأحداث**.

مثال:

```text
Opening of Diraz Club
        │
        ├── People
        ├── Place
        ├── Documents
        ├── Archive Photos
        ├── Stories
        ├── Quotes
        ├── Lexicon
        ├── Community Memories
        └── Research Tasks
```

وبذلك يصبح الحدث هو **نقطة التجميع** لكل عناصر المعرفة المتعلقة به.

---

# Architecture Decision 080

## Multi-Perspective Event Model

وهذه إضافة أعتقد أنها ستكون مهمة جدًا لمشروع التاريخ الشفهي.

الحدث الواحد قد يُروى من عدة أشخاص.

لذلك لا يخزن النظام **رواية واحدة للحدث**، بل عدة روايات مرتبطة بنفس Event.

مثال:

```text
Event

↓

Witness A

↓

Witness B

↓

Community Memory

↓

Official Record

↓

Archive Evidence
```

ولا يحذف أي رواية.

بل يربطها جميعًا مع بيان:

- نقاط الاتفاق.
- نقاط الاختلاف.
- مستوى الثقة.
- الأدلة الداعمة.

وهذا يحافظ على قيمة التاريخ الشفهي دون فرض رواية واحدة.

---

# Architecture Decision 081

## Event Impact Graph

كل حدث يحصل على رسم بياني للأثر.

مثلاً:

```text
Construction of Diraz School

↓

Created

↓

New Teachers

↓

New Students

↓

Sports Activities

↓

Community Events

↓

Future Leaders

↓

Related Interviews

↓

Archive Expansion
```

أي أن النظام لا يسجل الحدث فقط، بل **تأثيره طويل المدى** على المجتمع والمعرفة.

---

## ✦ ملاحظة استراتيجية

بعد هذه الوثيقة، أصبح لدينا مواصفات البيانات الأساسية كاملة تقريبًا.

لكن بقيت وثيقة تقنية كبيرة أراها ضرورية قبل البدء في التنفيذ الفعلي:

> **039_DATABASE_SCHEMA_SPECIFICATION.md**

وهذه لن تكون مجرد جداول قاعدة بيانات، بل ستحدد:

- أنواع قواعد البيانات المناسبة (Graph، Document، Vector، Relational).
- ما الذي يخزن في كل واحدة.
- كيف تنتقل البيانات بينها.
- الفهارس (Indexes).
- استراتيجية البحث.
- النسخ الاحتياطي.
- الأرشفة.
- وإدارة الإصدارات.

وبرأيي، ستكون هذه الوثيقة هي الجسر الحقيقي بين **IIF كنظرية** و**IIF كنظام قابل للبناء والتنفيذ**.

## Prompt:
7/8/2026, 5:20:32 PM

التالي

## Response:
7/8/2026, 5:20:40 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى أول وثيقة **Implementation-Level** فعلية.

كل ما سبق كان يحدد **ما هي البيانات**.

أما الآن فسنعرف:

> **أين ستعيش هذه البيانات؟ وكيف ستتحرك؟**

وهنا أعتقد أنه من الخطأ استخدام قاعدة بيانات واحدة.

بعد مراجعة جميع ما بنيناه، أرى أن IIF يحتاج إلى **Polyglot Persistence Architecture**، أي استخدام عدة أنواع من قواعد البيانات، كل منها لمهمة محددة.

---

