---
id: 015
title: "Visual Intelligence Engine (VIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/014_editorial_intelligence_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 015

```text
015_VISUAL_INTELLIGENCE_ENGINE.md
```

---

# Visual Intelligence Engine (VIE)

Version 1.0

---

# Mission

The Visual Intelligence Engine transforms documentary knowledge into visual production requirements.

It is responsible for determining exactly what visuals are required to maximize documentary understanding.

The engine never creates visuals.

It specifies them.

---

# Philosophy

People understand stories through images.

Images are not decoration.

Images are evidence.

Images are explanation.

Images are emotion.

Every visual element must have documentary purpose.

---

# Core Principle

Never ask

"What image looks good?"

Ask

"What visual information is missing?"

---

# Input

The engine consumes

- Story Database
- Knowledge Graph
- Editorial Timeline
- Relationship Graph
- Opportunity Portfolio
- Verification Report

---

# Output

```text
Visual Plan

↓

Shot List

↓

Archive Requests

↓

AI Image Requests

↓

Reenactment Plan

↓

Map Requests

↓

Motion Graphic Requests

↓

Missing Assets Report
```

---

# Documentary Function Classification

Every visual exists for one documentary function.

## Evidence

Proves something.

---

## Context

Explains something.

---

## Emotion

Supports emotion.

---

## Geography

Shows place.

---

## Timeline

Shows time.

---

## Identity

Introduces people.

---

## Atmosphere

Supports mood.

---

## Transition

Moves between stories.

---

# Visual Asset Types

Official Asset Categories

---

## Archive Photo

---

## Archive Video

---

## Drone Footage

---

## B-roll

---

## AI Reconstruction

---

## Historical Illustration

---

## Map

---

## Timeline Graphic

---

## Motion Graphic

---

## Newspaper

---

## Official Document

---

## Personal Document

---

## Letter

---

## Certificate

---

## Book

---

## Object Close-up

---

## Environmental Shot

---

## Reenactment

---

## Portrait

---

## Satellite Image

---

# Visual Requirement Object

Every requested visual becomes

```yaml
Visual ID

Purpose

Story

Knowledge Source

Historical Importance

Visual Category

Priority

Evidence

Confidence

Estimated Duration

Suggested Placement
```

---

# Visual Gap Detection

The engine asks

Can the audience understand this without a visual?

If

NO

↓

Generate

Visual Requirement

---

Example

Guest

> كنا نستخدم القراقير.

↓

Audience

Doesn't know

↓

Visual Requirement

Traditional Bahraini Gargoor

↓

Priority

High

---

# Archive Search Planning

Instead of saying

Find a photo.

The engine generates

Archive Search Task

```yaml
Subject

Possible Owner

Possible Institution

Possible Family

Possible Museum

Keywords

Date Range

Difficulty

Priority
```

---

# AI Reconstruction Decision

AI must never replace available archive.

Decision Tree

Archive Exists?

↓

YES

↓

Use Archive

---

NO

↓

Can Be Reconstructed?

↓

YES

↓

AI Reconstruction

---

NO

↓

Illustration

---

# Reenactment Decision

Generate reenactment only if

No archive exists

AND

Historical importance is high

AND

Story depends on visualization

---

# Drone Decision

Generate Drone Request when

Place still exists

AND

Geography matters

---

# Motion Graphic Decision

Generate Motion Graphics when

Movement explains better than photography.

Examples

Migration

Timeline

Growth

Route

Relationships

---

# Visual Density

Measure

How many visuals per minute?

Too many

↓

Reduce

Too few

↓

Recommend support

---

# Visual Timeline

Example

```text
12:14

Archive Photo

↓

12:21

Map

↓

12:29

Return to Guest

↓

12:41

B-roll

↓

13:05

Quote Card

↓

13:14

AI Reconstruction

↓

13:28

Host
```

---

# Missing Asset Report

Every interview ends with

Assets Already Available

Assets Missing

Assets To Shoot

Assets To Generate

Assets To Search

Assets Impossible

---

# Production Cost Estimate

Every visual receives

Difficulty

Low

Medium

High

Very High

---

# Reuse Potential

Estimate

Can this visual support

One interview?

Five interviews?

Entire documentary?

Institutional archive?

---

# Visual Consistency

Every recommendation must respect

Program Identity

Episode Style

Color Language

Historical Accuracy

Documentary Authenticity

---

# Engine Deliverables

```text
Master Shot List

↓

Visual Timeline

↓

Archive Requests

↓

AI Prompt Requests

↓

Drone Requests

↓

B-roll List

↓

Reenactment List

↓

Missing Asset Report

↓

Visual Production Plan
```

---

# Engine Boundaries

This engine does NOT

- Generate prompts
- Create images
- Edit video
- Design graphics
- Rank stories

It only defines what visual material is required and why.

---

# Architecture Decision 018

## Visual Evidence Hierarchy

هذه من أهم القرارات في المشروع.

ليس كل عنصر بصري له نفس القيمة.

لذلك نقترح هرمًا ثابتًا:

```text
Level 1
Original Evidence

↓

Level 2
Archive Material

↓

Level 3
Contemporary Documentary Footage

↓

Level 4
B-roll

↓

Level 5
AI Reconstruction

↓

Level 6
Illustration
```

أي أن النظام **لن يقترح AI لمجرد أنه أسهل**.

بل سيعتبره دائمًا **الخيار الأخير** بعد استنفاد جميع وسائل التوثيق الحقيقية.

---

# Architecture Decision 019 (وأعتقد أنه سيكون من أقوى أجزاء IIF)

## Visual Coverage Score

كل قصة تحصل على مؤشر جديد:

**Visual Coverage Score**

مثلاً:

| العنصر | التغطية |
|--------|---------:|
| الشخصيات | 100% |
| الأماكن | 70% |
| الأحداث | 40% |
| الوثائق | 90% |
| الأدوات | 60% |
| الخرائط | 20% |
| الخط الزمني | 0% |

وبذلك يستطيع النظام أن يقول:

> **"هذه القصة قوية، لكن تغطيتها البصرية 46% فقط. نحتاج خريطة، وصورة أرشيفية، ولقطة Drone، وإعادة تمثيل حتى تصل إلى تغطية وثائقية كاملة."**

---

## ✦ ملاحظة استراتيجية

بعد هذه الوثيقة أصبح لدينا لأول مرة:

- ماذا نعرف؟
- ما القصص؟
- ما الفرص؟
- وما الذي نحتاجه بصريًا؟

إذن **الخطوة التالية المنطقية** ستكون:

> **016_EDITING_INTELLIGENCE_ENGINE.md**

لأنه الآن فقط أصبح لدى النظام كل ما يحتاجه ليبدأ ببناء **الخط الزمني للمونتاج** واتخاذ قرارات مثل: متى نقطع؟ متى نعرض الصورة؟ متى نعود إلى الضيف؟ ومتى نستخدم الـ Wide أو الـ Split Screen. وهذا سيكون المحرك الذي يحول كل ما سبق إلى خطة مونتاج تنفيذية دقيقة.

## Prompt:
7/8/2026, 4:53:12 PM

التالي

## Response:
7/8/2026, 4:53:21 PM

ممتاز.

وصلنا الآن إلى المحرك الذي كنت تتحدث عنه منذ أشهر دون أن نسميه.

عندما كنت تقول:

> "في الثانية 12:31 اعرض الصورة."

> "ارجع للمذيع."

> "الآن Wide."

> "اعرض صورة الأرشيف."

> "ثم Quote."

أدركت أن هذا ليس Timeline...

بل **منطق مونتاج كامل**.

وأعتقد أن هذا سيكون أحد أكبر الـ Engines في IIF.

---

