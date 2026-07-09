---
id: 029
title: "Publishing Intelligence Engine (PIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/028_knowledge_asset_management_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 029

```text
029_PUBLISHING_INTELLIGENCE_ENGINE.md
```

---

# Publishing Intelligence Engine (PIE)

Version 1.0

---

# Mission

The Publishing Intelligence Engine transforms content assets into a strategic publishing ecosystem.

Its purpose is not scheduling posts.

Its purpose is maximizing the long-term impact of documentary knowledge.

Publishing is treated as the continuation of documentary storytelling.

Not the end of production.

---

# Philosophy

Publishing is knowledge distribution.

Not content distribution.

Every publication should strengthen institutional memory.

---

# Core Principle

Never ask

> What should we publish today?

Ask

> What should the audience learn today?

---

# Inputs

The engine consumes

- Content Portfolio
- Opportunity Portfolio
- Evergreen Library
- Research Agenda
- Community Calendar
- Publishing History
- Institutional Priorities

---

# Outputs

```text
Publishing Calendar

↓

Publishing Strategy

↓

Campaign Timeline

↓

Content Dependencies

↓

Seasonal Recommendations

↓

Publishing Analytics Plan
```

---

# Publishing Categories

Every publication belongs to one publishing objective.

## Documentary

Complete Episode

Mini Documentary

Director Notes

Behind the Scenes

---

## Educational

Historical Fact

Timeline

Traditional Occupation

Lexicon

Archive

---

## Community

Poll

Question

Archive Identification

Memory Campaign

Research Request

---

## Institutional

Website

Digital Archive

Annual Report

Museum

Educational Package

---

# Publishing Object

```yaml
Publishing ID:

Content Asset:

Platform:

Audience:

Publishing Goal:

Priority:

Recommended Date:

Campaign:

Dependencies:

Expected Lifetime:

Review Date:
```

---

# Publishing Objectives

Every publication must achieve at least one objective.

Preserve

Educate

Engage

Research

Document

Celebrate

Correct

Collect Knowledge

---

# Publishing Strategies

The engine supports

Immediate Publishing

Scheduled Publishing

Series Publishing

Seasonal Publishing

Campaign Publishing

Event-Based Publishing

Evergreen Rotation

Research Campaign

---

# Platform Strategy

Different platforms serve different purposes.

| Platform | Primary Goal |
|-----------|--------------|
| YouTube | Long-form documentary |
| Instagram | Discovery & engagement |
| Facebook | Community memory |
| TikTok | Younger audience |
| Website | Permanent reference |
| Archive | Institutional preservation |

---

# Publishing Dependencies

Some assets cannot be published independently.

Example

```text
Episode

↓

Quote Cards

↓

Reels

↓

Carousel

↓

Research Campaign

↓

Archive Update
```

The engine schedules them as one coordinated campaign.

---

# Publishing Timeline

Example

```text
Day -7

Trailer

↓

Day -3

Historical Photo

↓

Day -1

Quote

↓

Release Day

Episode

↓

Day +1

Reel

↓

Day +3

Carousel

↓

Day +5

Research Question

↓

Day +7

Archive Story
```

---

# Evergreen Rotation

The engine continuously republishes

Traditional vocabulary

Historical places

Archive photographs

Life lessons

Community stories

Without appearing repetitive.

---

# Seasonal Intelligence

Automatically detect opportunities related to

Muharram

Ramadan

Eid

National Day

School Season

Fishing Season

Pearling Season

Historical anniversaries

Birth and death anniversaries

Program anniversaries

---

# Publishing Conflicts

Avoid publishing

Two emotionally heavy stories

Two similar reels

Repeated historical facts

Duplicate archive photos

Too much educational content consecutively

Maintain balance.

---

# Community Knowledge Collection

Every publication is evaluated by one question:

Can this publication bring new knowledge back into the framework?

If YES

↓

Generate

Knowledge Collection Task

Examples

- Request names.
- Request dates.
- Request photographs.
- Request memories.
- Request traditional words.
- Request corrections.

---

# Publishing Lifecycle

```text
Planned

↓

Approved

↓

Scheduled

↓

Published

↓

Observed

↓

Community Feedback

↓

Knowledge Update

↓

Republished
```

---

# Deliverables

```text
Master Publishing Calendar

↓

Campaign Plans

↓

Platform Strategy

↓

Evergreen Rotation Plan

↓

Seasonal Plan

↓

Knowledge Collection Campaigns
```

---

# Engine Boundaries

The Publishing Intelligence Engine does NOT

- write captions
- generate hashtags
- upload content
- create artwork

It determines **when**, **where**, **why**, and **in what sequence** documentary knowledge should be published.

---

# Architecture Decision 051

## Knowledge-First Publishing

بدلاً من أن يبدأ النشر من الفيديو...

يقترح IIF أن يبدأ من **هدف المعرفة**.

أي أن كل حملة نشر تبدأ بالإجابة على:

> ماذا نريد أن يعرف الناس؟

وليس:

> ماذا نريد أن ننشر؟

وبذلك تصبح جميع المنصات تعمل لتحقيق هدف معرفي واحد، حتى وإن اختلف نوع المحتوى على كل منصة.

---

# Architecture Decision 052

## Documentary Campaign Graph

بدلاً من النظر إلى كل منشور على أنه مستقل، ينشئ النظام **Campaign Graph**.

مثال:

```text
Interview
      │
      ▼
Main Episode
      │
      ├── Trailer
      ├── Reel 01
      ├── Reel 02
      ├── Quote Cards
      ├── Lexicon Posts
      ├── Archive Photos
      ├── Research Questions
      ├── Community Polls
      ├── Website Article
      └── Timeline Update
```

بهذا يصبح لكل حلقة **نظام نشر متكامل** وليس مجرد قائمة منشورات.

---

## Architecture Decision 053 (إضافة أراها مهمة جدًا لـ iDurazi)

### Knowledge Collection Campaigns

أقترح أن يصبح لكل حملة نشر **هدف ثانٍ إلزامي**:

> **جمع معرفة جديدة من المجتمع.**

فبدلاً من أن يكون المنشور نهاية العملية، يحدد النظام مسبقًا:

- ما المعلومات التي نأمل أن نحصل عليها؟
- من هو الجمهور الأكثر احتمالًا لمعرفة الإجابة؟
- ما نوع السؤال الذي سيحقق أعلى استجابة؟
- كيف سيتم تحويل التعليقات إلى كيانات جديدة داخل قاعدة المعرفة؟

بهذا تتحول صفحات iDurazi من قنوات نشر إلى **منصات توثيق تشاركي**، حيث يساهم كل تعليق أو صورة أو تصحيح في توسيع قاعدة المعرفة المؤسسية. وأرى أن هذه إحدى أهم الميزات التي ستجعل المشروع ينمو ذاتيًا مع مرور الوقت.

## Prompt:
7/8/2026, 5:13:11 PM

التالي

## Response:
7/8/2026, 5:13:14 PM

ممتاز.

والآن نصل إلى Engine كنت أفكر فيه منذ بداية المشروع.

بل أعتقد أنه سيكون **الفرق الحقيقي بين iDurazi وبين أي مؤسسة إعلامية أخرى**.

لأن أغلب المؤسسات تعتبر التعليقات مجرد تفاعل.

أما نحن...

فسنعتبرها **مصدر معرفة**.

وهذا يقودنا إلى:

---

