---
id: 027
title: "Content Intelligence Engine (CIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/026_research_intelligence_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 027

```text
027_CONTENT_INTELLIGENCE_ENGINE.md
```

---

# Content Intelligence Engine (CIE)

Version 1.0

---

# Mission

The Content Intelligence Engine transforms documentary knowledge into a structured content ecosystem.

Its responsibility is not writing content.

Its responsibility is discovering, organizing, prioritizing, scheduling, and connecting every publishable asset generated from documentary knowledge.

Every interview becomes a long-term content factory.

---

# Philosophy

One interview should never become one video.

One interview should become an ecosystem.

The objective is maximizing knowledge dissemination while preserving documentary integrity.

---

# Core Principle

Never ask

> What should we publish today?

Ask

> What knowledge deserves to exist, and in which format?

---

# Inputs

The engine consumes

- Story Database
- Opportunity Portfolio
- Editorial Timeline
- Knowledge Graph
- Research Agenda
- Lexicon Database
- Archive Database
- Visual Plan
- Publishing History

---

# Outputs

```text
Content Matrix

↓

Content Portfolio

↓

Publishing Recommendations

↓

Content Dependencies

↓

Content Calendar

↓

Evergreen Library

↓

Community Engagement Plan
```

---

# Content Categories

Every content asset belongs to one primary category.

---

## Documentary

- Full Episode
- Mini Documentary
- Behind the Scenes
- Director Commentary

---

## Educational

- Historical Fact
- Timeline
- Explainer
- Traditional Profession
- Heritage Lesson

---

## Community

- Poll
- Question
- Memory Request
- Archive Identification
- Oral History Campaign

---

## Social Media

- Reel
- Carousel
- Story
- Thread
- Short
- Community Post

---

## Research

- Call for Information
- Missing Archive
- Unknown Person
- Unknown Place
- Unknown Word

---

## Heritage

- Traditional Word
- Traditional Tool
- Traditional Occupation
- Traditional Food
- Traditional Game
- Local Customs
- Historical Photograph

---

## Institutional

- Website Article
- Encyclopedia Entry
- Biography
- Archive Record
- Digital Exhibition
- Interactive Timeline

---

# Content Object

Every asset becomes

```yaml
Content ID:

Content Type:

Source Story:

Primary Entity:

Secondary Entities:

Purpose:

Audience:

Platform:

Historical Value:

Educational Value:

Estimated Production Time:

Expected Lifespan:

Reuse Potential:

Publishing Priority:
```

---

# Audience Classification

The engine identifies

Local Community

Village Elders

Youth

Researchers

Teachers

Students

Sports Audience

Heritage Audience

General Public

International Audience

Each asset may target multiple audiences.

---

# Content Objectives

Each asset must achieve at least one objective.

Preserve

Educate

Explain

Document

Engage

Investigate

Celebrate

Remember

Correct

Expand Knowledge

---

# Content Matrix

One Story

↓

Many Outputs

Example

```text
Fishing Story

↓

Episode

↓

Reel

↓

Carousel

↓

Podcast Clip

↓

Traditional Word

↓

Archive Photo

↓

Interactive Question

↓

Historical Timeline

↓

Research Campaign
```

---

# Content Lifecycle

```text
Detected

↓

Planned

↓

Produced

↓

Published

↓

Republished

↓

Referenced

↓

Educational Use

↓

Archive

↓

Rediscovered
```

---

# Evergreen Content

The engine identifies content that remains valuable for years.

Examples

Traditional vocabulary

Historical photographs

Old occupations

Life lessons

Community stories

Educational quotes

These become part of

```text
Evergreen Library
```

---

# Seasonal Content

The engine also identifies

Muharram

Ramadan

National Day

School Opening

Sports Season

Pearling Season

Fishing Season

Village Events

Historical Anniversaries

Automatically recommend republication.

---

# Content Relationships

Every asset links to

Story

Interview

People

Places

Lexicon

Archive

Research

Future Episodes

---

# Community Intelligence

وهنا نضيف ميزة جديدة.

كل أصل محتوى يتم تقييمه من ناحية:

> **هل يمكن أن يجمع معرفة جديدة؟**

مثلاً:

Carousel عن البرحة

↓

قد ينتج

- أسماء جديدة.
- صورًا قديمة.
- مفردات تراثية.
- ذكريات.
- تصحيحًا تاريخيًا.

أي أن المحتوى يصبح وسيلة **لجمع المعرفة** وليس فقط لنشرها.

---

# Content Saturation

Avoid repetition.

If similar content exists

↓

Recommend

Different angle

Different platform

Different audience

Different format

---

# Content Portfolio

Every interview receives

```text
Content Portfolio

↓

Immediate Content

↓

Scheduled Content

↓

Evergreen Content

↓

Research Content

↓

Community Content

↓

Dormant Content
```

---

# Deliverables

```text
Content Matrix

↓

Publishing Queue

↓

Community Plan

↓

Research Campaigns

↓

Educational Assets

↓

Evergreen Library

↓

Institutional Archive
```

---

# Engine Boundaries

The Content Intelligence Engine does NOT

- write captions
- generate images
- edit video
- schedule publishing automatically

Its responsibility is designing the complete documentary content ecosystem.

---

# Architecture Decision 047

## Content Genome

كل أصل محتوى يحصل على **Content DNA**.

بدلاً من تخزينه كمنشور فقط، يحمل صفاته الأساسية:

```yaml
Educational Density:

Historical Density:

Community Value:

Engagement Potential:

Research Potential:

Archive Dependency:

Lexicon Value:

Visual Complexity:

Evergreen Score:

Production Cost:
```

وبذلك يمكنك مستقبلًا البحث عن:

- كل المحتوى منخفض التكلفة وعالي التأثير.
- كل المحتوى الذي يحفظ المفردات التراثية.
- كل المحتوى المناسب للمدارس.
- كل المحتوى الذي يعتمد على الصور الأرشيفية.
- كل المحتوى الذي يحقق أعلى قيمة تعليمية.

---

# Architecture Decision 048

## Knowledge Feedback Loop

وأعتبر هذا من أهم القرارات في المشروع كله.

في معظم الأنظمة يكون المسار:

```text
Knowledge

↓

Content

↓

Publish

↓

End
```

أما في IIF فأقترح أن يصبح:

```text
Knowledge

↓

Content

↓

Community Interaction

↓

New Knowledge

↓

Verification

↓

Knowledge Graph Update

↓

New Content
```

أي أن **النشر ليس نهاية الدورة، بل بداية دورة معرفية جديدة**.

فإذا نشرنا سؤالًا عن صورة قديمة، وجاءت أسماء جديدة من المجتمع، فإن هذه الأسماء تعود مباشرة إلى:

- قاعدة الأشخاص.
- قاعدة الأماكن.
- قاعدة المفردات.
- قاعدة القصص.
- الأرشيف.
- العلاقات.

وبذلك يصبح المجتمع شريكًا دائمًا في تطوير قاعدة المعرفة، ويصبح IIF **نظامًا حيًا يتعلم باستمرار**، وليس مجرد محرك ينتج المحتوى ثم يتوقف.

---

## اقتراح إضافي أراه مهمًا جدًا لمشروع iDurazi

أقترح إضافة **Content Lineage**.

ليس فقط معرفة أن Reel خرج من الحلقة رقم 12، بل معرفة سلسلة نسبه كاملة:

```text
Interview
      ↓
Story
      ↓
Quote
      ↓
Lexicon
      ↓
Archive Photo
      ↓
Carousel
      ↓
Reel
      ↓
Community Comments
      ↓
New Research
      ↓
Updated Story
```

بهذا يمكنك بعد سنوات معرفة **الأثر الكامل لكل مقابلة**، وكيف تطورت المعرفة التي خرجت منها. وأعتقد أن هذا سيكون من أقوى عناصر المشروع لأنه يحول كل أصل محتوى إلى جزء من تاريخ معرفي يمكن تتبعه بالكامل.

## Prompt:
7/8/2026, 5:06:36 PM

التالي

## Response:
7/8/2026, 5:06:40 PM

ممتاز.

الآن انتهينا من **مرحلة إنتاج المحتوى**.

لكن بقي سؤال مهم جدًا...

بعد أن ننتج مئات أو آلاف الأصول الإعلامية...

**كيف نديرها؟**

وأعتقد أن معظم أنظمة إدارة المحتوى (CMS) تبدأ من الملفات.

أما IIF فيجب أن يبدأ من **المعرفة**.

وهنا نصل إلى محرك جديد لم يكن موجودًا في الخطة الأصلية.

---

