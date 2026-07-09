---
id: 022
title: "Quote Card Intelligence Engine (QCIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/021_lower_third_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 022

```text
022_QUOTE_CARD_ENGINE.md
```

---

# Quote Card Intelligence Engine (QCIE)

Version 1.0

---

# Mission

The Quote Card Intelligence Engine identifies documentary statements that deserve independent visual presentation.

Its responsibility is not selecting beautiful sentences.

Its responsibility is identifying statements with documentary value.

A Quote Card preserves knowledge.

Not decoration.

---

# Philosophy

Not every sentence deserves attention.

Not every emotional sentence deserves a Quote Card.

Only documentary knowledge with lasting value becomes a Quote Card.

---

# Core Principle

A Quote Card must still have value if viewed alone five years later.

If the quote depends entirely on surrounding context,

it should remain inside the interview.

---

# Inputs

The engine consumes

- Story Database
- Knowledge Graph
- Editorial Timeline
- Verification Report
- Emotion Timeline
- Opportunity Portfolio

---

# Outputs

```text
Quote Candidates

↓

Quote Ranking

↓

Quote Cards

↓

Publishing Opportunities

↓

Knowledge References
```

---

# Quote Categories

Every quote belongs to one primary category.

## Historical

Example

> أول ملعب في الدراز كان هنا.

---

## Documentary

Example

> لم يكن أحد يتوقع أن يتحول المكان إلى نادٍ.

---

## Emotional

Example

> بكيت يوم تركت البحر.

---

## Educational

Example

> الصيد لا يُتعلم من الكتب.

---

## Cultural

Example

> كنا نسميها "البرحة".

---

## Philosophical

Example

> الإنسان يرحل لكن أثره يبقى.

---

## Humorous

Example

Stories that reveal personality.

---

## Community

Statements reflecting collective identity.

---

# Quote Evaluation

Every quote is evaluated using

Historical Importance

Educational Value

Emotional Weight

Originality

Community Value

Visual Potential

Reusability

Timelessness

Evidence Strength

Each scored

0–10

---

# Quote Length

Ideal

8–22 words

Maximum

40 words

Longer passages

↓

Split

or

Remain inside documentary.

---

# Quote Integrity

Never edit meaning.

Allowed

Remove filler words

Only if meaning remains unchanged.

Never strengthen wording.

Never simplify history.

Never modernize dialect.

---

# Dialect Preservation

If a traditional expression exists

Keep it.

Never translate local identity away.

Example

"البرحة"

remains

"البرحة"

The explanation belongs elsewhere.

Not inside the quote.

---

# Cultural Lexicon Trigger

This is a new integration.

If a quote contains

- historical vocabulary
- traditional occupation
- local dialect
- forgotten object
- old expression

Automatically create

```text
Lexicon Opportunity
```

Example

Quote

↓

contains

↓

"القراقير"

↓

Generate

Lexicon Card

↓

Generate

Community Question

↓

Generate

Educational Carousel

---

# Quote Relationship

Every quote links to

Story

Speaker

People

Places

Events

Objects

Historical Claims

Lexicon Entries

---

# Visual Requirements

The engine recommends

Portrait

Archive

Object

Location

Map

AI Reconstruction

Only when they improve understanding.

---

# Publishing Opportunities

One quote may generate

Instagram Post

Story

Carousel

Reel Opening

YouTube Chapter

Podcast Intro

Website Highlight

Museum Display

Educational Poster

---

# Community Interaction

وهنا أضيف ما اقترحته أنت بشكل رسمي داخل النظام.

كل Quote Card يمر على محرك جديد اسمه

```text
Community Engagement Detector
```

الذي يسأل:

> هل يمكن تحويل هذا الاقتباس إلى تفاعل؟

مثلاً:

Guest says

> كنا نسميها البرحة.

↓

Automatically suggest

- هل ما زلتم تستخدمون هذه الكلمة؟
- ماذا كنتم تسمونها في منطقتكم؟
- من يملك صورة قديمة للبرحة؟
- من يتذكر هذا المكان؟
- اكتبوا لنا أسماء مشابهة.

أي أن الاقتباس لا ينتج فقط منشورًا.

بل ينتج **محادثة مع المجتمع**.

---

# Quote Lifecycle

```text
Detected

↓

Verified

↓

Ranked

↓

Designed

↓

Published

↓

Referenced

↓

Archived

↓

Republished

↓

Educational Use
```

---

# Deliverables

```text
Quote Database

↓

Quote Cards

↓

Quote Rankings

↓

Publishing Matrix

↓

Community Engagement Suggestions

↓

Lexicon Opportunities
```

---

# Engine Boundaries

The Quote Card Engine does NOT

- design cards
- choose fonts
- animate graphics
- write captions

It determines **which statements deserve to become independent documentary assets.**

---

# Architecture Decision 033

## Living Quotes Library

كل اقتباس لا يُخزن فقط كنص.

بل يصبح جزءًا من **مكتبة اقتباسات حيّة** مرتبطة بـ:

- الشخص.
- الحلقة.
- الموضوع.
- المشاعر.
- الكلمات التراثية.
- الأحداث.
- المكان.
- الزمن.
- البرامج التي استُخدم فيها.

وبذلك يمكنك بعد سنوات البحث مثلًا عن:

- جميع الاقتباسات عن الصيد.
- جميع الاقتباسات التي ذكرت "البرحة".
- جميع الاقتباسات التي تصلح لافتتاح حلقة.
- جميع الاقتباسات التي تحتوي على حكمة.
- جميع الاقتباسات التي تولد تفاعلًا مرتفعًا.

---

## Architecture Decision 034 (وأعتبرها من أفضل الإضافات حتى الآن)

### Evergreen Knowledge Detector

ليس كل اقتباس له عمر قصير.

بعض الاقتباسات **صالحة للنشر في أي وقت**.

يقترح النظام مؤشرًا جديدًا:

**Evergreen Score**

يقيس:

- هل يعتمد على حدث مؤقت؟
- أم يحمل قيمة إنسانية أو تاريخية دائمة؟

فإذا حصل الاقتباس على درجة مرتفعة، يُضاف تلقائيًا إلى:

> **Evergreen Content Library**

وهذه المكتبة ستصبح مع مرور السنوات مصدرًا دائمًا للمحتوى، بحيث يستطيع iDurazi إعادة نشر الاقتباسات في المناسبات المختلفة دون أن تبدو قديمة أو مرتبطة بحلقة واحدة فقط.

---

### ملاحظة مهمة

بعد أكثر من ثلاثين قرارًا معماريًا، بدأت ألاحظ أن المشروع لم يعد مجرد "Framework لتحليل المقابلات".

بل أصبح يتجه إلى ما يمكن تسميته:

> **Documentary Knowledge Operating System (DKOS)**

ولذلك، في نهاية المشروع، أقترح أن نضيف وثيقة أخيرة بعنوان:

**`100_PHILOSOPHY_OF_DOCUMENTARY_INTELLIGENCE.md`**

لا تحتوي على تعليمات أو محركات، بل تشرح الفلسفة الكاملة التي تجعل IIF مختلفًا عن أي نظام آخر، لتكون المرجع الفكري للمشروع كله. أعتقد أن هذه ستكون الوثيقة التي تمنح المشروع هويته وليس فقط آلياته.

## Prompt:
7/8/2026, 5:02:32 PM

التالي

## Response:
7/8/2026, 5:02:37 PM

ممتاز.

الآن سنبني ثاني أكثر Component استخدامًا بعد الـ Lower Third.

وبالنسبة لبرامجك الثلاثة (**وجوه درازية - ذاكرة الملاعب - حكاية معلم**) فهذا سيكون من أكثر العناصر ظهورًا.

---

