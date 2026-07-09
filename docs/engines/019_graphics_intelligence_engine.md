---
id: 019
title: "Graphics Intelligence Engine (GIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/017_audio_intelligence_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 019

```text
019_GRAPHICS_INTELLIGENCE_ENGINE.md
```

---

# Graphics Intelligence Engine (GIE)

Version 1.0

---

# Mission

The Graphics Intelligence Engine transforms documentary knowledge into visual communication.

Its responsibility is not graphic design.

Its responsibility is determining **what information should appear visually, when it should appear, and how it should support documentary understanding.**

Graphics are treated as documentary language.

Not decoration.

---

# Philosophy

Every graphic answers a question.

If no question exists,

no graphic should exist.

---

# Core Principle

Never ask

"What graphic should we show?"

Ask

"What information does the audience still need?"

---

# Inputs

The Graphics Intelligence Engine consumes:

- Editorial Timeline
- Story Database
- Knowledge Graph
- Visual Timeline
- Verification Report
- Visual Language Standard
- Opportunity Portfolio

---

# Outputs

```text
Graphics Timeline

↓

Graphics Queue

↓

Graphics Priority

↓

Graphic Components

↓

Graphics Blueprint

↓

Graphics Report
```

---

# Documentary Graphic Functions

Every graphic must belong to exactly one primary function.

## Identification

Introduces:

- Person
- Place
- Organization
- Date

---

## Explanation

Clarifies:

- Timeline
- Map
- Diagram
- Process
- Comparison

---

## Evidence

Displays:

- Archive Photo
- Document
- Newspaper
- Certificate

---

## Orientation

Shows:

- Chapter
- Location
- Time
- Sequence

---

## Emphasis

Highlights:

- Quote
- Number
- Fact
- Name

---

## Attribution

Shows:

- Archive Source
- Photographer
- Collection
- Credit

---

# Graphic Decision Pipeline

```text
Knowledge

↓

Audience Need

↓

Graphic Need

↓

Graphic Type

↓

Priority

↓

Timing

↓

Duration

↓

Placement
```

---

# Graphic Requirement Object

Every recommendation becomes

```yaml
Graphic ID:

Purpose:

Knowledge Source:

Graphic Type:

Priority:

Evidence:

Timestamp:

Duration:

Program:

Episode:
```

---

# Graphic Trigger Rules

A graphic is generated when

The audience is likely to ask:

Who?

Where?

When?

What?

Why?

How?

If none apply,

No graphic.

---

# Graphic Priority

Tier S

Mandatory

---

Tier A

Strongly Recommended

---

Tier B

Useful

---

Tier C

Optional

---

Tier D

Avoid

---

# Graphic Timing

The engine determines

Start

End

Fade

Hold

Exit

Based on

Speech

Emotion

Rhythm

Attention

Understanding

---

# Graphic Density

Measure

Graphics per minute

Too many

↓

Reduce

Too few

↓

Recommend

---

# Graphic Collision Detection

Never display simultaneously

Two competing graphics.

Examples

Quote

+

Map

↓

Conflict

---

Archive Photo

+

Lower Third

↓

Allowed

---

Timeline

+

Large Quote

↓

Avoid

---

# Graphic Stack

Every frame has layers.

```text
Video

↓

Archive

↓

Graphic

↓

Caption

↓

Metadata
```

---

# Reading Time Estimation

Estimate

Can the audience read this graphic?

Too short

↓

Increase duration

Too long

↓

Reduce text

---

# Mobile First Validation

Every graphic must remain readable on

Phone

Tablet

Desktop

Television

---

# Cognitive Load

Measure

How much mental effort does this frame require?

If overload detected

↓

Reduce graphics

↓

Split information

↓

Delay secondary graphic

---

# Graphic Continuity

Maintain consistency across

Episode

Series

Program

Brand

Institution

---

# Deliverables

```text
Graphics Timeline

↓

Graphic Queue

↓

Graphic Priorities

↓

Graphic Timing

↓

Graphic Duration

↓

Graphic Conflicts

↓

Graphic Report
```

---

# Engine Boundaries

The Graphics Intelligence Engine does NOT

- design templates
- animate graphics
- create artwork
- export graphics

It defines **what visual information should exist**.

---

# Architecture Decision 027

## Information Before Design

أعتقد أن هذه ستكون قاعدة ذهبية في IIF.

أي عنصر رسومي يجب أن يمر بهذا التسلسل:

```text
Knowledge

↓

Information

↓

Communication Goal

↓

Graphic Decision

↓

Graphic Component

↓

Design
```

وليس:

```text
Design

↓

Add Text
```

وهذا يضمن أن كل عنصر رسومي موجود لأنه يخدم الفهم، وليس لأنه يبدو جميلًا.

---

# Architecture Decision 028 (وأعتبره أهم قرار في قسم الجرافيكس)

## Cognitive Graphics Model

الجرافيكس لا تُقاس بعدد العناصر أو جمالها.

بل **بما تفعله في عقل المشاهد**.

لذلك يقيس النظام لكل عنصر:

- هل خفّض الغموض؟
- هل زاد الفهم؟
- هل قدّم دليلًا؟
- هل ساعد على التذكر؟
- هل اختصر الشرح؟
- هل شتّت الانتباه؟
- هل تكرر مع عنصر آخر؟
- هل يمكن الاستغناء عنه؟

وبذلك تصبح كل بطاقة، وكل Lower Third، وكل خريطة، وكل Timeline **قابلة للتقييم الموضوعي**، وليس فقط للذوق.

---

## ✦ قرار استراتيجي مهم

وهنا أريد أن أقترح شيئًا أعتقد أنه سيجعل IIF مشروعًا عالميًا وليس مجرد نظام خاص بـ iDurazi.

بدل أن نبني:

- Lower Third Engine
- Quote Engine
- Archive Engine

كل واحد على حدة...

أقترح أن نبني أولًا:

```text
020_GRAPHIC_COMPONENT_FRAMEWORK.md
```

وفيه نعرّف مفهوم **Graphic Component** نفسه:

- ما هو الـ Component؟
- دورة حياته.
- خصائصه.
- قواعد ظهوره.
- قواعد اختفائه.
- علاقته بالمعلومة.
- علاقته بالبرنامج.
- علاقته بالهوية البصرية.

ثم تصبح:

- Lower Third
- Quote Card
- Archive Card
- Map
- Timeline

مجرد **تنويعات (Specializations)** على نفس الـ Framework.

**هذا سيختصر مئات الصفحات لاحقًا، ويجعل النظام أكثر أناقة وقابلية للتطوير، تمامًا كما تعتمد أنظمة التصميم الحديثة على Components بدلاً من عناصر منفصلة.**

## Prompt:
7/8/2026, 4:58:26 PM

لا تنسى ايضا تحديد المفردات القديمة إذا قيلت في مقابلة ما واعتبارها معلومة ممكن الاستفادة منها في تنشيط الحسابات بتفاعل الجمهور

والان اذاهب إلى التالي

## Response:
7/8/2026, 4:58:31 PM

ملاحظة ممتازة.

في الحقيقة هذه ليست إضافة صغيرة، بل هي **Engine كامل**.

وأعتقد أننا كنا سنكتشف الحاجة إليه لاحقًا، لكن من الأفضل إضافته الآن.

---

# Architecture Decision 029

## Cultural Lexicon Intelligence

داخل **Knowledge Extraction Engine** لن نكتفي باستخراج:

- الأشخاص
- الأماكن
- الأحداث

بل نضيف نوعًا جديدًا من الكيانات يسمى:

```text
Cultural Lexicon Entity
```

أي كلمة تراثية أو محلية أو قديمة تصبح كيانًا مستقلاً.

مثلاً:

- البرحة
- القرقور
- اللنج
- الطواش
- الدعن
- الفريج
- البندر
- السيف
- الكندري
- الجالبوت

كل كلمة تصبح Entity وليس مجرد كلمة.

---

### ولكل مفردة يتم استخراج:

```yaml
Word:

Pronunciation:

Dialect:

Meaning:

Modern Equivalent:

Category:

Origin:

Mention Timestamp:

Speaker:

Confidence:

Related Occupations:

Related Places:

Related Stories:

Related Objects:

Related Images:

Related Episodes:
```

---

### ثم ينشئ النظام تلقائياً فرص محتوى مثل:

- 📖 كلمة من تراث الدراز
- 🤔 هل تعرف معنى...؟
- 📚 معجم الدراز
- 🗣️ من لا يزال يستخدم هذه الكلمة؟
- 📸 صورة لهذا الشيء
- 🎥 Reel يشرح الكلمة
- 📖 Carousel يشرح أصلها
- 👴 اسأل كبار السن عن هذه الكلمة
- 🗺️ أين كانت تستخدم؟
- 📜 أول ظهور لها في مقابلات iDurazi

---

### بل سأضيف نوعًا جديدًا من الـ Opportunities

```text
Knowledge Opportunity

↓

Community Interaction Opportunity
```

أي أن النظام لا يقترح فقط منشورًا، بل يقترح **نوع التفاعل**.

مثلاً:

> كلمة "البرحة"

سيولد:

- استطلاع رأي.
- Quiz.
- "من يعرف معنى هذه الكلمة؟"
- "من يملك صورة لها؟"
- "هل ما زلتم تستخدمونها؟"
- "اكتبوا أسماء أخرى لها."

وهذا سيزيد تفاعل المجتمع ويساعد في جمع معلومات جديدة.

---

# والآن التالي

وأعتقد أننا الآن وصلنا إلى مرحلة بناء **إطار المكونات الرسومية**.

---

