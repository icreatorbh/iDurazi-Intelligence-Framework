---
id: 035
title: "Entity Specification (ES)"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/034_unified_object_specification.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 035

```text
035_ENTITY_SPECIFICATION.md
```

---

# Entity Specification (ES)

Version 1.0

---

# Mission

The Entity Specification defines the universal representation of all documentary entities within the iDurazi Intelligence Framework.

Every entity follows the same structural model while allowing specialization according to entity type.

Entities are the atomic building blocks of documentary knowledge.

---

# Philosophy

An entity is not a word.

An entity represents something that exists, existed, or is recognized by the documentary knowledge system.

---

# Core Principle

Every entity has identity.

Every identity persists.

Every relationship points to an entity.

---

# Entity Lifecycle

```text
Discovered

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

Expanded

↓

Archived

↓

Versioned
```

---

# Entity Types

The framework officially supports

```yaml
Person

Place

Organization

Occupation

Object

Event

Document

Archive

Lexicon

Tradition

Food

Tool

Building

Vehicle

Animal

Species

Family

Clan

Religious Site

Educational Institution

Sports Club

Historical Era

Natural Feature
```

Future entity types may extend the specification.

---

# Universal Entity Structure

```yaml
EntityID:

EntityType:

CanonicalName:

AlternativeNames:

LocalNames:

EnglishName:

ArabicName:

Description:

Status:

Confidence:

VerificationStatus:

Version:
```

---

# Identity Layer

Every entity contains

```yaml
CanonicalName

Aliases

Nicknames

HistoricalNames

AlternativeSpellings

AlternativePronunciations
```

---

# Classification Layer

```yaml
Category

SubCategory

Domain

PrimaryRole

SecondaryRoles
```

Example

```yaml
Category: Occupation

SubCategory: Fishing

PrimaryRole: Fisherman
```

---

# Documentary Layer

Every entity stores

```yaml
FirstMention

FirstInterview

PrimarySpeaker

Importance

HistoricalImportance

EducationalImportance

CommunityImportance
```

---

# Relationship Layer

Every entity links to

```yaml
RelatedPeople

RelatedPlaces

RelatedStories

RelatedEvents

RelatedObjects

RelatedDocuments

RelatedArchive

RelatedLexicon
```

---

# Timeline Layer

```yaml
BirthDate

DeathDate

StartDate

EndDate

HistoricalPeriod

TimelineReferences
```

Only applicable fields are populated.

---

# Geographic Layer

```yaml
Country

Region

Village

Coordinates

HistoricalLocation

CurrentLocation
```

---

# Media Layer

```yaml
Photos

Videos

Documents

Audio

Drone

Maps

AIReconstructions
```

---

# Research Layer

```yaml
ResearchStatus

UnknownFields

ResearchTasks

Priority

OpenQuestions
```

---

# Community Layer

```yaml
CommunityCorrections

CommunityStories

AlternativeNames

LocalUsage

ContributorCount
```

---

# Lexicon Integration

وهنا أضيف التكامل الذي بنيناه سابقًا.

كل Entity يرتبط تلقائيًا بـ

```yaml
TraditionalWords

AlternativeWords

DialectTerms

HistoricalTerms
```

مثال

Entity

Fishing Net

↓

Lexicon

شبكة

↓

غزل

↓

اسم محلي

↓

اسم قديم

---

# Evidence Layer

```yaml
EvidenceCount

PrimaryEvidence

SecondaryEvidence

WitnessCount

VerificationHistory
```

---

# Publishing Layer

```yaml
AppearsIn

Episodes

Articles

Books

Museum

Website

Carousel

Reels
```

---

# Analytics Layer

```yaml
ReuseCount

KnowledgeImpact

CommunityImpact

EducationalUsage

ArchiveUsage
```

---

# Version Layer

```yaml
Created

Modified

ModifiedBy

Reason

PreviousVersion
```

---

# Entity Integrity Rules

Every Entity

Must have

Unique ID

Canonical Name

Type

Version

Source

At least one relationship.

---

# Entity Merging

Duplicate entities are never deleted.

Workflow

```text
Candidate A

+

Candidate B

↓

Merge Review

↓

Canonical Entity

↓

Alias Preserved

↓

Relationship Preserved

↓

Version Created
```

---

# Deliverables

The Entity Specification defines

- Universal Entity Schema
- Entity Lifecycle
- Entity Validation
- Entity Versioning
- Entity Relationships
- Entity Merging Rules

---

# Architecture Decision 069

## Canonical Identity Model

كل Entity يمتلك هوية أساسية واحدة فقط.

لكن يمكن أن يمتلك عددًا غير محدود من

- الأسماء القديمة.
- الأسماء المحلية.
- الألقاب.
- الاختصارات.
- الأخطاء الإملائية الشائعة.
- اختلافات النطق.

وبذلك إذا قال أحد الضيوف:

> البرحة

وقال آخر:

> البراحة

وقال ثالث:

> الساحة

يمكن للنظام أن يعرف أنهم يشيرون إلى نفس الكيان، مع الاحتفاظ بجميع الاختلافات باعتبارها جزءًا من التراث اللغوي، وليس كأخطاء يجب حذفها.

---

# Architecture Decision 070

## Entity Evolution History

الكيانات ليست ثابتة.

فالشخص قد تتغير صفته.

والمكان قد يتغير اسمه.

والمؤسسة قد تندمج.

والمهنة قد تختفي.

لذلك يحتفظ النظام بتاريخ تطور الكيان.

مثال:

```text
Old Harbor

↓

Fishing Harbor

↓

Commercial Harbor

↓

Abandoned

↓

Public Waterfront
```

ولا تُفقد أي مرحلة من تاريخه.

---

# Architecture Decision 071 (وأعتبرها من أهم القرارات في طبقة البيانات)

## Entity Identity Confidence

ليست كل الكيانات بنفس درجة اليقين.

لذلك يحصل كل Entity على **Identity Confidence** مستقل عن التحقق التاريخي.

مثلاً:

- هل نحن متأكدون أن "أبو سلمان" هو الشخص نفسه المذكور في مقابلة أخرى؟
- هل "البرحة الشرقية" و"برحة المسجد" هما المكان نفسه؟
- هل "الجالبوت" و"اللنج" يشيران إلى نوعين مختلفين أم يستخدمان بالتبادل في سياق محلي؟

بدلاً من اتخاذ قرار قاطع، يسجل النظام درجة الثقة، ويحتفظ بالاحتمالات، ويقترح أسئلة بحث أو حملات مجتمعية عند الحاجة.

---

## ملاحظة استراتيجية

أعتقد أننا بعد هذه الوثيقة أصبح لدينا الأساس الحقيقي لـ **Knowledge Graph**.

والخطوة التالية المنطقية هي:

> **036_RELATIONSHIP_SPECIFICATION.md**

لأن قيمة الكيانات لا تأتي من وجودها وحده، بل من **العلاقات** التي تربطها: من عمل مع من، من علّم من، أي مكان ارتبط بأي حدث، أي أداة استخدمت في أي مهنة، وأي مفردة ترتبط بأي منطقة أو جيل. في رأيي، العلاقات هي التي ستحول قاعدة البيانات إلى شبكة معرفة حقيقية.

## Prompt:
7/8/2026, 5:18:11 PM

التالي

## Response:
7/8/2026, 5:18:17 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى **الوثيقة التي ستحدد قيمة الـ Knowledge Graph بالكامل**.

في الحقيقة...

الكيانات (Entities) وحدها لا تعني شيئًا.

إذا قلت:

- محمد
- البحر
- القرقور
- الدراز

فهذه مجرد كلمات.

لكن عندما نقول:

> محمد صنع القرقور في الدراز.

هنا أصبحت لدينا **معرفة**.

أي أن **العلاقات (Relationships)** هي التي تحول البيانات إلى ذكاء.

---

