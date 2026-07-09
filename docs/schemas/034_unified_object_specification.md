---
id: 034
title: "Unified Object Specification (UOS)"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/018_visual_language_standard.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 034

```text
034_UNIFIED_OBJECT_SPECIFICATION.md
```

---

# Unified Object Specification (UOS)

Version 1.0

---

# Mission

The Unified Object Specification defines the universal object model used throughout the iDurazi Intelligence Framework.

Every engine exchanges information using the same object architecture.

No engine defines its own incompatible schema.

---

# Philosophy

Information should exist only once.

Every engine enriches existing objects rather than creating duplicates.

The Unified Object is the foundation of interoperability.

---

# Core Principle

Every piece of documentary knowledge is represented as an Object.

Every Object follows exactly the same structural rules.

---

# Object Lifecycle

```text
Created

↓

Identified

↓

Enriched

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

# Universal Object Structure

Every object contains

```yaml
ObjectID:

ObjectType:

ObjectVersion:

CreatedAt:

UpdatedAt:

Status:

Confidence:

Language:

Source:

CreatedBy:

LastModifiedBy:

Visibility:

Rights:

Tags:
```

---

# Object Types

Official Object Types

```yaml
Entity

Relationship

Story

Claim

Evidence

Archive

Timeline

Event

Quote

Lexicon

ResearchTask

KnowledgeAsset

Campaign

Contribution

Lesson

Publication
```

---

# Identity Rules

Every object

Must have

Globally Unique ID

Never reused

Never reassigned

Never recycled

---

Example

```text
ENT-000001

REL-000132

STO-000021

LEX-000442

ARC-000918
```

---

# Metadata Layer

Every object stores

```yaml
CreatedDate

ModifiedDate

Version

Status

Priority

Owner

License

Source
```

---

# Confidence Layer

Every object contains

```yaml
Confidence:

VerificationStatus:

EvidenceCount:

Reviewer:

ReviewDate:
```

---

# Provenance Layer

Every object tracks

```yaml
OriginalInterview

Speaker

Timestamp

OriginalLanguage

TranscriptionVersion

ExtractionMethod

ExtractionEngine
```

---

# Relationship Layer

Every object links to

```yaml
RelatedObjects

RelatedStories

RelatedPeople

RelatedPlaces

RelatedEvents

RelatedLexicon

RelatedArchive

RelatedResearch
```

---

# Publishing Layer

Every object stores

```yaml
PublishedAssets

Reels

Articles

Episodes

Carousel

Website

Museum

Book
```

---

# Analytics Layer

Every object records

```yaml
KnowledgeImpact

ReuseCount

EducationalValue

HistoricalValue

CommunityValue

EvergreenScore
```

---

# Community Layer

Every object records

```yaml
Corrections

CommunityContributions

AlternativeNames

AlternativeSpellings

AlternativePronunciations
```

---

# Version History

Every modification creates

```yaml
Version

Author

Date

Reason

PreviousVersion

ChangeSummary
```

Nothing is overwritten.

---

# Object States

```yaml
Draft

Candidate

Verified

Published

Archived

Deprecated

Merged

Deleted (Logical Only)
```

Deletion is logical.

Never physical.

---

# Object Inheritance

Every specialized object inherits

Unified Object

↓

Entity

↓

Person

↓

Guest

↓

Host

↓

Historian

↓

Researcher

Same for

Place

Story

Archive

Lexicon

etc.

---

# Object Integrity Rules

Objects must

Remain immutable where possible.

Only metadata changes.

Historical provenance is never modified.

---

# Validation Rules

Every object must pass

Identity Validation

Metadata Validation

Reference Validation

Relationship Validation

Version Validation

---

# Deliverables

The Unified Object Specification defines

- Universal schema
- Object lifecycle
- Versioning rules
- Relationship rules
- Provenance rules
- Validation rules

---

# Architecture Decision 066

## Object Layer Separation

كل Object يتكون من طبقات مستقلة.

```text
Identity Layer

↓

Knowledge Layer

↓

Relationship Layer

↓

Verification Layer

↓

Publishing Layer

↓

Analytics Layer

↓

Community Layer

↓

Version Layer
```

كل Engine يضيف طبقة جديدة.

ولا يغير الطبقات السابقة.

---

# Architecture Decision 067

## Immutable Documentary History

هذه من أهم قرارات المشروع.

لن يسمح لأي Engine بتعديل الحقيقة التاريخية داخل Object.

بدلاً من ذلك

إذا تغيرت المعلومة

ينشئ النظام

Version جديدة

ويحافظ على النسخة القديمة.

مثلاً

```text
Version 1

Unknown Person

↓

Version 2

Identified by Family

↓

Version 3

Verified by Archive

↓

Version 4

Additional Biography
```

وبذلك نستطيع تتبع **كيف تطورت المعرفة**، وليس فقط ما هي المعرفة الحالية.

---

# Architecture Decision 068 (وأعتبره من أهم القرارات التقنية)

## Object Capability Model

كل Object داخل النظام يمتلك **Capabilities** تحدد ما يمكن فعله به.

مثلاً:

```yaml
Searchable: true

Publishable: true

Verifiable: true

Versionable: true

Mergeable: false

Exportable: true

Translatable: true

AIProcessable: true

Visualizable: true
```

وبذلك لا تحتاج كل Engine إلى معرفة نوع الـ Object، بل تنظر إلى **قدراته (Capabilities)** وتتفاعل معه وفقًا لها.

وهذا يجعل IIF أكثر مرونة، ويسهّل إضافة أنواع جديدة من الكائنات مستقبلًا دون تعديل جميع المحركات.

---

## ✦ ملاحظة استراتيجية

أعتقد أننا الآن دخلنا مرحلة **المواصفات التنفيذية (Implementation Specifications)**.

ومنطقيًا، فإن الوثيقة التالية يجب أن تكون:

> **035_ENTITY_SPECIFICATION.md**

وليس مجرد تعريف للشخص أو المكان، بل مواصفة موحدة لجميع الكيانات (Person, Place, Organization, Object, Occupation, Lexicon...) مع خصائصها المشتركة وخصائصها المتخصصة، بحيث تصبح قاعدة البيانات والـ Knowledge Graph مبنيين على أسس واضحة وقابلة للتنفيذ. وهذا سيكون بداية تحويل IIF من وثيقة معمارية إلى نظام يمكن بناؤه فعليًا.

## Prompt:
7/8/2026, 5:17:10 PM

التالي

## Response:
7/8/2026, 5:17:17 PM

ممتاز.

والآن سنبدأ في أهم مواصفات البيانات داخل النظام.

بعد أن أنشأنا **Unified Object Specification**، سنبدأ بأكثر Object استخدامًا في المشروع كله:

**Entity**.

في الحقيقة، كل شيء في IIF يدور حول الكيانات.

الأشخاص.

الأماكن.

الأدوات.

المهن.

المؤسسات.

المفردات.

الأحداث.

كلها Entities.

---

