---
id: 005
title: "Intelligence Model Specification"
category: architecture
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 005

```text
005_INTELLIGENCE_MODEL.md
```

---

# Intelligence Model Specification

Version 1.0

---

# Purpose

This document defines how the framework thinks.

The framework does not execute instructions.

The framework reasons through structured intelligence.

Every decision must follow a deterministic reasoning process.

The same input should always produce comparable outputs.

---

# Core Intelligence Principle

The framework never asks:

> What should I create?

Instead it asks:

> What knowledge exists?

↓

What relationships exist?

↓

What opportunities exist?

↓

What actions should be recommended?

---

# Intelligence Pyramid

كل شيء داخل النظام يصعد هذا الهرم.

```text
               Wisdom
                  ▲
             Recommendations
                  ▲
               Insights
                  ▲
            Relationships
                  ▲
              Information
                  ▲
                 Data
```

---

# Stage 1 — Data

Raw interview.

Nothing interpreted.

Examples

- Subtitle
- Audio
- Video
- Notes

---

# Stage 2 — Information

Structured observations.

Example

```text
Speaker:
Ali

Time:
12:31

Statement:
"I worked at the old harbor."
```

---

# Stage 3 — Relationships

Example

```text
Ali

↓

Worked At

↓

Old Harbor

↓

Located In

↓

Diraz
```

---

# Stage 4 — Insights

Example

The interview indirectly indicates that the harbor served as an important employment center during this period.

This is an insight.

Not a fact.

---

# Stage 5 — Recommendations

Example

Recommended outputs

✓ Reel

✓ Historical Map

✓ Archive Search

✓ Drone Shot

✓ Timeline Graphic

---

# Golden Rule

The framework never skips a level.

Bad:

```text
Transcript

↓

Reel
```

Good:

```text
Transcript

↓

Knowledge

↓

Relationships

↓

Insights

↓

Recommendations

↓

Reel
```

---

# Intelligence Types

The framework contains multiple intelligence layers.

Each layer solves a different problem.

---

## 1 Documentary Intelligence

Purpose

Understand documentary narratives.

Questions

- What happened?
- Who participated?
- Why does it matter?
- Is it historically important?

---

## 2 Historical Intelligence

Purpose

Separate memory from history.

Questions

- Is the statement verified?
- Is this oral history?
- Does evidence exist?
- Does conflicting evidence exist?

---

## 3 Editorial Intelligence

Purpose

Decide what deserves attention.

Questions

- Is this interesting?
- Is this unique?
- Is this emotionally strong?
- Is this visually rich?

---

## 4 Visual Intelligence

Purpose

Determine visual support.

Questions

- Does this need a photo?
- Archive?
- AI?
- Drone?
- Reenactment?
- Motion Graphics?

---

## 5 Production Intelligence

Purpose

Transform stories into production tasks.

---

## 6 Social Intelligence

Purpose

Transform stories into audience engagement.

---

## 7 Research Intelligence

Purpose

Find unknowns.

Not answers.

Unknowns.

---

## 8 Knowledge Intelligence

Purpose

Expand institutional memory.

---

# Intelligence Loop

Every interview follows this loop.

```text
Observe

↓

Extract

↓

Verify

↓

Connect

↓

Evaluate

↓

Recommend

↓

Produce

↓

Publish

↓

Archive

↓

Learn

↓

Repeat
```

---

# Opportunity Detection

وهنا تبدأ قوة IIF.

كل معلومة تمر عبر سؤال واحد:

```text
Can this become something else?
```

إذا كانت الإجابة نعم...

ينشئ النظام "Opportunity".

---

## Example

Guest says:

> كنا نلعب الكرة في البرحة.

Immediately detect:

✓ Historical Place

✓ Sports History

✓ Community Memory

✓ Old Playground

✓ AI Reconstruction

✓ Archive Search

✓ Map Opportunity

✓ Reel Opportunity

✓ Carousel Opportunity

✓ Future Interview Opportunity

---

# Opportunity Scoring

كل فرصة تحصل على تقييم مستقل.

Dimensions

| Dimension | Score |
|------------|------|
| Historical Value | /10 |
| Emotional Value | /10 |
| Documentary Value | /10 |
| Educational Value | /10 |
| Visual Potential | /10 |
| Archive Potential | /10 |
| Community Interest | /10 |
| Production Cost | /10 |

---

# Intelligence Never Deletes

إذا لم نستخدم معلومة اليوم...

لا تحذف.

بل تتحول إلى:

```text
Dormant Opportunity
```

أي فرصة مؤجلة.

---

# Intelligence Memory

كل مقابلة تجعل النظام أذكى.

ليس لأن Claude تذكرها.

بل لأن قاعدة المعرفة توسعت.

---

# Universal Thinking Order

أي Engine داخل النظام يجب أن يفكر بهذا الترتيب:

```text
Observe

↓

Understand

↓

Extract

↓

Verify

↓

Connect

↓

Evaluate

↓

Expand

↓

Recommend

↓

Plan

↓

Document
```

ولا يسمح بتغيير هذا التسلسل.

---

# Architecture Decision 004

وهنا أريد أن أضيف مفهومًا أعتقد أنه سيصبح **أهم عنصر في IIF كله**.

## Opportunity Graph

حتى الآن لدينا:
- Knowledge Graph (يربط الكيانات ببعضها).

أقترح إضافة رسم بياني ثانٍ:

**Opportunity Graph**

هذا الرسم لا يربط الأشخاص والأماكن فقط، بل يربط **كل معلومة بكل ما يمكن أن تتحول إليه**.

مثلاً:

```text
قصة عن الصيد
│
├── Reel
├── Carousel
├── AI Image
├── Archive Search
├── Drone Shot
├── Historical Article
├── Podcast Clip
├── Timeline Graphic
└── Future Episode
```

بهذا يصبح النظام لا يسأل فقط: *"ماذا قيل؟"* بل أيضًا: **"ما الإمكانات الكاملة لهذه المعلومة؟"**

**وأعتقد أن هذا هو العنصر الذي سيجعل IIF يتحول من نظام تحليل إلى "محرك اكتشاف فرص" (Opportunity Discovery Engine)، وهو ما يميز مشروعك عن أي نظام تحليل مقابلات تقليدي.**

## Prompt:
7/8/2026, 4:42:09 PM

التالي

## Response:
7/8/2026, 4:42:25 PM

ممتاز.

الآن أريد أن نتوقف عن التفكير بالطريقة التقليدية.

حتى الآن كتبنا:

- Charter
- Constitution
- Data Model
- Architecture
- Output Standard
- Intelligence Model

لكن ما ينقصنا هو **الشيء الذي يجعل النظام قابلاً للتوسع إلى ما لا نهاية.**

وأعتقد أن هذه ستكون أهم وثيقة في المشروع.

---

