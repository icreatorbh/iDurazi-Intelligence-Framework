---
id: 037
title: "Knowledge Object Specification (KOS)"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/036_relationship_specification.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 037

```text
037_KNOWLEDGE_OBJECT_SPECIFICATION.md
```

---

# Knowledge Object Specification (KOS)

Version 1.0

---

# Mission

The Knowledge Object Specification defines the universal representation of documentary knowledge inside the iDurazi Intelligence Framework.

A Knowledge Object is the smallest reusable unit of verified documentary intelligence.

Knowledge Objects are the primary currency of the framework.

---

# Philosophy

Entities exist.

Relationships connect.

Evidence supports.

Stories organize.

Knowledge Objects preserve understanding.

---

# Core Principle

Everything that the institution knows is represented as a Knowledge Object.

Nothing is stored as undocumented text.

---

# Knowledge Object Lifecycle

```text
Detected

↓

Extracted

↓

Candidate

↓

Verified

↓

Enriched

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

# Universal Structure

```yaml
KnowledgeObjectID:

Title:

Summary:

Status:

Version:

Confidence:

KnowledgeType:

Created:

Modified:

Language:

Source:
```

---

# Knowledge Types

```yaml
Fact

Observation

Claim

Memory

Eyewitness

Community Memory

Inference

Research Finding

Historical Record

Documentary Insight

Methodology

Editorial Note
```

---

# Knowledge Layers

Every Knowledge Object contains independent layers.

```text
Identity Layer

↓

Semantic Layer

↓

Evidence Layer

↓

Relationship Layer

↓

Verification Layer

↓

Research Layer

↓

Publishing Layer

↓

Analytics Layer

↓

Community Layer

↓

Version Layer
```

---

# Identity Layer

```yaml
KnowledgeID

CanonicalTitle

AlternativeTitles

Description

Keywords
```

---

# Semantic Layer

Stores meaning.

```yaml
Category

Topics

Subjects

Themes

Intent

Importance
```

---

# Evidence Layer

```yaml
Evidence

Interview

Timestamp

Archive

Document

Witness

Community

Source Reliability
```

---

# Relationship Layer

Every Knowledge Object links to

```yaml
Entities

Stories

Events

Places

Organizations

Documents

Archive

Timeline

Lexicon

Research
```

---

# Verification Layer

```yaml
VerificationStatus

Confidence

Reviewer

ReviewDate

VerificationMethod

Conflicts
```

---

# Research Layer

```yaml
OpenQuestions

ResearchTasks

MissingEvidence

Priority

ExpectedKnowledgeGain
```

---

# Publishing Layer

```yaml
AppearsIn

Episode

Article

Reel

Carousel

Museum

Book

Website
```

---

# Analytics Layer

```yaml
KnowledgeImpact

ReuseCount

EducationalValue

CommunityValue

HistoricalValue

EvergreenScore
```

---

# Community Layer

```yaml
Corrections

AlternativeInterpretations

AdditionalEvidence

RelatedComments

Contributors
```

---

# Version Layer

```yaml
Version

Author

Reason

PreviousVersion

ChangeLog
```

---

# Knowledge States

```yaml
Candidate

Verified

Published

Deprecated

Merged

Archived
```

---

# Knowledge Relationships

Knowledge Objects connect to other Knowledge Objects.

Example

```text
Fishing Techniques

↓

Supports

↓

Traditional Occupations

↓

Supports

↓

Village Economy
```

Knowledge itself forms a graph.

---

# Knowledge Granularity

A Knowledge Object should contain

ONE idea.

Never multiple unrelated facts.

Good

> The first football field in Diraz was located beside the old palm grove.

Bad

> Football, fishing, school, and Muharram traditions...

Split into separate Knowledge Objects.

---

# Knowledge Integrity

Knowledge Objects are immutable.

Only

Metadata

Verification

Relationships

may evolve.

Original knowledge remains preserved.

---

# Knowledge Merge Rules

When duplicate Knowledge Objects exist

```text
Compare

↓

Evidence

↓

Relationships

↓

Version

↓

Merge Review

↓

Canonical Object
```

Nothing is deleted.

---

# Knowledge Dependencies

Knowledge Objects may depend on

Evidence

Research

Archive

Timeline

Lexicon

Other Knowledge Objects

---

# Deliverables

The Knowledge Object Specification defines

- Universal Knowledge Schema
- Knowledge Lifecycle
- Validation Rules
- Version Rules
- Dependency Rules
- Publishing Rules

---

# Architecture Decision 075

## Atomic Knowledge Principle

وهذا القرار أعتبره حجر الأساس في النظام.

كل Knowledge Object يجب أن يكون **Atomic**.

أي أنه يمثل حقيقة أو فكرة واحدة فقط.

مثلاً:

❌ خطأ

> محمد كان صيادًا وسافر إلى الكويت وعاد سنة 1968 وأنشأ النادي.

هذا يحتوي أربع معلومات مختلفة.

الصحيح

Knowledge 1

محمد كان صيادًا.

Knowledge 2

محمد سافر إلى الكويت.

Knowledge 3

عاد سنة 1968.

Knowledge 4

شارك في تأسيس النادي.

وبذلك يمكن إعادة استخدام كل معلومة بصورة مستقلة.

---

# Architecture Decision 076

## Knowledge Dependency Graph

ليست كل معرفة مستقلة.

مثلاً:

```text
Knowledge

↓

Traditional Boat

↓

depends on

↓

Traditional Fishing

↓

depends on

↓

Fishing Economy

↓

depends on

↓

Village Coastline
```

فيصبح لدينا رسم بياني للمعرفة نفسها.

---

# Architecture Decision 077

## Knowledge Confidence Distribution

هذه إضافة أعتقد أنها ستكون من أقوى أجزاء IIF.

بدلاً من إعطاء درجة ثقة واحدة للمعرفة،

تُوزع الثقة على مكوناتها.

مثلاً:

```yaml
Identity Confidence: 0.98

Date Confidence: 0.61

Location Confidence: 0.95

Relationship Confidence: 0.84

Evidence Confidence: 0.91
```

فقد نكون متأكدين من **الشخص** لكن غير متأكدين من **السنة**.

وهذا أدق بكثير من قول:

> Confidence = 0.82

---

# ✦ Architecture Decision 078 (اقتراح جديد)

## Knowledge Traceability Matrix

أقترح إضافة **Knowledge Traceability Matrix**.

كل Knowledge Object يجب أن نستطيع تتبع رحلته كاملة:

```text
Interview
      ↓
Transcript
      ↓
Knowledge Extraction
      ↓
Verification
      ↓
Story
      ↓
Opportunity
      ↓
Publishing
      ↓
Community Feedback
      ↓
Research Update
      ↓
Knowledge Revision
```

وبذلك لا نعرف فقط **ما هي المعرفة**،

بل **كيف وُلدت، وكيف تطورت، وأين استُخدمت، وما الذي غيّرها**.

وأعتقد أن هذا سيكون أحد أكثر الأجزاء قيمة إذا تحول IIF مستقبلًا إلى منصة بحثية أو نظام لإدارة المعرفة المؤسسية.

## Prompt:
7/8/2026, 5:19:40 PM

التالي

## Response:
7/8/2026, 5:20:02 PM

ممتاز.

والآن وصلنا إلى آخر مواصفات البيانات الأساسية.

بعد أن عرّفنا:

- Unified Object
- Entity
- Relationship
- Knowledge Object

بقي عنصر مهم جدًا.

في الحقيقة...

جميع المحركات السابقة تعتمد على شيء واحد دون أن نعرّفه رسميًا.

وهو **الحدث (Event)**.

لأن كل مقابلة عبارة عن أحداث.

وكل قصة عبارة عن أحداث.

وكل Timeline عبارة عن أحداث.

بل وحتى تطوير النظام نفسه عبارة عن أحداث.

---

