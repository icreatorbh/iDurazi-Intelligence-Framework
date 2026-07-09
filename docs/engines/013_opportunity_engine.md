---
id: 013
title: "Opportunity Intelligence Engine (OIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/012_story_intelligence_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 013

```text
013_OPPORTUNITY_ENGINE.md
```

---

# Opportunity Intelligence Engine (OIE)

Version 1.0

---

# Mission

The Opportunity Intelligence Engine transforms documentary knowledge into actionable opportunities.

It does not generate content.

It discovers every possible future use of the knowledge extracted from an interview.

Its responsibility is to maximize the lifetime value of every interview.

---

# Philosophy

Every interview contains more value than what is published.

The purpose of the Opportunity Engine is to discover that hidden value.

Nothing should remain single-use.

Everything should become reusable.

---

# Core Principle

The engine never asks:

> What should we publish?

Instead it asks:

> What opportunities exist?

---

# Definition

An Opportunity is:

> Any reusable outcome that can be created from verified documentary knowledge.

Examples:

- Documentary Scene
- Reel
- Carousel
- Archive Project
- AI Image
- Historical Research
- Podcast
- Book Chapter
- Timeline
- Educational Lesson
- Exhibition Panel
- Interactive Map

---

# Opportunity Pipeline

```text
Story

↓

Knowledge Graph

↓

Opportunity Detection

↓

Opportunity Classification

↓

Opportunity Scoring

↓

Opportunity Dependencies

↓

Opportunity Queue

↓

Content Factory
```

---

# Opportunity Sources

Every opportunity originates from one or more sources.

Sources include:

- Story
- Quote
- Person
- Place
- Event
- Historical Claim
- Archive Photo
- Emotion
- Object
- Timeline
- Research Gap

---

# Opportunity Categories

## Documentary

Examples

Feature Documentary

Mini Documentary

Behind The Scenes

Director's Commentary

---

## Social Media

Instagram Reel

Carousel

Story

Quote Card

YouTube Short

TikTok

Facebook Post

Thread

LinkedIn Article

---

## Editorial

Magazine Article

Interview Summary

Biography

Timeline

Fact Sheet

Research Brief

---

## Visual

Archive Search

AI Reconstruction

Drone Shot

Motion Graphic

Map

Infographic

Animation

3D Reconstruction

---

## Research

Historical Verification

Additional Interview

Document Search

Archive Visit

Museum Contact

Government Record

---

## Community

Public Exhibition

Community Workshop

Museum Display

Village Event

Interactive Website

Educational Program

---

## Commercial (Optional)

Book

Course

Documentary Series

Digital Archive

Interactive Timeline

Publication

---

# Opportunity Detection Rules

An opportunity is created when:

- Historical significance exceeds threshold.
- Emotional value exceeds threshold.
- Educational value exceeds threshold.
- Visual opportunity exists.
- Community relevance exists.
- Archive potential exists.
- Future interview potential exists.

---

# Opportunity DNA

Every opportunity receives a DNA profile.

```yaml
Opportunity ID:

Source Story:

Category:

Historical Value:

Educational Value:

Visual Potential:

Archive Potential:

Audience Potential:

Production Difficulty:

Estimated Cost:

Expected Reach:

Longevity:

Reuse Score:
```

---

# Opportunity Dependencies

Some opportunities depend on others.

Example

```text
Historical Article

↓

Requires

↓

Archive Verification

↓

Requires

↓

Archive Photo

↓

Requires

↓

Permission
```

---

# Opportunity Priority

The engine assigns:

Tier S

Institutional Priority

---

Tier A

Produce Immediately

---

Tier B

Schedule

---

Tier C

Archive

---

Tier D

Future Opportunity

---

# Opportunity Matrix

Every opportunity is evaluated across multiple dimensions.

| Dimension | Score |
|------------|------:|
| Historical Value | /10 |
| Emotional Value | /10 |
| Educational Value | /10 |
| Community Value | /10 |
| Visual Richness | /10 |
| Archive Potential | /10 |
| Research Potential | /10 |
| Production Complexity | /10 |
| Long-term Value | /10 |
| Reuse Potential | /10 |

---

# Opportunity Bundles

Multiple opportunities may belong to one bundle.

Example

```text
Fishing Story

↓

Bundle

↓

Reel

Carousel

AI Images

Archive Search

Historical Timeline

Podcast

Educational Lesson

Photo Exhibition
```

One story.

Many outputs.

---

# Dormant Opportunities

Not every opportunity should be produced immediately.

If resources are unavailable:

Status

```yaml
Dormant Opportunity

Reason

Required Resources

Review Date
```

Dormant does not mean discarded.

---

# Opportunity Lifecycle

```text
Detected

↓

Evaluated

↓

Ranked

↓

Approved

↓

Scheduled

↓

Produced

↓

Published

↓

Archived

↓

Referenced

↓

Repurposed
```

---

# Opportunity Portfolio

Each interview receives its own portfolio.

Example

```text
Episode 17

↓

42 Opportunities

↓

9 Tier S

14 Tier A

11 Tier B

8 Dormant
```

---

# Cross-Interview Opportunities

The engine can combine opportunities across interviews.

Example

Interview 7

Fishing Childhood

+

Interview 18

Fishing Economy

+

Interview 32

Fishing Traditions

↓

New Documentary Series Opportunity

---

# Opportunity Saturation

Avoid repetitive content.

If five similar reels already exist:

Reduce priority.

Suggest a different format instead.

---

# Engine Deliverables

```text
Opportunity Portfolio

↓

Opportunity Matrix

↓

Priority Queue

↓

Production Queue

↓

Research Queue

↓

Archive Queue

↓

Publishing Queue
```

---

# Engine Boundaries

The Opportunity Engine does NOT:

- write captions
- edit video
- create AI prompts
- generate graphics

Its role ends with identifying and prioritizing opportunities.

---

# Architecture Decision 015

## Opportunity Portfolio

كل مقابلة لا تنتج مجرد "قائمة أفكار".

بل تنتج **Opportunity Portfolio** كامل، يشبه ملفًا استثماريًا.

كل فرصة تحمل:

- قيمة تاريخية.
- قيمة تعليمية.
- تكلفة التنفيذ.
- الموارد المطلوبة.
- العائد المتوقع.
- مدة الصلاحية.
- الأولوية.
- الاعتماد على فرص أخرى.

وبذلك يصبح بإمكان مدير المشروع أن يقرر: ماذا ننفذ الآن؟ وماذا نؤجل؟ بناءً على بيانات، لا على الانطباع.

---

# Architecture Decision 016 (أعتبره أهم قرار منذ بداية المشروع)

## Knowledge ROI (Return on Information)

أقترح أن يضيف IIF مفهومًا جديدًا لم أره مطبقًا في أنظمة المحتوى التقليدية:

بدل قياس نجاح المقابلة بعدد المشاهدات، نقيس **العائد المعرفي**.

كل مقابلة تحصل على مؤشرات مثل:

- عدد الكيانات المستخرجة.
- عدد القصص المكتشفة.
- عدد الفرص الإنتاجية.
- عدد فرص البحث.
- عدد الأصول الإعلامية الممكنة.
- عدد الروابط مع مقابلات أخرى.
- نسبة المعلومات الموثقة.
- كثافة المعرفة لكل دقيقة.
- كثافة القصص لكل دقيقة.
- معدل إعادة الاستخدام المتوقع.

بهذا يصبح السؤال بعد كل مقابلة ليس:

> "كم مشاهدة حصلت؟"

بل:

> **"كم معرفة أضافت إلى مؤسسة iDurazi؟"**

---

## ✦ ملاحظة قبل أن نكمل

أعتقد أننا وصلنا الآن إلى نقطة تستحق إعادة مراجعة الهيكل بالكامل.

ما كتبناه حتى الآن لم يعد مجرد مجموعة Modules؛ لقد بدأ يتشكل كنظام متكامل. قبل الاستمرار في المحركات التالية (مثل Graphics، Editing، Visual، Content Factory...)، أقترح أن نخصص جلسة لاحقًا لإعادة تنظيم جميع الوثائق، وإضافة أرقام الإصدارات، والاعتماديات بين المحركات، وخريطة كاملة للنظام. هذا سيجعل المشروع قابلًا للصيانة والتطوير على مدى سنوات، وهو هدف يتوافق تمامًا مع فلسفة IIF.

## Prompt:
7/8/2026, 4:51:45 PM

حسنا فهمت
التالي

## Response:
7/8/2026, 4:51:50 PM

ممتاز.

والآن سأبدأ بما أعتبره **أهم Engine في المشروع كله**.

وأعتقد أنه سيكون أكبر Engine في IIF.

وليس لأن المونتاج مهم...

بل لأنه سيجعل Claude يفكر كمخرج وثائقي.

---

