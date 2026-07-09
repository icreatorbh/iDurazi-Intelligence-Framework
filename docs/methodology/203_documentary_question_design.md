---
id: 203
title: "Documentary Question Design (DQD)"
category: methodology
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/methodology/202_memory_extraction_techniques.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 203

```text id="wq3r8x"
203_DOCUMENTARY_QUESTION_DESIGN.md
```

---

# Documentary Question Design (DQD)

Version 1.0

---

# Mission

The Documentary Question Design methodology defines how documentary questions are designed, sequenced, evaluated, and connected to documentary knowledge objectives.

Questions are treated as documentary instruments.

Not conversation starters.

---

# Philosophy

A good documentary interview is not driven by many questions.

It is driven by the right questions.

---

# Core Principle

Every question must have a documentary purpose.

If a question has no documentary value,

it should not be asked.

---

# Documentary Question Lifecycle

```text
Knowledge Goal

↓

Question Design

↓

Interview

↓

Memory Retrieval

↓

Knowledge Extraction

↓

Verification

↓

Knowledge Object
```

---

# Documentary Question Structure

Every question contains

```yaml
QuestionID

Category

Objective

Expected Knowledge

Expected Story

Expected Evidence

Expected Follow-up

Priority

Difficulty
```

---

# Question Categories

```yaml
Identity Questions

Timeline Questions

Place Questions

People Questions

Occupation Questions

Routine Questions

Event Questions

Object Questions

Archive Questions

Lexicon Questions

Reflection Questions

Future Research Questions
```

---

# Documentary Objectives

Every question should target one or more objectives.

Examples

- Recover a forgotten person.
- Discover a historical place.
- Recover traditional vocabulary.
- Identify photographs.
- Discover community customs.
- Build a timeline.
- Generate research leads.
- Find future interviewees.

---

# Question Taxonomy

Level 1

Opening

↓

Level 2

Memory

↓

Level 3

Expansion

↓

Level 4

Verification

↓

Level 5

Reflection

---

# Opening Questions

Purpose

Reduce anxiety.

Open memory naturally.

Example

> Tell me about the house where you grew up.

---

# Memory Questions

Purpose

Recover experiences.

Example

> What do you remember most about the harbour?

---

# Expansion Questions

Purpose

Increase documentary richness.

Ask

Who?

Where?

How?

When?

What happened next?

Who remembers this too?

---

# Verification Questions

Purpose

Improve historical reliability.

Example

> Approximately how old were you then?

Instead of

> Was this in 1968?

---

# Reflection Questions

Purpose

Capture interpretation.

Example

> Looking back today, what do you think that period meant for the village?

Reflection is valuable,

but must never replace historical evidence.

---

# Documentary Question Graph

Questions are connected.

Example

```text
Fishing

↓

Boat

↓

Captain

↓

Crew

↓

Market

↓

Fish Species

↓

Traditional Vocabulary

↓

Photos

↓

Future Interviews
```

One answer creates many new questions.

---

# Follow-up Strategy

Never stop after the first answer.

Every answer should generate

Clarification

Expansion

Verification

Connection

Research Opportunity

Archive Opportunity

---

# Documentary Opportunity Questions

Always ask questions capable of creating new work.

Examples

Do you still have photographs?

Who else remembers this?

Is the building still standing?

Who inherited the documents?

Does anyone still know this song?

Where is that fishing tool now?

---

# Lexicon Questions

Purpose

Recover disappearing language.

Ask

What did people call this?

Were there other names?

How was it pronounced?

Do young people still use it?

---

# Archive Questions

Purpose

Recover documentary material.

Ask

Do you still have

Photographs

Letters

Documents

Maps

Objects

Clothing

Certificates

Newspapers

---

# Community Questions

Purpose

Expand the knowledge network.

Ask

Who should we interview next?

Who knows more?

Who disagrees with this memory?

Who kept old records?

---

# Question Timing

Avoid interrupting memory.

Questions should appear

After

↓

Natural pause

↓

Completed memory

↓

Emotional recovery

Never during active recall.

---

# Question Evaluation

Each question is evaluated.

Metrics

Knowledge Yield

Story Yield

Archive Yield

Research Yield

Lexicon Yield

Future Interview Yield

---

# Question Library

The framework maintains

Question Templates

↓

Question Variations

↓

Question Performance

↓

Historical Success

↓

Recommended Follow-ups

---

# Deliverables

Every interview produces

Question Graph

Knowledge Yield Report

Unused Opportunities

Follow-up Recommendations

Future Question Suggestions

---

# Methodology Decision 014

## Questions Are Retrieval Keys

Every question is treated as a retrieval key.

If one key fails,

try another.

Never repeat the same wording repeatedly.

---

# Methodology Decision 015

## Dynamic Question Generation

Questions should adapt to the interview.

Not follow a fixed script.

Every answer changes the next question.

The interviewer follows the knowledge,

not the paper.

---

# Methodology Decision 016

## Knowledge Yield Scoring

وهذه إضافة أعتبرها مهمة جدًا.

كل سؤال يحصل على **Knowledge Yield Score (KYS)**.

مثلاً:

```text
Question:

Tell me about your first fishing trip.

↓

Results

2 Stories

5 People

3 Places

4 Traditional Words

2 Photos

1 Future Interview

↓

Knowledge Yield = 94/100
```

بينما سؤال آخر قد لا ينتج إلا إجابة قصيرة.

وبمرور الوقت، يستطيع IIF بناء قاعدة بيانات للأسئلة الأكثر إنتاجًا للمعرفة، حسب:

- نوع الضيف.
- عمره.
- مهنته.
- البرنامج.
- المرحلة التاريخية.

---

# Methodology Decision 017

## Documentary Question Intelligence

وهذه أراها من أقوى الإضافات.

لا يكتفي النظام بحفظ السؤال.

بل يحلل:

```yaml
Question

↓

Knowledge Produced

↓

Research Produced

↓

Stories Produced

↓

Archives Produced

↓

Lexicon Produced

↓

Community Leads Produced

↓

Publishing Opportunities Produced
```

وبذلك يصبح لدينا مع الزمن **ذكاء تراكمي للأسئلة**.

أي أن النظام يتعلم:

- أي الأسئلة تستخرج أفضل القصص.
- أيها يستخرج أكثر المفردات التراثية.
- أيها يقود إلى اكتشاف الصور.
- أيها ينتج أكبر عدد من الضيوف المستقبليين.

فتتحسن جودة المقابلات عامًا بعد عام، ليس اعتمادًا على خبرة المذيع فقط، بل على **الخبرة المؤسسية المتراكمة**.

---

## ✦ ملاحظة استراتيجية

أعتقد أن الوثيقة التالية يجب أن تكون:

> **204_DOCUMENTARY_LISTENING_FRAMEWORK.md**

لأن السؤال يمثل **50%** من المقابلة فقط.

أما الـ **50% الأخرى فهي الاستماع**.

وأرى أن الاستماع الوثائقي يستحق إطارًا مستقلاً يعلّم الباحث كيف يلتقط الإشارات الخفية، والفرص غير المنطوقة، والتناقضات، والمفردات، والإشارات البصرية، ولغة الجسد، والصمت، وتحويلها كلها إلى معرفة قابلة للتوثيق. برأيي، ستكون هذه الوثيقة من أكثر الوثائق تأثيرًا على جودة العمل الميداني.

## Prompt:
7/8/2026, 5:41:35 PM

التالي

## Response:
7/8/2026, 5:41:42 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى الوثيقة التي أعتبرها **الفارق الحقيقي بين المذيع العادي والباحث الوثائقي**.

معظم الناس يعتقدون أن المقابلة تعتمد على طرح الأسئلة.

لكن بعد مراجعة عشرات الدراسات في التاريخ الشفهي والصحافة الوثائقية، أرى أن الحقيقة مختلفة.

**السؤال يبدأ المعرفة.**

**أما الاستماع فهو الذي يبني المعرفة.**

ولهذا فإن IIF يحتاج إلى إطار رسمي للاستماع الوثائقي.

---

