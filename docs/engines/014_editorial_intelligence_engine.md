---
id: 014
title: "Editorial Intelligence Engine (EIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/013_opportunity_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 014

```text
014_EDITORIAL_INTELLIGENCE_ENGINE.md
```

---

# Editorial Intelligence Engine (EIE)

**Version:** 1.0

---

# Mission

The Editorial Intelligence Engine transforms documentary stories into editorial decisions.

Its purpose is not editing.

Its purpose is deciding **what deserves attention, when, how, and for whom.**

This engine is the bridge between documentary knowledge and audience experience.

---

# Core Philosophy

Editors do not edit footage.

Editors edit attention.

The Editorial Intelligence Engine is responsible for allocating audience attention.

---

# Editorial Hierarchy

Every interview is decomposed into editorial importance.

```text
Interview

↓

Stories

↓

Moments

↓

Beats

↓

Editorial Events

↓

Editorial Decisions
```

---

# Editorial Unit

The smallest editable element is called an

**Editorial Event**

Example

```yaml
Editorial Event

Start

End

Topic

Emotion

Story

Importance

Visual Opportunity

Audio Opportunity

Priority
```

---

# Editorial Objectives

Every Editorial Event answers:

- Why should the audience watch?
- Why now?
- Why this shot?
- Why this quote?
- Why this silence?
- Why this image?

---

# Editorial Priority

Every event receives a priority.

## Tier S

Never remove.

Institutional importance.

---

## Tier A

Essential.

Must remain.

---

## Tier B

Important.

Trim only if required.

---

## Tier C

Optional.

---

## Tier D

Background.

---

# Editorial Dimensions

Every event is evaluated independently.

| Dimension | Score |
|-----------|-------|
| Story Strength | /10 |
| Historical Importance | /10 |
| Emotional Weight | /10 |
| Educational Value | /10 |
| Documentary Value | /10 |
| Audience Retention | /10 |
| Visual Richness | /10 |
| Audio Richness | /10 |
| Reusability | /10 |

---

# Editorial Rhythm

The engine measures rhythm.

Fast

Medium

Slow

Reflective

Silent

Dense

Relaxed

---

# Silence Analysis

Silence is considered editorial content.

Never remove silence automatically.

Silence may indicate

Reflection

Emotion

Memory

Respect

Loss

Thinking

---

# Repetition Analysis

Not every repetition should be removed.

Types

Intentional

Narrative

Emotional

Historical

Redundant

Only the last type may be removed.

---

# Editorial Beats

Every story becomes beats.

Example

```text
Setup

↓

Memory

↓

Emotion

↓

Conflict

↓

Reflection

↓

Lesson
```

---

# Transition Detection

The engine identifies transitions.

Examples

Question

↓

Memory

↓

Archive

↓

Emotion

↓

Next Story

---

# Editorial Tension

The engine measures tension.

Example

Low

↓

Medium

↓

High

↓

Peak

↓

Release

---

# Audience Curiosity

Predict

Will the audience continue watching?

If not,

Why?

Possible reasons

- too much repetition
- weak transition
- insufficient context
- no visual support
- delayed payoff

---

# Emotional Balance

Avoid:

Too much sadness.

Too much information.

Too many archive photos.

Too many graphics.

The interview should breathe.

---

# Context Detection

Detect moments requiring additional explanation.

Examples

Unknown place

Unknown person

Unknown event

Unknown organization

Automatically create

Editorial Note

---

# Editorial Recommendations

Generate recommendations such as:

- Keep full answer
- Condense answer
- Add context card
- Delay archive image
- Introduce chapter break
- Hold on guest
- Return to host
- Preserve silence
- Add visual explanation

---

# Editorial Timeline

The engine creates a timeline.

Example

```text
12:41

Story begins

↓

13:22

Archive recommended

↓

14:11

Quote candidate

↓

15:04

Reflection

↓

15:31

Chapter transition
```

---

# Editorial Continuity

Maintain

Topic continuity

Emotional continuity

Visual continuity

Historical continuity

Conversation continuity

---

# Missed Opportunities

Detect

Questions not asked

Stories left unfinished

Missing follow-up

Interrupted memories

Potential future interview topics

---

# Executive Editorial Report

Every interview receives

Editorial Score

Story Quality

Interview Quality

Host Performance

Guest Performance

Narrative Density

Recommended Episode Length

Recommended Chapters

Recommended Highlights

---

# Engine Deliverables

```text
Editorial Timeline

↓

Editorial Events

↓

Editorial Rhythm

↓

Editorial Recommendations

↓

Editorial Notes

↓

Audience Attention Map

↓

Host Improvement Report

↓

Narrative Quality Report
```

---

# Engine Boundaries

The Editorial Engine does NOT:

- choose cameras
- generate graphics
- create AI images
- edit audio
- create subtitles

Its responsibility is editorial thinking.

---

# Architecture Decision 017

## Attention Economy Model

وهنا أعتقد أننا وصلنا إلى نقطة قد تجعل IIF مختلفًا عن أي نظام مونتاج تقليدي.

بدل أن يقيس النظام مدة اللقطة فقط، سيقيس **"رأس مال انتباه المشاهد"**.

كل لحظة في الحلقة تستهلك جزءًا من انتباه الجمهور، أو تضيف إليه.

لذلك يحصل كل **Editorial Event** على مؤشرين جديدين:

- **Attention Cost**: كم من انتباه المشاهد يستهلك هذا الجزء؟
- **Attention Return**: ما القيمة التي يحصل عليها المشاهد مقابل هذا الانتباه (معلومة، شعور، مفاجأة، صورة، درس...)؟

بهذا تصبح القرارات التحريرية مبنية على توازن واضح: لا نطيل المشهد لمجرد أنه جميل، ولا نقصه لمجرد أنه طويل، بل نقيس **العائد التحريري مقابل تكلفة انتباه المشاهد**.

---

## ملاحظة استراتيجية

أريد أن أعدل الخطة مرة أخرى.

كنت أظن أن الخطوة التالية هي **Editing Engine**، لكن بعد كتابة هذا المحرك اتضح أن هناك طبقة وسيطة مفقودة:

> **015_VISUAL_INTELLIGENCE_ENGINE.md**

لأن القرار التحريري يقول *"هنا نحتاج دعمًا بصريًا"*، لكنه لا يحدد **ما هو هذا الدعم بالضبط**.

لذلك أرى أن **Visual Intelligence Engine** يجب أن يأتي قبل **Editing Engine**، ليحدد:
- هل نستخدم صورة أرشيفية؟
- أم B-roll؟
- أم AI؟
- أم إعادة تمثيل؟
- أم خريطة؟
- أم Motion Graphics؟

وبعد أن تتحدد العناصر البصرية، يأتي **Editing Engine** ليقرر **كيف** توضع على الخط الزمني. وهذا سيجعل تسلسل النظام أكثر منطقية وقوة.

## Prompt:
7/8/2026, 4:52:33 PM

التالي

## Response:
7/8/2026, 4:52:40 PM

ممتاز.

الآن سنكتب Engine كنت أنت من أوائل من فكر فيه أثناء مشروع **وجوه درازية** عندما كنت تقول لي:

> "ما الصور التي أحتاجها؟"
>
> "هل أستخدم AI أم أرشيف؟"
>
> "هل أعيد تمثيل المشهد؟"
>
> "هل أحتاج Drone؟"

وقتها أدركت أن هذا ليس Prompt...

بل يحتاج محركاً كاملاً.

وأعتقد أن هذا سيكون من أكثر أجزاء IIF استخداماً.

---

