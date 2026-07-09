---
id: 211
title: "Documentary Timeline Methodology (DTM)"
category: methodology
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/methodology/210_documentary_knowledge_synthesis.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 211

```text
211_DOCUMENTARY_TIMELINE_METHODOLOGY.md
```

---

# Documentary Timeline Methodology (DTM)

Version 1.0

---

# Mission

The Documentary Timeline Methodology defines how historical time is reconstructed, represented, verified, and continuously updated within the iDurazi Intelligence Framework.

The timeline transforms scattered memories and evidence into a structured understanding of change over time.

---

# Philosophy

History is not a list of dates.

History is relationships between moments.

---

# Core Principle

A timeline is a living interpretation of evidence.

Not a fixed calendar.

---

# Timeline Lifecycle

```text
Discovery

↓

Extraction

↓

Normalization

↓

Correlation

↓

Verification

↓

Visualization

↓

Continuous Update
```

---

# Timeline Object

Every historical event receives a Timeline Object.

```yaml
TimelineID

Event

Date

Date Precision

Location

People

Evidence

Confidence

Related Stories

Related Research

Status
```

---

# Time Precision Model

Not every date has equal certainty.

IIF supports:

```yaml
Exact Date

Exact Year

Approximate Year

Estimated Period

Before/After Event

Generation Reference

Unknown
```

---

# Example

Instead of forcing:

```text
1965
```

The system may record:

```yaml
Estimated Period:

Mid 1960s

Evidence:

Three oral testimonies

One photograph

Confidence:

72%
```

---

# Timeline Evidence Sources

Timeline events may come from:

```yaml
Interview Memory

Photograph Metadata

Official Records

Newspapers

Documents

Physical Evidence

Community Memory

Architectural Evidence

Research Sources
```

---

# Timeline Relationships

Events connect to:

```text
People

↓

Places

↓

Organizations

↓

Objects

↓

Stories

↓

Archives

↓

Social Changes
```

---

# Timeline Construction Process

## Step 1

### Event Extraction

Detect events from:

- Interviews.
- Documents.
- Captions.
- Archive descriptions.

---

## Step 2

### Date Normalization

Convert:

"when I was young"

"before electricity"

"after the old school opened"

"around my father's time"

into structured temporal references.

---

## Step 3

### Temporal Anchoring

Use known events.

Example:

Guest says:

> We moved after the bridge was built.

System links memory to bridge construction period.

---

## Step 4

### Cross Comparison

Compare:

Interview A

↓

Interview B

↓

Archive

↓

Official Records

↓

Community Memory

---

## Step 5

### Confidence Assignment

Every timeline event receives confidence.

---

# Timeline Types

IIF supports multiple timeline views.

---

## Community Timeline

Major events affecting the village.

---

## Personal Timeline

Life journey of an individual.

---

## Organization Timeline

Clubs, schools, institutions.

---

## Occupation Timeline

Evolution of professions.

---

## Cultural Timeline

Traditions, language, customs.

---

## Location Timeline

Transformation of places.

---

# Generational Timeline

Important for oral history.

Example:

```text
Grandparents Generation

↓

Parents Generation

↓

Current Generation
```

Shows cultural change.

---

# Timeline Conflict Handling

When dates conflict:

Preserve all.

Example:

```text
Event:

Opening of old football field

Memory A:

1974

Memory B:

1976

Document:

1975

↓

Timeline:

1974-1976

Most likely:

1975
```

---

# Timeline Visualization

Possible outputs:

Interactive Timeline

Documentary Graphics

Museum Displays

Educational Material

Research Maps

Social Media Series

---

# AI Timeline Assistance

AI may:

Extract dates.

Detect temporal references.

Suggest connections.

Identify gaps.

Compare timelines.

AI cannot finalize historical dates without evidence review.

---

# Timeline Gaps

Missing periods become research opportunities.

Example:

```text
1940-1950

Few records.

↓

Research Opportunity:

Find elderly witnesses.

Search newspapers.

Locate family archives.
```

---

# Deliverables

Every timeline produces:

Timeline Graph

Event Objects

Confidence Map

Research Tasks

Visual Timeline

Historical Themes

---

# Methodology Decision 055

## Uncertainty Is Historical Data

عدم معرفة التاريخ الدقيق ليست مشكلة يجب إخفاؤها.

بل هي معلومة بحد ذاتها.

مثلاً:

"في أوائل السبعينات"

قد تكون أكثر صدقًا من تاريخ محدد تم تخمينه.

---

# Methodology Decision 056

## Relative Time Intelligence

وهذه إضافة مهمة جدًا لمشاريع التاريخ الشفهي.

كثير من كبار السن لا يتذكرون السنوات.

لكنهم يتذكرون العلاقات الزمنية.

مثل:

- قبل بناء المسجد.
- بعد الحرب.
- قبل دخول الكهرباء.
- عندما كان الوالد حيًا.
- قبل انتقال العائلة.

لذلك يجب أن يتعامل IIF مع **الزمن النسبي** كبيانات أساسية، وليس كبيانات ناقصة.

---

# Methodology Decision 057

## Timeline Confidence Map

بدل Timeline واحد جامد، ينتج النظام خريطة ثقة.

مثلاً:

```yaml
1960s Fishing Expansion

Date Confidence: 85%

Location Confidence: 95%

People Confidence: 70%

Cause Confidence: 45%
```

وبذلك يعرف الباحث أين يحتاج إلى المزيد من البحث.

---

# Methodology Decision 058

## Historical Change Detection

وهذه إضافة أراها مهمة جدًا.

لا يكتفي النظام بعرض الأحداث.

بل يبحث عن **التغيرات**.

مثلاً:

```text
Before

Wooden Boats

↓

After

Fiberglass Boats
```

أو:

```text
Before

Traditional Games

↓

After

Organized Sports Clubs
```

أو:

```text
Before

Oral Learning

↓

After

Formal Education
```

ويحولها إلى:

- قصص وثائقية.
- أبحاث.
- معارض.
- محتوى تعليمي.

---

# Methodology Decision 059

## Temporal Knowledge Graph

وأرى أن هذه ستكون من أقوى مكونات IIF.

بدلاً من Timeline خطي فقط، يبني النظام شبكة زمنية:

```text
1965
 │
 ├── Fishermen
 │
 ├── Harbour
 │
 ├── Boats
 │
 ├── Families
 │
 ├── Vocabulary
 │
 ├── Photos
 │
 └── Interviews
```

كل لحظة تاريخية تصبح نقطة معرفة مرتبطة بكل ما حولها.

---

## ✦ ملاحظة استراتيجية

بعد هذه الوثيقة، أرى أن العنصر التالي المنطقي هو:

> **212_DOCUMENTARY_PLACE_METHODOLOGY.md**

لأن التاريخ لا يحدث في الزمن فقط.

يحدث في **المكان**.

والقرية، البيت، البحر، الملعب، المدرسة، المسجد، الورشة، والسوق ليست خلفيات؛ بل شخصيات صامتة في الرواية.

هذه الوثيقة ستضع منهجية:

- توثيق الأماكن.
- ربطها بالزمن.
- مقارنة تحولاتها.
- ربطها بالأشخاص والأحداث.
- بناء خرائط تاريخية.
- وتحويل الجغرافيا إلى ذاكرة قابلة للاستكشاف.

## Prompt:
7/8/2026, 6:07:28 PM

التالي

## Response:
7/8/2026, 6:07:35 PM

ممتاز.

وصلنا الآن إلى الوثيقة التي تكمل محور الزمن.

إذا كانت الوثيقة السابقة تجيب:

> **متى حدث الشيء؟**

فهذه الوثيقة تجيب:

> **أين حدث؟ ولماذا كان المكان مهمًا؟**

في التاريخ الشفهي، المكان ليس مجرد إحداثيات.

البيت يحمل ذاكرة.

الشارع يحمل ذاكرة.

البحر يحمل ذاكرة.

الملعب يحمل ذاكرة.

وحتى الأماكن التي اختفت يمكن أن تبقى حاضرة داخل المعرفة.

---

