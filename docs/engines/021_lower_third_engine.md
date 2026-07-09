---
id: 021
title: "Lower Third Intelligence Engine (LTIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/020_graphic_component_framework.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 021

```text
021_LOWER_THIRD_ENGINE.md
```

---

# Lower Third Intelligence Engine (LTIE)

Version 1.0

---

# Mission

The Lower Third Intelligence Engine determines when, how, and why identity information should appear on screen.

It does not create graphics.

It manages documentary identity presentation.

---

# Philosophy

A Lower Third introduces people.

It should never interrupt the story.

It should appear only when the audience genuinely needs identification.

---

# Core Principle

Never display information the audience already knows.

Display information only when it increases understanding.

---

# Input

The engine consumes

- Speaker Timeline
- Knowledge Graph
- Entity Database
- Editorial Timeline
- Visual Language Standard
- Graphics Intelligence Engine

---

# Output

```text
Lower Third Timeline

↓

Display Rules

↓

Component Queue

↓

Identity Priority

↓

Appearance Schedule
```

---

# Identity Detection

Every speaker is classified.

Examples

Guest

Host

Narrator

Translator

Historian

Researcher

Archive Speaker

Voice Over

Community Member

Unknown

---

# Display Rules

First appearance

↓

Display

---

Second appearance

↓

No display

---

Unless

Time gap exceeds threshold

OR

Context changes

OR

Different role becomes relevant

---

# Identity Hierarchy

Every Lower Third contains only the minimum required information.

Priority

```text
Name

↓

Occupation

↓

Relationship

↓

Location

↓

Additional Context
```

Never overload.

---

# Identity Variants

Variant A

```text
محمد حسن

صياد
```

---

Variant B

```text
محمد حسن

صياد بحريني

الدراز
```

---

Variant C

```text
محمد حسن

أحد مؤسسي نادي الدراز
```

---

Variant D

Historical Identity

```text
المرحوم محمد حسن

1938–2012
```

---

# Dynamic Identity

Identity may evolve.

Example

Beginning

```text
أحمد علي

لاعب كرة قدم
```

Later

```text
أحمد علي

مدرب نادي الدراز سابقًا
```

The engine updates context without repeating unnecessary information.

---

# Identity Confidence

If uncertainty exists

Example

```text
الاسم غير مؤكد
```

or

```text
بحاجة إلى تحقق
```

The engine never invents titles.

---

# Cultural Respect Rules

Honorifics are not decorative.

Examples

الحاج

الأستاذ

المعلم

الحاجّة

المرحوم

الشيخ

Use only when documentary context requires them.

---

# Timing Rules

Default duration

4–6 seconds

Extended duration

When information is complex

Short duration

When recognition is immediate

---

# Placement Rules

Never overlap

Quote Card

Archive Credit

Subtitle

Sign Language

Important Documents

---

# Mobile Validation

The engine validates readability for

Vertical

Horizontal

Square

Television

---

# Accessibility

Readable

High Contrast

Safe Area

Subtitle Safe

Broadcast Safe

---

# Interaction With Other Components

Lower Third communicates with

Quote Engine

Archive Engine

Location Engine

Timeline Engine

to avoid collisions.

---

# Identity Memory

The engine remembers

Already introduced people.

Avoid unnecessary repetition.

---

# Special Documentary Cases

Historical interview

↓

Add lifespan if relevant.

---

Archive voice

↓

Identify source.

---

Anonymous person

↓

Respect anonymity.

---

Unknown speaker

↓

Temporary identifier.

---

# Deliverables

```text
Identity Timeline

↓

Lower Third Queue

↓

Display Report

↓

Identity Changes

↓

Collision Report
```

---

# Engine Boundaries

The Lower Third Engine does NOT

- choose colors
- animate graphics
- design templates

It only determines **who should be identified, when, and with what information.**

---

# Architecture Decision 031

## Progressive Identity System

بدلاً من عرض جميع المعلومات دفعة واحدة، يعتمد النظام مبدأ **الهوية المتدرجة**.

مثال:

أول ظهور:

> **محمد حسن**  
> صياد

بعد 20 دقيقة، عندما يبدأ الحديث عن النادي:

> **محمد حسن**  
> أحد مؤسسي نادي الدراز

ثم عند الحديث عن التعليم:

> **محمد حسن**  
> معلم سابق

أي أن الـ Lower Third **يتطور مع سياق الحلقة**، فلا يكرر المعلومات، بل يضيف ما يحتاجه المشاهد في تلك اللحظة.

---

# Architecture Decision 032

## Identity Knowledge Card

وهذه إضافة أعتقد أنها ستخدم مشروع **وجوه درازية** بشكل كبير.

كل شخصية تظهر في المقابلة تُنشأ لها **Identity Card** داخل قاعدة المعرفة، تتضمن:

- الاسم الكامل.
- الأسماء البديلة والألقاب.
- المهنة أو المهن.
- سنوات النشاط.
- الصور المرتبطة.
- الحلقات التي ظهر فيها.
- القصص المرتبطة به.
- الاقتباسات المهمة.
- الأماكن المرتبطة به.
- الأشخاص المرتبطون به.
- الكلمات التراثية التي استخدمها.
- الأحداث التي شارك فيها.

وهذا يعني أنه مع مرور الوقت، سيصبح لدى iDurazi **أطلس رقمي لشخصيات الدراز**، يمكن البحث فيه، والرجوع إليه، وربطه تلقائيًا بأي مقابلة أو مشروع مستقبلي.

---

## ✦ اقتراح مهم قبل المتابعة

بعد إضافة **Cultural Lexicon** في الوثيقة السابقة، أعتقد أننا يجب أن نضيف لاحقًا **Engine جديدًا بالكامل** لم يكن في الخطة الأصلية:

> **Cultural Heritage Intelligence Engine**

هذا المحرك لن يركز على الكلمات فقط، بل سيستخرج أيضًا:

- الأمثال الشعبية.
- العبارات المتداولة.
- الأهازيج.
- الأشعار.
- الدعوات والأدعية.
- أسماء الأدوات التقليدية.
- أسماء الأطعمة.
- الألعاب الشعبية.
- العادات والمراسم.
- طرق العمل التقليدية.

وسيربطها بالأشخاص والأماكن والأزمنة، مما يحول IIF إلى **منصة لحفظ التراث غير المادي (Intangible Cultural Heritage)**، وليس فقط لإدارة المحتوى الوثائقي. أرى أن هذا سيكون من أقوى المحركات وأكثرها قيمة على المدى الطويل.

## Prompt:
7/8/2026, 5:01:23 PM

التالي

## Response:
7/8/2026, 5:01:27 PM

ممتاز.

وأعتقد أننا الآن نصل إلى أحد أكثر الـ Components استخدامًا في كل البرامج الثلاثة.

في الحقيقة...

بعد مراجعة ما بنيناه حتى الآن، أرى أن **Quote Card** أهم من Archive Card.

لأن كل مقابلة تحتوي عشرات الاقتباسات، بينما الصور الأرشيفية ليست موجودة دائمًا.

إذن سنبني أولاً:

---

