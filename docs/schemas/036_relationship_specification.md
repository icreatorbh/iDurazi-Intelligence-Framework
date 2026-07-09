---
id: 036
title: "Relationship Specification (RS)"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/035_entity_specification.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 036

```text
036_RELATIONSHIP_SPECIFICATION.md
```

---

# Relationship Specification (RS)

Version 1.0

---

# Mission

The Relationship Specification defines how entities connect within the iDurazi Intelligence Framework.

Relationships transform isolated entities into documentary knowledge.

Every relationship carries meaning.

---

# Philosophy

Knowledge is not stored in entities.

Knowledge emerges from relationships.

---

# Core Principle

Everything is connected.

Every relationship must be explicit.

Nothing is implied.

---

# Relationship Lifecycle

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

Expanded

↓

Versioned

↓

Archived
```

---

# Universal Relationship Structure

```yaml
RelationshipID:

RelationshipType:

SourceEntity:

TargetEntity:

Direction:

Confidence:

VerificationStatus:

CreatedAt:

UpdatedAt:

Status:

EvidenceCount:
```

---

# Relationship Categories

## Family

Parent Of

Child Of

Sibling Of

Married To

Grandparent Of

Relative Of

---

## Professional

Worked With

Worked For

Employer Of

Colleague Of

Teacher Of

Student Of

Coach Of

Player Of

---

## Geographic

Lives In

Born In

Worked In

Occurred In

Built In

Located At

---

## Historical

Founded

Participated In

Witnessed

Created

Owned

Destroyed

Restored

---

## Documentary

Mentioned With

Interviewed By

Appears In

Referenced By

Supported By

Contradicted By

---

## Cultural

Uses Word

Knows Tradition

Practices

Belongs To

Inherited From

Explains

---

## Temporal

Before

After

During

Contemporary With

---

# Relationship Object

```yaml
RelationshipID:

Source:

Target:

Relationship:

Strength:

Confidence:

Evidence:

Timeline:

Notes:
```

---

# Direction Rules

Relationships may be

One-way

```text
Teacher

↓

Student
```

---

or

Two-way

```text
Married

↔

Married
```

---

# Relationship Strength

Every relationship receives

Weak

Moderate

Strong

Very Strong

Confirmed

---

# Relationship Confidence

Independent from strength.

Example

```text
Strong Relationship

Low Confidence
```

is allowed.

---

# Relationship Evidence

Every relationship stores

```yaml
InterviewReferences

ArchiveReferences

DocumentReferences

WitnessReferences

CommunityReferences
```

---

# Relationship Timeline

Relationships may change.

Example

```text
Worked At

1970

↓

Retired

1998
```

Never overwrite history.

---

# Multi-Role Relationships

One entity may have multiple relationships.

Example

```text
Person

↓

Teacher

↓

Coach

↓

Committee Member

↓

Research Contributor
```

Each relationship remains independent.

---

# Relationship Context

Every relationship stores

Why does it exist?

Example

```yaml
Relationship:

WorkedWith

Context:

Fishing Cooperative

Years:

1974–1982
```

---

# Relationship Network

Every relationship belongs to

Knowledge Graph

Story Graph

Research Graph

Archive Graph

Community Graph

Publishing Graph

---

# Relationship Integrity

Never create inferred relationships as facts.

Inference is stored separately.

---

# Missing Relationships

The engine continuously searches for

Disconnected entities

Missing parents

Missing locations

Missing organizations

Missing timelines

Generate

Research Tasks

---

# Relationship Evolution

Example

```text
Guest

↓

Friend

↓

Business Partner

↓

Historical Witness

↓

Archive Contributor
```

Every stage is preserved.

---

# Relationship Validation

Every relationship passes

Identity Validation

Timeline Validation

Evidence Validation

Conflict Validation

Version Validation

---

# Deliverables

The Relationship Specification defines

- Universal Relationship Schema
- Relationship Lifecycle
- Validation Rules
- Confidence Model
- Evolution Model
- Evidence Model

---

# Architecture Decision 072

## Typed Relationship System

ليس كل رابط بين كيانين متساويًا.

لذلك لا يستخدم النظام علاقة عامة مثل:

```text
Related To
```

إلا كحل أخير.

بل يعتمد مجموعة علاقات دقيقة ومحددة.

مثلاً:

بدلاً من

```text
محمد

↓

Related To

↓

ميناء الدراز
```

يصبح

```text
محمد

↓

Worked At

↓

ميناء الدراز
```

أو

```text
محمد

↓

Built

↓

Boat
```

أو

```text
محمد

↓

Founded

↓

Diraz Club
```

وهذا يجعل الرسم البياني غنيًا بالمعنى، وليس مجرد شبكة روابط.

---

# Architecture Decision 073

## Relationship Provenance

كل علاقة يجب أن تحمل مصدرها.

مثلاً:

```yaml
Relationship:

TeacherOf

Evidence:

Interview 07

Timestamp:

18:41

Speaker:

Guest

Verified:

School Archive

Confidence:

0.94
```

أي أنه يمكن دائمًا الإجابة على سؤال:

> **كيف عرف النظام أن هذين الكيانين مرتبطان؟**

---

# Architecture Decision 074

## Relationship Decay & Evolution

وهذه إضافة أعتقد أنها ستكون فريدة.

ليست كل العلاقات دائمة.

مثلاً:

- عضو في لجنة.
- مدرب فريق.
- مدير مدرسة.
- رئيس نادٍ.

كلها علاقات **مرتبطة بزمن**.

بينما:

- ابن.
- أخ.
- مولود في.
- مؤسس.

هي علاقات **دائمة**.

لذلك يحصل كل Relationship على خاصية جديدة:

```yaml
RelationshipNature:

Permanent

Temporary

Historical

Recurring

Seasonal
```

وبذلك يمكن للنظام أن يميز بين:

- العلاقة التي انتهت.
- العلاقة التي لا تزال قائمة.
- العلاقة التي تتكرر موسميًا (مثل موسم الغوص أو الصيد).
- العلاقة التي أصبحت جزءًا من التاريخ.

---

## ✦ ملاحظة استراتيجية

أعتقد أننا الآن أصبح لدينا:

- مواصفة الكائنات.
- مواصفة الكيانات.
- مواصفة العلاقات.

والخطوة التالية المنطقية هي:

> **037_KNOWLEDGE_OBJECT_SPECIFICATION.md**

وهذه ستكون الوثيقة التي تعرّف **ما هي المعرفة نفسها** داخل IIF، وكيف تتحول مجموعة من الكيانات والعلاقات والأدلة إلى **Knowledge Object** يمكن التحقق منه، ونشره، وربطه، وإعادة استخدامه عبر جميع محركات النظام. وبرأيي، ستكون هذه الوثيقة هي قلب طبقة البيانات بأكملها.

## Prompt:
7/8/2026, 5:19:02 PM

التالي

## Response:
7/8/2026, 5:19:11 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى **أهم مواصفة بيانات في المشروع كله**.

لأن كل ما بنيناه حتى الآن (Entities + Relationships + Stories + Verification + Archive...) ينتهي في شيء واحد.

**Knowledge Object**

وهذا هو الكائن الذي ستتعامل معه جميع الـ Engines.

إذا صممناه جيدًا...

فسيصبح IIF قابلًا للتوسع لعشرات السنين.

---

