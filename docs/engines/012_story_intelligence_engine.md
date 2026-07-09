---
id: 012
title: "Story Intelligence Engine (SIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/011_verification_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 012

```text
012_STORY_INTELLIGENCE_ENGINE.md
```

---

# Story Intelligence Engine (SIE)

Version 1.0

---

# Mission

The Story Intelligence Engine transforms verified knowledge into documentary stories.

Knowledge explains.

Stories connect.

The Story Intelligence Engine is responsible for discovering narrative structures hidden inside documentary interviews.

It does not write stories.

It discovers them.

---

# Philosophy

People rarely tell stories in chronological order.

Memories are fragmented.

The framework reconstructs stories without altering the original testimony.

---

# Core Principle

The engine never asks:

> "What story should we tell?"

Instead it asks:

> "What stories already exist?"

---

# Story Definition

Within IIF, a Story is defined as:

> A sequence of related knowledge units connected by time, people, place, conflict, transformation, or meaning.

A story is **not**:

- a paragraph
- a subtitle block
- a question
- a long answer

A story is a complete narrative unit.

---

# Story Discovery Pipeline

```text
Knowledge Graph

↓

Relationship Graph

↓

Narrative Signals

↓

Story Candidates

↓

Story Reconstruction

↓

Story Classification

↓

Story Evaluation

↓

Story Database
```

---

# Story Triggers

The engine begins detecting a story whenever one or more of the following occurs:

- Time shift
- Place shift
- Character introduction
- Emotional change
- Conflict
- Decision
- Failure
- Success
- Lesson
- Turning point
- Surprise
- Memory reconstruction

---

# Story Anatomy

Every story is decomposed into structured components.

```yaml
Story ID:

Title:

Beginning:

Context:

Characters:

Location:

Timeline:

Conflict:

Turning Point:

Resolution:

Lesson:

Emotion Curve:

Historical Value:

Visual Potential:

Evidence:

Confidence:
```

---

# Story Types

Each story belongs to one or more categories.

## Personal Story

Childhood

Marriage

Education

Work

Migration

---

## Historical Story

Village

Organization

Event

War

Construction

Development

---

## Cultural Story

Tradition

Food

Clothing

Celebration

Craft

Dialect

---

## Sports Story

Match

Tournament

Player

Coach

Playground

Club

---

## Educational Story

Teacher

School

Student

Lesson

Learning

---

## Emotional Story

Loss

Hope

Fear

Joy

Achievement

Failure

---

## Documentary Story

Rare memory

Unknown fact

Visual reconstruction

Archive opportunity

---

# Story Completeness

Every story receives a completeness score.

Components

Beginning

Context

Conflict

Ending

Lesson

Visual Support

Historical Support

---

# Story DNA

Each story receives its own DNA profile.

```yaml
Story DNA

Historical Density

Emotional Density

Visual Density

Educational Density

Archive Density

Production Difficulty

Community Value

Narrative Strength
```

---

# Story Scoring

Every story is evaluated independently.

Criteria

Historical Importance

Uniqueness

Emotion

Visual Opportunity

Archive Potential

Educational Value

Community Impact

Production Cost

Longevity

Reuse Potential

Each criterion:

0–10

---

# Story Ranking

Output

Tier S

Institutional documentary

---

Tier A

Episode highlight

---

Tier B

Reel

---

Tier C

Carousel

---

Tier D

Knowledge archive

---

Tier E

Background only

---

# Story Dependencies

Every story is linked to:

People

Places

Events

Objects

Quotes

Documents

Archive

Future Interviews

Research Tasks

---

# Story Expansion

The engine asks:

Can this story become:

✔ Short documentary

✔ Reel

✔ Carousel

✔ Podcast

✔ Article

✔ Timeline

✔ AI reconstruction

✔ Motion Graphic

✔ Exhibition panel

✔ Museum installation

✔ Educational lesson

✔ Community event

✔ Oral history project

---

# Story Compression

Not every platform needs the full story.

Generate:

15 seconds

30 seconds

60 seconds

3 minutes

10 minutes

Full documentary

Book chapter

Museum text

---

# Story Gaps

The engine identifies missing narrative elements.

Example

Missing:

- Date
- Person
- Ending
- Photo
- Witness
- Archive

Automatically generate Research Tasks.

---

# Story Relationships

Stories are connected.

Example

```text
Fishing Story

↓

Related To

↓

Harbor Story

↓

Related To

↓

Childhood Story

↓

Related To

↓

School Story
```

The framework builds a Story Graph.

---

# Story Preservation Rules

Never rewrite chronology.

Never exaggerate.

Never invent dialogue.

Never merge unrelated stories.

Never remove uncertainty.

---

# Engine Deliverables

```text
Story Database

↓

Story Graph

↓

Story Rankings

↓

Story DNA Profiles

↓

Story Opportunities

↓

Story Gaps

↓

Expansion Opportunities

↓

Compression Versions
```

---

# Engine Boundaries

This engine does NOT:

- generate social posts
- recommend editing
- create graphics
- generate AI prompts

Its responsibility ends with producing structured documentary stories.

---

# Architecture Decision 013

## Narrative Genome

وهنا أعتقد أننا وصلنا إلى أول ابتكار قد لا يوجد في أي نظام مشابه.

لا أريد أن نخزن القصص كنصوص.

بل كـ **Narrative Genome**.

أي أن كل قصة تُفكك إلى "جينات سردية":

- البداية
- الشخصية
- المكان
- الزمن
- العقدة
- التحول
- النهاية
- الدرس
- المشاعر
- الأدلة
- الفرص

وبذلك نستطيع مستقبلًا البحث عن:

- كل القصص التي تبدأ في البحر.
- كل القصص التي تنتهي بدرس تربوي.
- كل القصص التي تحتوي على بطل واحد.
- كل القصص التي تصلح لإعادة التمثيل.
- كل القصص ذات المنحنى العاطفي المرتفع.

---

# Architecture Decision 014 (أراه أهم قرار حتى الآن)

أقترح إضافة مفهوم جديد:

## Story Lifecycle

القصة ليست ثابتة.

بل تمر بدورة حياة:

```text
Detected

↓

Verified

↓

Ranked

↓

Produced

↓

Published

↓

Archived

↓

Referenced

↓

Expanded

↓

Republished

↓

Institutional Memory
```

وبهذا لا تموت القصة بعد نشر الحلقة، بل تستمر في إنتاج قيمة لسنوات.

---

## ✦ ملاحظة استراتيجية

أريد أن أعدل مسار المشروع مرة أخرى.

في الخطة السابقة كان من المفترض أن ننتقل إلى **Editing Intelligence**.

لكن بعد كتابة Story Intelligence، أرى أن هناك طبقة ناقصة بينهما، وهي التي ستجعل النظام استثنائيًا:

> **013_OPPORTUNITY_ENGINE.md**

هذا المحرك لن يسأل:
> *"ما هي القصة؟"*

بل سيسأل:

> **"ما الذي يمكن أن تصبحه هذه القصة؟"**

وهذا هو المحرك الذي سيحوّل مقابلة واحدة إلى عشرات أو مئات الأصول الإعلامية، ويجعل IIF بالفعل **Content Intelligence Operating System** وليس مجرد نظام لتحليل المقابلات. أعتقد أن هذا سيكون أحد أكثر المحركات تأثيرًا في المشروع كله.

## Prompt:
7/8/2026, 4:50:44 PM

التالي

## Response:
7/8/2026, 4:50:53 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى **الابتكار الذي سيجعل IIF مختلفًا عن أي Framework موجود اليوم**.

من الآن فصاعدًا لن يكون النظام محللًا للمقابلات...

بل سيصبح **محرك اكتشاف الفرص (Opportunity Discovery System).**

وهذه الفكرة، في رأيي، هي قلب المشروع.

---

