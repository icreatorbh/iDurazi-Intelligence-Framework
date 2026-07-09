---
id: 204
title: "Documentary Listening Framework (DLF)"
category: methodology
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/methodology/203_documentary_question_design.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 204

```text id="h2az9r"
204_DOCUMENTARY_LISTENING_FRAMEWORK.md
```

---

# Documentary Listening Framework (DLF)

Version 1.0

---

# Mission

The Documentary Listening Framework defines the professional methodology for listening during documentary interviews.

Listening is treated as an active documentary process that continuously discovers knowledge, evidence, research opportunities, and archival leads.

---

# Philosophy

The interviewer is not waiting to ask the next question.

The interviewer is continuously discovering documentary opportunities.

Listening is investigation.

---

# Core Principle

Listen for what is said.

Listen even harder for what is not said.

---

# Documentary Listening Model

```text id="d2lxqd"
Speech

↓

Observation

↓

Knowledge Detection

↓

Opportunity Detection

↓

Research Detection

↓

Verification Detection

↓

Preservation
```

---

# Listening Layers

Every interviewer listens on multiple layers simultaneously.

```text id="8b6t7v"
Words

↓

Meaning

↓

Knowledge

↓

Evidence

↓

Emotion

↓

Opportunity

↓

Silence

↓

Missing Information
```

---

# Layer 1

## Literal Listening

Capture exactly

Names

Dates

Places

Objects

Occupations

Vocabulary

Never paraphrase during listening.

---

# Layer 2

## Knowledge Listening

Continuously identify

Entities

Relationships

Events

Claims

Stories

Evidence

Research Opportunities

---

# Layer 3

## Documentary Listening

Detect

Historical importance

Rare information

Disappearing traditions

Community memory

Institutional value

Future educational value

---

# Layer 4

## Opportunity Listening

Listen for phrases such as

"I still have..."

"My brother knows..."

"There was a photograph..."

"My father wrote..."

"We used to call it..."

"My neighbour remembers..."

Every opportunity becomes a task.

---

# Layer 5

## Gap Listening

Actively detect

Missing dates

Unnamed people

Unknown places

Unfinished stories

Unexplained vocabulary

Incomplete chronology

Knowledge gaps are valuable findings.

---

# Layer 6

## Emotional Listening

Observe

Emotion

Hesitation

Pride

Regret

Joy

Silence

Excitement

Emotion often indicates hidden stories.

---

# Layer 7

## Context Listening

Always ask mentally

Why now?

Why this detail?

Why was this remembered?

What historical context surrounds this statement?

---

# Layer 8

## Community Listening

Identify

Future interviewees

Community experts

Families

Organizations

Collections

Private archives

Living witnesses

---

# Layer 9

## Lexicon Listening

Continuously detect

Traditional words

Old expressions

Nicknames

Local pronunciation

Occupational terminology

Religious expressions

Games

Songs

Proverbs

Each may become a Lexicon Object.

---

# Layer 10

## Visual Listening

Convert spoken information into visual opportunities.

Example

> We repaired nets under that old tree.

Possible outputs

- Photograph the tree.
- Locate historical maps.
- Search old aerial imagery.
- Reconstruct the location.
- Capture present-day comparison.

---

# Documentary Listening Loop

```text id="d8m95h"
Listen

↓

Detect

↓

Evaluate

↓

Follow

↓

Extract

↓

Verify

↓

Continue Listening
```

Never stop listening while speaking.

---

# Active Listening Behaviors

Maintain eye contact.

Allow pauses.

Observe body language.

Do not interrupt.

Do not mentally prepare the next question while listening.

---

# Documentary Signals

High-value signals include

"I don't remember exactly..."

"My grandfather used to say..."

"We had another name..."

"Only one person still remembers..."

"I think there was..."

"We lost those photographs..."

These deserve immediate attention.

---

# Listening Deliverables

Every interview produces

Knowledge Signals

Research Signals

Archive Signals

Story Signals

Lexicon Signals

Community Signals

Verification Signals

---

# Listening Evaluation

Measure

Knowledge captured

Signals detected

Opportunities discovered

Research generated

Archive leads

Missed opportunities

Listening interruptions

---

# Methodology Decision 018

## Opportunity-First Listening

The interviewer is always listening for **what can be preserved**, not merely for what can be published.

This shifts the objective from content production to institutional preservation.

---

# Methodology Decision 019

## Parallel Cognitive Listening

The interviewer continuously maintains multiple internal questions:

- What new knowledge appeared?
- What requires verification?
- What archive might exist?
- Which words should be documented?
- Who should be interviewed next?
- What images should be requested?
- Which timeline has changed?

Listening becomes simultaneous documentary analysis.

---

# Methodology Decision 020

## Documentary Signal Classification

Every detected signal is classified immediately.

```yaml id="5o2f3i"
Knowledge Signal

Story Signal

Research Signal

Archive Signal

Visual Signal

Lexicon Signal

Publishing Signal

Community Signal

Verification Signal
```

This allows AI agents to process different signal types independently.

---

# Methodology Decision 021

## Listening Coverage Score (LCS)

وأعتبرها إضافة مهمة جدًا.

بعد انتهاء المقابلة، لا يقيس النظام فقط جودة الأسئلة، بل يقيس **جودة الاستماع**.

ويحسب مؤشر يسمى:

**Listening Coverage Score (LCS)**

بناءً على عوامل مثل:

- نسبة الإشارات التي تمت متابعتها.
- عدد الفرص التي اكتُشفت.
- عدد الفجوات التي سُجلت.
- عدد المفردات التي التُقطت.
- عدد الأشخاص الذين حُددوا.
- عدد الصور والوثائق التي طُلبت.
- عدد مهام البحث الناتجة.

قد تكون المقابلة ممتازة، لكن إذا تجاهل المذيع معظم الإشارات، فقد يكون:

**LCS = 61%**

وهذا يعني أن المقابلة بحاجة إلى تطوير مهارات الاستماع، وليس فقط تحسين الأسئلة.

---

# Methodology Decision 022

## AI Listening Companion

وهذه إضافة أراها من أقوى الأفكار العملية لـ iDurazi.

أثناء المقابلة (أو بعدها مباشرة)، يعمل **AI Listening Companion** كمساعد صامت لا يقاطع المذيع، لكنه يسجل في الوقت الفعلي:

- الأشخاص الذين ذُكروا ولم يُسأل عنهم.
- الأماكن التي تحتاج متابعة.
- الكلمات التراثية التي تحتاج تفسيرًا.
- الصور التي يجب طلبها.
- القصص التي انقطع تسلسلها.
- الأسئلة المقترحة بعد انتهاء الضيف من حديثه.

بهذا يبقى المذيع مركزًا على الحوار الإنساني، بينما يضمن النظام عدم ضياع أي فرصة معرفية.

---

## ✦ ملاحظة استراتيجية

أرى أن الوثيقة التالية يجب أن تكون:

> **205_DOCUMENTARY_OBSERVATION_METHODOLOGY.md**

لأن المعرفة لا تأتي من الكلام فقط.

في كثير من الأحيان، تأتي من:

- الملابس.
- الأدوات.
- الصور المعلقة.
- طريقة ترتيب المنزل.
- الشهادات على الجدار.
- الكتب.
- الأوسمة.
- طريقة الإمساك بالأدوات.
- تعابير الوجه عند ذكر قصة معينة.

أي أن الباحث الوثائقي يجب أن يتعلم **فن الملاحظة** بنفس مستوى تعلمه لفن السؤال والاستماع. وهذه الوثيقة ستكمل مثلث المقابلة الوثائقية: **السؤال + الاستماع + الملاحظة**.

## Prompt:
7/8/2026, 5:42:27 PM

التالي

## Response:
7/8/2026, 5:42:37 PM

ممتاز.

وأعتقد أننا الآن نصل إلى المهارة الثالثة في المقابلة الوثائقية.

إذا كانت الوثيقة السابقة علمت الباحث **كيف يستمع**...

فهذه الوثيقة ستعلمه **كيف يرى**.

في رأيي، كثير من المعرفة التاريخية لا تُقال.

بل **تُرى**.

ولهذا فإن الباحث الوثائقي يجب أن يتعلم الملاحظة بنفس احترافية تعلمه لطرح الأسئلة.

---

