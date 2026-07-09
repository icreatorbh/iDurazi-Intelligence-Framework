---
id: 023
title: "Archive Card Intelligence Engine (ACIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/022_quote_card_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 023

```text
023_ARCHIVE_CARD_ENGINE.md
```

---

# Archive Card Intelligence Engine (ACIE)

Version 1.0

---

# Mission

The Archive Card Intelligence Engine is responsible for transforming archival material into structured documentary evidence.

It determines when archival material should appear, what information accompanies it, and how archival authenticity is preserved.

Archive material is treated as evidence.

Not decoration.

---

# Philosophy

Every archive photograph is a historical document.

Every document deserves context.

Never display archival material without explaining why it matters.

---

# Core Principle

Archive material should answer at least one documentary question.

Who?

Where?

When?

Why?

What happened?

If it answers none,

it should not appear.

---

# Inputs

The engine consumes

- Archive Database
- Story Database
- Knowledge Graph
- Verification Engine
- Editorial Timeline
- Visual Intelligence Engine

---

# Outputs

```text
Archive Timeline

↓

Archive Cards

↓

Evidence Notes

↓

Archive Metadata

↓

Archive References

↓

Archive Report
```

---

# Archive Categories

Every archive belongs to one category.

## Photograph

Portrait

Family

Village

Sports

School

Fishing

Ceremony

Festival

Aerial

Object

---

## Video

Film

Television

Home Video

News

---

## Newspaper

Article

Advertisement

Announcement

Results

---

## Official Document

Certificate

License

Passport

Government Record

---

## Personal Document

Letter

Notebook

Diary

Receipt

---

## Physical Object

Medal

Trophy

Tool

Boat

Uniform

Book

---

# Archive Metadata

Every archive item receives

```yaml
Archive ID:

Title:

Archive Type:

Estimated Date:

Exact Date:

Location:

People:

Owner:

Source:

Rights:

Verification Status:

Confidence:

Condition:

Restoration Status:
```

---

# Authenticity Rules

The engine never hides uncertainty.

Example

Instead of

1965

Use

Circa 1965

if uncertainty exists.

---

# Archive Confidence

Each archive item receives

Verified

Likely

Estimated

Unknown Date

Unknown Person

Needs Verification

---

# Archive Placement Rules

Archive appears only when

It increases understanding.

Never because

"The editor has a photo."

---

# Archive Duration

Depends on

Complexity

People Count

Reading Time

Visual Importance

Historical Importance

---

# Archive Focus

The engine determines

Zoom

Pan

Highlight

Face Focus

Object Focus

Text Highlight

Only when necessary.

---

# Archive Restoration

Every archive receives a restoration recommendation.

None

Basic Cleaning

Dust Removal

Perspective Fix

Color Restoration

AI Reconstruction

Manual Restoration

---

# Archive Attribution

Always preserve

Archive Owner

Collection

Museum

Family

Photographer

Source

Rights

---

# Archive Relationship

Every archive links to

People

Places

Stories

Events

Quotes

Timeline

Lexicon Entries

Organizations

---

# Archive Opportunity Detection

Every archive automatically generates opportunities.

Examples

Historical Reel

Before / After Comparison

Carousel

Research Article

Photo Restoration

Family Outreach

Community Identification Campaign

---

# Community Intelligence

وهنا أضيف ميزة جديدة خاصة بـ iDurazi.

إذا ظهرت صورة تحتوي على أشخاص غير معروفين

يقترح النظام تلقائيًا:

```text
Community Identification Campaign
```

مثل:

> هل تعرف أحد الأشخاص في هذه الصورة؟

> ساعدنا في التعرف عليهم.

> هل تملك نسخة أوضح؟

> هل تعرف سنة التقاطها؟

أي أن الأرشيف نفسه يصبح وسيلة لجمع المعرفة.

---

# Unknown Detection

The engine identifies

Unknown Faces

Unknown Places

Unknown Dates

Unknown Objects

Unknown Events

Automatically creates

Research Tasks

---

# Archive Lifecycle

```text
Discovered

↓

Digitized

↓

Restored

↓

Verified

↓

Published

↓

Referenced

↓

Community Updated

↓

Institutional Archive
```

---

# Archive Quality Score

Every archive receives

Historical Value

Visual Quality

Restoration Need

Uniqueness

Community Value

Research Value

Reuse Potential

---

# Deliverables

```text
Archive Database

↓

Archive Timeline

↓

Archive Cards

↓

Restoration Tasks

↓

Research Tasks

↓

Community Campaigns

↓

Evidence Report
```

---

# Engine Boundaries

The Archive Card Engine does NOT

- restore photos
- design cards
- animate graphics
- edit images

Its responsibility is determining how archival evidence should be presented.

---

# Architecture Decision 035

## Living Archive System

وهنا أعتقد أننا نضيف أهم ميزة في قسم الأرشيف.

الأرشيف لا يبقى ثابتًا.

كل صورة يمكن أن تتطور مع الزمن.

مثال:

```
Image 0043

↓

2026

Unknown Person

↓

2027

Identified by Community

↓

2028

Family confirms name

↓

2029

New interview references image

↓

2031

Appears in documentary
```

أي أن كل صورة لها **تاريخ تطور**، وليس مجرد ملف JPG.

---

# Architecture Decision 036

## Community Archive Intelligence

وأعتقد أن هذه ستكون من أكثر الأفكار قيمة لمشروع iDurazi.

بدل أن يكون المجتمع **مستهلكًا للأرشيف**...

يجعله النظام **شريكًا في بنائه**.

كل صورة، وكل وثيقة، وكل فريق رياضي، وكل مشهد قديم يمكن أن يولد:

- حملة للتعرف على الأشخاص.
- طلب معلومات إضافية.
- طلب صور مشابهة.
- تصحيح تاريخ.
- تصحيح موقع.
- إضافة قصة مرتبطة.
- إضافة مفردات قديمة ظهرت في الصورة.
- ربط الصورة بمقابلات أخرى.

---

## ✦ Architecture Decision 037 (إضافة مستوحاة من ملاحظتك عن المفردات القديمة)

### Heritage Knowledge Mining

لن يقتصر النظام على استخراج الكلمات القديمة من **النصوص** فقط.

بل أيضًا من **الصور والوثائق**.

مثلاً إذا ظهرت في صورة:

- قرقور.
- مشعاب.
- جالبوت.
- فانوس قديم.
- ميزان لؤلؤ.
- زي رياضي قديم.
- لافتة متجر قديم.

فإن النظام يقترح:

- إنشاء **Lexicon Entry**.
- ربط الكلمة بالقصة والصورة.
- إنشاء منشور "هل تعرف ما اسم هذه الأداة؟".
- إنشاء Carousel يشرح استخدامها.
- طلب شهادات من كبار السن.
- البحث عن صور أخرى لنفس الأداة.
- إضافة الأداة إلى **Living Cultural Dictionary**.

أي أن **كل عنصر يظهر في الصورة يمكن أن يتحول إلى فرصة معرفية وتفاعلية**، وليس فقط الأشخاص أو النصوص.

---

وأعتقد أن هذه الإضافة تجعل مشروعك لا يوثق **المقابلات فقط**، بل يوثق أيضًا **اللغة البصرية للتراث البحريني**، وهو امتداد طبيعي لفلسفة iDurazi في حفظ الذاكرة الشفهية والمادية معًا.

## Prompt:
7/8/2026, 5:03:19 PM

التالي

## Response:
7/8/2026, 5:03:23 PM

ممتاز.

الآن نصل إلى Component سيستخدم باستمرار في برامجك الثلاثة، خصوصًا **وجوه درازية** و**ذاكرة الملاعب**.

ففي كل مرة يذكر الضيف مكانًا لا يعرفه المشاهد، نحتاج إلى تعريفه بسرعة.

ولهذا سنبني:

---

