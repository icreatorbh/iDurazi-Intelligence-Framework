---
id: 024
title: "Location Card Intelligence Engine (LCIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/023_archive_card_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 024

```text
024_LOCATION_CARD_ENGINE.md
```

---

# Location Card Intelligence Engine (LCIE)

Version 1.0

---

# Mission

The Location Card Intelligence Engine determines when geographic information should appear and how location context should be communicated to the audience.

The engine does not display maps.

It determines when geographical understanding becomes necessary.

---

# Philosophy

Places are documentary characters.

They are not backgrounds.

Understanding a place often means understanding the story.

---

# Core Principle

Never show a location simply because it exists.

Show it only when location improves understanding.

---

# Inputs

The engine consumes

- Place Entities
- Story Database
- Knowledge Graph
- Timeline
- Editorial Timeline
- Visual Intelligence Engine
- Verification Engine

---

# Outputs

```text
Location Timeline

↓

Location Cards

↓

Map Requests

↓

Drone Requests

↓

Historical Location Report

↓

Geographic Knowledge Report
```

---

# Location Categories

Every place belongs to one or more categories.

## Village

Diraz

Barbar

Bani Jamra

...

---

## Neighborhood

Old Quarter

Fishing District

Traditional Houses

---

## Landmark

Mosque

School

Harbor

Club

Majlis

Market

---

## Natural Location

Sea

Beach

Palm Grove

Spring

Farm

---

## Historical Site

Old Harbor

Old Playground

Pearling Area

Traditional Well

---

## Building

House

School

Shop

Club

Husseiniya

---

# Geographic Context Rules

Every place answers

Where?

Why here?

Why is this place important?

---

# Location Card Object

```yaml
Location ID

Name

Historical Name

Modern Name

Category

Coordinates

Confidence

Historical Importance

Related People

Related Stories

Related Events

Related Images
```

---

# Map Recommendation

The engine determines whether

No Map

Simple Map

Animated Route

Historical Map

Modern Comparison

Satellite View

Hand Drawn Map

is required.

---

# Drone Recommendation

Recommend Drone only when

Current location still exists.

Visual geography matters.

The place improves documentary understanding.

---

# Historical Geography

If the place has changed,

Generate

Before / After Opportunity

---

# Location Timeline

Example

```text
Guest mentions

Old Harbor

↓

Location Card

↓

Map

↓

Drone

↓

Archive Photo

↓

Back to Interview
```

---

# Geographic Relationships

Every place links to

People

Stories

Objects

Organizations

Events

Documents

Lexicon

Archive

---

# Geographic Hierarchy

Example

```text
Bahrain

↓

Northern Governorate

↓

Diraz

↓

Old Harbor

↓

Fishing Pier
```

---

# Place Evolution

Places evolve.

Example

```text
1958

Palm Farm

↓

1975

Football Field

↓

1992

Housing Area

↓

2026

Public Park
```

The framework stores every stage.

---

# Unknown Places

If the guest mentions

"المطوع"

or

"بيت بو علي"

without sufficient context

Generate

Research Task

Community Question

Archive Search

---

# Documentary Context

Location Cards may display

Historical Name

Modern Name

Alternative Name

Local Name

Only when relevant.

---

# Community Interaction

وهنا أضيف ميزة جديدة.

إذا ذُكر مكان قديم اختفى

Generate

```text
Memory Recovery Campaign
```

Examples

- من يتذكر هذا المكان؟
- هل لديكم صور؟
- هل يعرف أحد موقعه بالضبط؟
- هل تغير اسمه؟
- هل توجد قصة مرتبطة به؟

---

# Deliverables

```text
Location Database

↓

Location Cards

↓

Map Requests

↓

Drone Requests

↓

Historical Geography Report

↓

Community Campaigns
```

---

# Engine Boundaries

The engine does NOT

- draw maps
- generate drone footage
- design cards

It determines **when geographic explanation becomes necessary**.

---

# Architecture Decision 038

## Living Historical Map

وهذه من الأفكار التي أعتقد أنها ستكون من أهم مشاريع iDurazi مستقبلًا.

بدلاً من أن تكون لدينا خريطة واحدة للدراز...

نبني **خريطة زمنية حيّة**.

مثلاً:

```
Diraz

↓

1960

↓

1970

↓

1980

↓

1990

↓

2000

↓

Today
```

وفي كل سنة تظهر:

- البيوت.
- البرحات.
- الملاعب.
- المآتم.
- المدارس.
- السواحل.
- الأسواق.
- المزارع.
- أماكن الصيد.

وبذلك تصبح كل مقابلة تضيف طبقة جديدة إلى خريطة تاريخية تفاعلية.

---

# Architecture Decision 039

## Spatial Memory Intelligence

وأعتقد أن هذه من أقوى الأفكار في المشروع.

لا نخزن المكان فقط...

بل **الذكريات المرتبطة بالمكان**.

مثلاً:

```
Old Harbor

↓

Fishing Stories

↓

Children Playing

↓

Boat Building

↓

Pearl Diving

↓

Traditional Words

↓

Historical Photos

↓

People

↓

Events
```

وبذلك إذا بحثنا عن **ميناء الدراز**، لا نحصل فقط على موقع جغرافي، بل على:

- جميع القصص.
- جميع الأشخاص.
- جميع الصور.
- جميع المقابلات.
- جميع المفردات القديمة.
- جميع الاقتباسات.
- جميع الأحداث.

أي أن المكان يصبح **ذاكرة حيّة**، وليس نقطة على الخريطة.

---

## ✦ Architecture Decision 040 (إضافة جديدة)

### Memory Density Index (MDI)

أقترح أن يحصل كل مكان على **مؤشر كثافة الذاكرة**.

بدل قياس أهمية المكان بعدد مرات ذكره فقط، يقيس النظام:

- عدد الأشخاص المرتبطين به.
- عدد القصص.
- عدد الصور.
- عدد الوثائق.
- عدد المفردات التراثية.
- عدد الأحداث التاريخية.
- عدد المقابلات التي ذكرته.
- عدد فرص المحتوى الناتجة عنه.

مثلاً:

| المكان | MDI |
|---------|----:|
| ميناء الدراز القديم | 98 |
| البرحة الشرقية | 91 |
| مدرسة الدراز القديمة | 84 |
| نادي الدراز | 95 |

وهذا المؤشر سيساعدك على معرفة **أي الأماكن تستحق حلقات مستقلة، أو مشاريع توثيق خاصة، أو حملات بحث مجتمعية**.

---

### ملاحظة استراتيجية

بعد هذه الوثيقة، أصبح لدينا جميع المكونات الأساسية اللازمة للهوية والمكان والاقتباس والأرشيف.

وأرى أن الخطوة التالية المنطقية هي:

> **025_TIMELINE_GRAPHICS_ENGINE.md**

لأن الزمن هو العمود الفقري لأي عمل وثائقي، وسنحتاج إلى نظام ذكي لعرض السنوات، وتسلسل الأحداث، والتواريخ، والمقارنات الزمنية بطريقة موحدة عبر جميع برامج iDurazi.

## Prompt:
7/8/2026, 5:04:13 PM

التالي

## Response:
7/8/2026, 5:04:17 PM

ممتاز.

والآن نصل إلى أحد أهم محركات الجرافيكس في النظام.

في الحقيقة، بعد مراجعة جميع الوثائق السابقة، اكتشفت أن **الزمن ليس مجرد رقم يظهر على الشاشة**.

في الوثائقي...

الزمن هو الذي يربط كل شيء.

الأشخاص.

الأماكن.

الصور.

الأحداث.

والقصص.

ولذلك سنبني أول Engine متخصص في الزمن.

---

