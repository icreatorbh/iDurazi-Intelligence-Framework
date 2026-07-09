---
id: 025
title: "Timeline Graphics Intelligence Engine (TGIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/024_location_card_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 025

```text
025_TIMELINE_GRAPHICS_ENGINE.md
```

---

# Timeline Graphics Intelligence Engine (TGIE)

Version 1.0

---

# Mission

The Timeline Graphics Intelligence Engine transforms chronological information into visual documentary understanding.

Its responsibility is to determine when chronology requires visual support and how temporal relationships should be communicated.

Time is treated as documentary structure.

Not decoration.

---

# Philosophy

People rarely remember dates.

They remember sequences.

The engine visualizes sequences rather than isolated years.

---

# Core Principle

Never display a date.

Display historical understanding.

---

# Inputs

The engine consumes

- Story Database
- Event Database
- Historical Claims
- Knowledge Graph
- Verification Engine
- Editorial Timeline

---

# Outputs

```text
Timeline Graphics

↓

Historical Sequences

↓

Chronology Reports

↓

Timeline Cards

↓

Time Comparison Graphics

↓

Timeline Blueprint
```

---

# Timeline Categories

Every timeline belongs to one primary category.

## Personal Timeline

Birth

School

Marriage

Work

Retirement

Death

---

## Organization Timeline

Founded

Growth

Achievements

Transformation

Closure

---

## Historical Timeline

Village

Education

Sports

Fishing

Architecture

Religion

Community

---

## Event Timeline

Beginning

Duration

Ending

Aftermath

---

## Parallel Timeline

Two stories

Two people

Two villages

Two events

---

# Timeline Object

```yaml
Timeline ID

Title

Category

Start Date

End Date

Precision

Evidence

Confidence

Related Stories

Related People

Related Places

Related Documents
```

---

# Date Precision

The framework distinguishes between

Exact Date

Exact Year

Approximate Year

Decade

Historical Era

Unknown

Never fake precision.

---

# Historical Uncertainty

Example

Instead of

1964

Use

Circa 1964

If evidence is uncertain.

---

# Timeline Triggers

Generate timeline if

Three or more chronological events exist.

OR

Understanding depends on sequence.

OR

Audience may become confused.

---

# Timeline Density

The engine measures

Events per minute.

Too many

↓

Simplify.

Too few

↓

Remain hidden.

---

# Historical Layers

A timeline may contain multiple layers.

Example

```text
Village History

↓

Sports History

↓

Personal Life

↓

National Events
```

Each layer remains distinguishable.

---

# Comparative Timelines

Support

Before / After

Old vs New

Two Generations

Two Organizations

Parallel Lives

---

# Documentary Time

Recognize

Historical Time

Interview Time

Narrative Time

Editing Time

These are different concepts.

---

# Timeline Relationships

Each event links to

People

Places

Objects

Documents

Photos

Archive

Lexicon

Stories

---

# Visual Timeline Rules

Maximum visible events

Depends on readability.

Never overload.

---

# Timeline Continuity

Every timeline must preserve

Chronology

Historical Integrity

Evidence

Context

---

# Community Interaction

وهنا أضيف ميزة جديدة.

إذا وجد النظام فجوة زمنية

مثلاً

1968

↓

؟

↓

1974

Generate

```text
Historical Gap Investigation
```

Examples

- ماذا حدث خلال هذه الفترة؟
- هل توجد صور؟
- هل توجد بطولة؟
- هل تغير المكان؟
- هل يتذكر أحد هذه السنوات؟

---

# Timeline Evolution

Timelines are never static.

New interviews extend them.

Example

```text
Fishing Timeline

↓

Interview 07

↓

Interview 15

↓

Interview 31

↓

Interview 62
```

Timeline grows forever.

---

# Deliverables

```text
Master Timeline

↓

Timeline Cards

↓

Historical Sequences

↓

Comparison Graphics

↓

Gap Report

↓

Timeline Database
```

---

# Engine Boundaries

The engine does NOT

- animate timelines
- design timeline graphics
- edit video

It determines **how chronological information should be communicated**.

---

# Architecture Decision 041

## Living Timeline

وأعتقد أن هذه ستكون من أهم ميزات النظام.

لا يوجد Timeline خاص بكل حلقة.

بل يوجد Timeline واحد لكل موضوع.

مثلاً

Timeline للصيد.

Timeline لنادي الدراز.

Timeline للتعليم.

Timeline للمعلمين.

Timeline للمآتم.

Timeline لكرة القدم.

كل مقابلة تضيف أحداثًا جديدة إليه.

---

# Architecture Decision 042

## Multi-Scale Timeline

وهنا أعتقد أننا نضيف شيئًا لم أره في أنظمة مشابهة.

كل حدث يمكن عرضه على أكثر من مستوى زمني.

مثلاً:

```text
1972

↓

داخل قصة شخصية

↓

داخل تاريخ نادي الدراز

↓

داخل تاريخ قرية الدراز

↓

داخل تاريخ البحرين
```

أي أن نفس الحدث يمكن رؤيته من زوايا زمنية مختلفة دون تكرار البيانات.

---

# Architecture Decision 043 (وأعتبرها من أفضل إضافات المشروع)

## Documentary Time Navigator

بدلاً من أن يكون الـ Timeline مجرد عنصر رسومي، يصبح **أداة ملاحة داخل قاعدة المعرفة**.

إذا ضغط الباحث على سنة **1975**، يستطيع الوصول مباشرة إلى:

- جميع المقابلات التي ذكرتها.
- جميع الأشخاص المرتبطين بها.
- جميع الصور المؤرخة بها.
- جميع الوثائق.
- جميع الأحداث.
- جميع القصص.
- جميع المفردات التراثية التي ظهرت في تلك الفترة.
- جميع التغيرات المكانية المرتبطة بها.

وبذلك يتحول الزمن إلى **محور بحث واستكشاف**، وليس مجرد شريط سنوات.

---

## ✦ ملاحظة استراتيجية

بعد مراجعة ما بنيناه حتى الآن، أرى أن هناك محركًا ناقصًا سيكون ذا قيمة كبيرة لمشروع **iDurazi**:

> **026_RESEARCH_INTELLIGENCE_ENGINE.md**

هذا المحرك لن ينتج محتوى، بل سيحوّل كل:
- معلومة ناقصة،
- شخص مجهول،
- صورة غير مؤرخة،
- كلمة تراثية غير مفهومة،
- فجوة زمنية،
- أو مكان غير محدد،

إلى **خطة بحث ميدانية** (Research Action Plan) تتضمن:
- من يجب سؤاله.
- ما الوثائق المطلوبة.
- ما الصور المطلوبة.
- الجهات المحتملة.
- العائلات المرتبطة.
- المتاحف أو الأرشيفات ذات الصلة.
- وحتى أسئلة المقابلة التالية.

**برأيي، هذا المحرك سيكون من أكثر المحركات قيمة على المدى الطويل، لأنه لا يكتفي بتحليل المعرفة الموجودة، بل يقود عملية اكتشاف المعرفة الجديدة.**

## Prompt:
7/8/2026, 5:04:56 PM

التالي

## Response:
7/8/2026, 5:05:01 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى Engine لم يكن في الخطة الأصلية، لكنه بعد ما كتبناه أصبح **ضروريًا**.

في الحقيقة...

كل Engines السابقة كانت تجيب عن سؤال:

> ماذا نعرف؟

أما هذا المحرك فيجيب عن السؤال الأهم:

> **ماذا لا نعرف؟**

وأعتقد أن هذا هو الفرق بين نظام ذكاء حقيقي ونظام تلخيص.

---

