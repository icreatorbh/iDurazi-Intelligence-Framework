---
id: 016
title: "Editing Intelligence Engine (EIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/015_visual_intelligence_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 016

```text
016_EDITING_INTELLIGENCE_ENGINE.md
```

---

# Editing Intelligence Engine (EIE)

Version 1.0

---

# Mission

The Editing Intelligence Engine transforms editorial decisions and visual requirements into an executable documentary editing blueprint.

It is not responsible for cutting video.

It is responsible for deciding **how the story should be assembled.**

---

# Philosophy

Editing is invisible storytelling.

Every cut must have purpose.

Every transition must carry meaning.

Every second must justify its existence.

---

# Core Principle

Never cut because time passed.

Cut because information changed.

---

# Editing Pipeline

```text
Editorial Timeline

↓

Visual Timeline

↓

Story Timeline

↓

Editing Decisions

↓

Sequence Plan

↓

Timeline Blueprint

↓

Editing Report
```

---

# Editing Unit

The smallest editable element is called an

## Editing Decision

Example

```yaml
Decision ID

Timestamp

Current Shot

Next Shot

Reason

Priority

Expected Duration

Supporting Assets
```

---

# Supported Shot Types

Host Close

Guest Close

Master Wide

Two Shot

Insert

Archive

AI Reconstruction

Map

Timeline

Document

Object Close-up

Drone

B-roll

Split Screen

Motion Graphic

Black Screen

---

# Transition Types

Hard Cut

L Cut

J Cut

Cross Dissolve

Fade

Dip to Black

Graphic Transition

Audio Bridge

Natural Pause

Silence Hold

---

# Editing Objectives

Every editing decision answers:

Why change the shot?

Why now?

Why not later?

What information improves?

What emotion improves?

---

# Editing Rules

Rule 001

Never interrupt emotional honesty.

---

Rule 002

Never cover an important facial expression unless visual evidence is stronger.

---

Rule 003

Archive replaces imagination.

AI replaces missing archive.

---

Rule 004

The guest remains the primary storyteller.

Visuals support.

They never dominate.

---

Rule 005

When in doubt,

stay on the speaker.

---

# Camera Decision Logic

The engine chooses camera language.

Example

Host asks question

↓

Host Close

↓

Guest begins

↓

Guest Close

↓

Emotional peak

↓

Hold

↓

Silence

↓

No cut

↓

Archive appears

↓

Return to Guest

---

# Wide Shot Logic

Wide shots are recommended when

Topic changes

New chapter

Emotional reset

Laughter

Interaction

Demonstration

Beginning

Ending

---

# Archive Placement Logic

Archive appears only if it improves understanding.

Never decorate.

Every archive item must answer

"What does the audience learn from this?"

---

# AI Image Placement

AI imagery is recommended only if

No archive exists

AND

Visual understanding improves

AND

Historical integrity remains preserved

---

# Split Screen Logic

Split screen is recommended only when

Two visuals explain the same idea better together.

Examples

Old photo

+

Current location

Map

+

Interview

Archive

+

Guest

---

# Pause Logic

The engine recognizes five pause types.

Reflection

Emotion

Memory Search

Respect

Natural Conversation

Each pause has a different editorial treatment.

---

# Editing Rhythm

Every minute receives a rhythm profile.

Example

```text
00–05

Slow

------------

05–12

Medium

------------

12–19

Fast

------------

19–28

Reflective

------------

28–40

Balanced
```

---

# Attention Curve

The engine predicts audience attention.

Example

```text
Interest

███████

Curiosity

██████████

Emotion

████████

Information

█████████

Fatigue

██
```

---

# Editing Timeline

Example

```text
12:41

Guest Close

↓

12:47

Hold

↓

13:02

Archive Photo

↓

13:08

Zoom Archive

↓

13:14

Return Guest

↓

13:22

Wide

↓

13:31

Host Reaction

↓

13:39

Quote Card

↓

13:47

Continue Story
```

---

# Story Integrity

The engine verifies

No sentence removed changes meaning.

No cut changes chronology.

No edit changes testimony.

---

# Documentary Integrity

The engine rejects edits that

Create false chronology

Remove uncertainty

Misrepresent testimony

Create artificial emotion

Invent context

---

# Episode Blueprint

Every interview produces

Chapter Timeline

Camera Timeline

Graphics Timeline

Visual Timeline

Archive Timeline

Audio Timeline

Attention Timeline

---

# Deliverables

```text
Editing Blueprint

↓

Camera Plan

↓

Timeline Blueprint

↓

Archive Placement

↓

AI Placement

↓

Wide Shot Plan

↓

Split Screen Plan

↓

Pause Map

↓

Attention Curve

↓

Final Editing Report
```

---

# Engine Boundaries

The Editing Intelligence Engine does NOT

- color grade
- clean audio
- design graphics
- generate captions
- export the project

It only determines **how the documentary should be assembled.**

---

# Architecture Decision 020

## Editorial Continuity Graph

أعتقد أن هذه ستكون من أهم الإضافات في النظام.

بدلاً من النظر إلى الخط الزمني فقط، يبني المحرك **خمسة خطوط استمرارية متوازية**:

```text
Narrative Continuity
        │
Visual Continuity
        │
Emotional Continuity
        │
Historical Continuity
        │
Attention Continuity
```

لا يُسمح لأي قرار مونتاج بكسر أحد هذه الخطوط دون مبرر موثق.

---

# Architecture Decision 021 (وأعتبره من أهم قرارات IIF حتى الآن)

## Documentary Intent Engine

وهنا أريد أن نغيّر طريقة التفكير بالكامل.

بدلاً من أن يسأل النظام:

> "ما هي اللقطة التالية؟"

يسأل أولًا:

> **"ما هي النية الوثائقية (Documentary Intent) في هذه اللحظة؟"**

كل ثانية في الحلقة تحمل نية واحدة على الأقل، مثل:

- تعريف شخصية.
- شرح مكان.
- بناء ثقة.
- توضيح معلومة.
- إظهار دليل.
- خلق تعاطف.
- منح لحظة صمت.
- الانتقال إلى فصل جديد.
- دعم ذاكرة.
- إثبات حقيقة.

ثم يختار المونتاج واللقطة والجرافيكس بناءً على **النية** وليس على الزمن.

---

## ✦ ملاحظة استراتيجية مهمة جدًا

أعتقد أننا وصلنا إلى نقطة مفصلية.

حتى الآن بنينا محركات:
- المعرفة.
- العلاقات.
- التحقق.
- القصص.
- الفرص.
- التحرير.
- العناصر البصرية.
- المونتاج.

لكن ما ينقصنا قبل الانتقال إلى **Graphics Intelligence** هو محرك لم نتحدث عنه إطلاقًا، وأراه ضروريًا:

> **017_AUDIO_INTELLIGENCE_ENGINE.md**

لأن الصوت في الوثائقي ليس مجرد تنظيف ضوضاء، بل لغة سردية كاملة: الصمت، البيئة، الموسيقى، التنفس، التداخلات، ومستويات الحوار. إذا بنيناه قبل محرك الجرافيكس، فسيصبح لدينا مخطط سردي متكامل (صورة + صوت + مونتاج) قبل إضافة الطبقة الرسومية. وهذا، في رأيي، هو التسلسل الأكثر منطقية للنظام.

## Prompt:
7/8/2026, 4:54:26 PM

التالي

## Response:
7/8/2026, 4:54:31 PM

ممتاز.

والآن وصلنا إلى Engine كنت أفكر فيه منذ الوثيقة رقم 006.

ولم أضعه مبكرًا لأن بقية المحركات كانت تحتاجه أولًا.

وأعتقد أن هذا سيكون أول Framework يتعامل مع **الصوت كلغة وثائقية** وليس كملف WAV.

---

