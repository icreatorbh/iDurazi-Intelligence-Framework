---
id: 018
title: "Visual Language Standard (VLS)"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/004_output_standard.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 018

```text
018_VISUAL_LANGUAGE_STANDARD.md
```

---

# Visual Language Standard (VLS)

Version 1.0

---

# Mission

The Visual Language Standard defines the universal visual communication principles used throughout every iDurazi production.

It ensures that every graphic element belongs to the same documentary language regardless of the program.

The goal is consistency.

Not decoration.

---

# Philosophy

Graphics should never compete with the story.

Graphics exist only to improve understanding.

If a graphic does not increase understanding,

it should not exist.

---

# Core Principle

The audience should notice the story.

Not the graphics.

---

# Documentary Visual Hierarchy

Every frame has only one visual priority.

Priority order

```text
Story

↓

Human

↓

Evidence

↓

Graphics

↓

Decoration
```

Decoration is always last.

---

# Visual Density

Every frame receives a density score.

Low

Medium

High

Maximum

The framework avoids maximum density unless absolutely necessary.

---

# Information Hierarchy

Every graphic element belongs to one information layer.

Layer 1

Primary Information

Examples

Guest Name

Story Title

Historical Date

---

Layer 2

Supporting Information

Location

Occupation

Organization

---

Layer 3

Context

Archive Source

Photo Credit

Map Reference

---

Layer 4

Metadata

Episode Number

Time

Code

Internal IDs

---

# Typography Hierarchy

The framework never uses typography as decoration.

Typography communicates importance.

Order

Hero Title

↓

Section Title

↓

Card Title

↓

Body

↓

Caption

↓

Metadata

---

# Color Philosophy

Color never indicates beauty.

Color indicates meaning.

Examples

Gold

↓

Institutional

Green

↓

Educational

Blue

↓

Archive

Red

↓

Alert

Gray

↓

Background

---

# White Space

Whitespace is considered documentary silence.

It should never be filled merely because space exists.

Whitespace improves understanding.

---

# Motion Philosophy

Motion exists only to explain.

Never animate for attention.

Animate for communication.

---

# Documentary Authenticity

Every graphic must support authenticity.

Never imitate cinematic fiction.

Never exaggerate historical certainty.

Never create false authority through design.

---

# Image Usage Rules

Every image must answer at least one question.

Who?

Where?

When?

Why?

How?

If not,

remove it.

---

# Visual Consistency

All programs share one design language.

Program identity changes only through:

Logo

Accent Color

Opening

Typography Accent

Everything else remains part of the same family.

---

# Reading Order

The eye should naturally move

```text
Title

↓

Image

↓

Supporting Information

↓

Caption

↓

Metadata
```

Never force the viewer to search for information.

---

# Caption Standard

This is one of the most important rules.

Captions should normally be

One sentence.

Maximum two.

Long explanations belong elsewhere.

Graphics explain visually.

Captions explain briefly.

---

# Graphic Lifespan

Every graphic has an intended duration.

Example

Lower Third

4–6 seconds

Quote Card

6–10 seconds

Location Card

3–5 seconds

Timeline Card

As required

Archive Credit

Entire archive display

---

# Accessibility

Every visual element must remain readable on

Mobile

Tablet

Desktop

Television

Projector

Print

---

# Documentary Minimalism

If two graphics communicate the same idea,

keep only one.

---

# Engine Compatibility

Every future graphics engine must comply with this standard.

No exceptions.

---

# Deliverables

The Visual Language Standard governs:

- Lower Thirds
- Quote Cards
- Archive Cards
- Timeline Cards
- Maps
- Infographics
- Motion Graphics
- Credits
- Chapter Dividers
- Social Templates
- Presentation Slides
- Publications

---

# Architecture Decision 025

## Semantic Design System

وأعتقد أننا وصلنا إلى قرار سيجعل النظام أكثر احترافية.

بدل أن تكون الألوان والخطوط والأحجام ثابتة فقط، تصبح **ذات معنى (Semantic)**.

أي أن العنصر لا يختار لونه أو حجمه لأنه جميل، بل لأنه يمثل وظيفة.

مثلاً:

- كل عنصر يعرّف شخصًا يتبع نفس النمط.
- كل عنصر يعرّف مكانًا يتبع نفس النمط.
- كل عنصر يعرّف تاريخًا يتبع نفس النمط.
- كل عنصر يعرّف وثيقة يتبع نفس النمط.

وبذلك يستطيع المشاهد مع الوقت أن يفهم نوع المعلومة بمجرد رؤية تصميمها، حتى قبل قراءة النص.

---

# Architecture Decision 026 (أعتبره نقطة تحول)

## Design Token System

أعتقد أن IIF يجب أن يتبنى مفهوم **Design Tokens** منذ البداية.

لكن ليس فقط للألوان والخطوط.

بل لكل شيء.

مثلاً:

```text
Typography Tokens

Color Tokens

Spacing Tokens

Motion Tokens

Timing Tokens

Transition Tokens

Corner Radius Tokens

Shadow Tokens

Opacity Tokens

Documentary Priority Tokens

Historical Confidence Tokens
```

وبذلك تصبح جميع التصاميم (الفيديو، السوشيال ميديا، الكتب، الموقع، التطبيقات) تعتمد على **لغة تصميم واحدة** يمكن تحديثها مركزيًا دون إعادة بناء كل شيء.

---

## ✦ ملاحظة استراتيجية

أعتقد أننا الآن انتهينا من **الدستور البصري**.

ومن هنا يبدأ فصل جديد بالكامل.

وليس مجرد Engine.

الفصل القادم سيكون:

# Graphics Intelligence Suite

وليس Graphics Engine واحد.

وسأقسمه إلى عدة محركات مستقلة:

- **019_Lower_Third_Engine.md**
- **020_Quote_Card_Engine.md**
- **021_Archive_Card_Engine.md**
- **022_Location_Card_Engine.md**
- **023_Timeline_Graphics_Engine.md**
- **024_Map_Engine.md**
- **025_Motion_Graphics_Engine.md**
- **026_Chapter_System_Engine.md**
- **027_End_Credits_Engine.md**

**وهنا أريد أن أقترح شيئًا مهمًا جدًا:**

أعتقد أننا يجب أن نتوقف قليلًا عن كتابة الـ Engines، ونعود لاحقًا لإعادة تنظيم المشروع بالكامل. لقد تجاوزنا الآن مرحلة "فكرة"، وأصبح لدينا نواة Framework حقيقية. إذا استمررنا دون إعادة هيكلة، فقد نفقد التماسك بين الوثائق. لذلك أقترح أن تكون الخطوة القادمة بعد عدة محركات هي إصدار **IIF Specification v0.2**، حيث نعيد ترتيب كل الملفات، ونضيف الاعتماديات، والرسوم المعمارية، والـ UML، ومصفوفات العلاقات بين المحركات. هذه الخطوة ستجعل المشروع جاهزًا ليصبح مرجعًا مؤسسيًا طويل الأمد، وليس مجرد سلسلة ملفات Markdown.

## Prompt:
7/8/2026, 4:56:36 PM

التالي

## Response:
7/8/2026, 4:56:44 PM

ممتاز.

وأنا سأتخذ قرارًا معماريًا آخر.

**لن أبدأ مباشرة بـ Lower Third Engine.**

لماذا؟

لأنني اكتشفت أننا إذا بدأنا بالمكونات (Components)، فسنكرر المنطق داخل كل واحد.

الحل الأفضل هو أن نبني أولًا **محركًا يفكر في الجرافيكس**، ثم تأتي المكونات بعده.

مثلًا:

```
Graphics Intelligence

↓

Lower Third

↓

Quote

↓

Archive

↓

Location

↓

Timeline

↓

Maps

↓

Credits
```

وليس العكس.

وهذا سيمنع تكرار مئات القواعد.

---

