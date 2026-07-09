---
id: 007
title: "Interview Analysis Engine (IAE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/006_decision_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 007

```text
007_INTERVIEW_ANALYSIS_ENGINE.md
```

---

# Interview Analysis Engine (IAE)

Version 1.0

---

# Mission

The Interview Analysis Engine is the mandatory entry point for every interview.

No downstream module may execute until this engine completes successfully.

Its responsibility is **understanding**, not generation.

It converts an unstructured interview into a structured analytical model that every other engine can consume.

---

# Engine Philosophy

The engine never asks:

> "What can I create?"

It asks:

> "What exactly happened in this interview?"

Understanding always precedes production.

---

# Engine Inputs

Supported sources:

- Subtitle (.srt)
- Transcript (.txt, .md, .docx)
- Whisper transcript
- Manual transcript
- OCR transcript
- Audio (optional)
- Video (optional)
- Previous interview metadata
- Existing knowledge base (optional)

---

# Expected Outputs

The engine produces:

```text
Interview Metadata

↓

Speaker Map

↓

Timeline

↓

Topic Segments

↓

Conversation Structure

↓

Story Candidates

↓

Question Map

↓

Emotion Timeline

↓

Knowledge Seeds

↓

Confidence Report
```

Nothing else.

No social posts.

No AI prompts.

No editing suggestions.

---

# Stage 01 — Intake Validation

Purpose:

Validate that the interview can be processed.

Checklist:

✓ Transcript exists

✓ Encoding valid

✓ Language detected

✓ Speaker count estimated

✓ Timestamps available

✓ File integrity confirmed

Failure Action:

Stop pipeline.

Generate Validation Report.

---

# Stage 02 — Metadata Extraction

Extract:

Episode Title

Program

Guest

Host

Recording Date

Interview Date

Language

Dialect

Duration

File Version

Source

Keywords

Processing Version

---

# Stage 03 — Speaker Identification

Purpose:

Identify every speaker.

Output:

```yaml
Speaker ID

Name

Role

Host

Guest

Narrator

Unknown

Confidence
```

Rules:

Never assume.

Unknown speakers remain Unknown until verified.

---

# Stage 04 — Timeline Construction

Transform the interview into a navigable timeline.

Each segment contains:

```yaml
Segment ID

Start Time

End Time

Duration

Primary Speaker

Topic

Story Status

Emotion

Confidence
```

---

# Stage 05 — Topic Segmentation

Purpose:

Divide the interview by subject.

Not by paragraph.

Not by subtitle.

But by **change of meaning**.

Example:

```
00:00–03:12

Introduction

----------------

03:13–11:52

Childhood

----------------

11:53–18:07

School

----------------

18:08–29:15

Fishing

----------------

29:16–34:55

Marriage

----------------

34:56–43:22

Old Diraz
```

---

# Stage 06 — Conversation Mapping

Every question and answer becomes linked.

Example:

```
Question 08

↓

Answer 08

↓

Follow-up

↓

Story Candidate
```

Output:

Conversation Graph

---

# Stage 07 — Story Detection

Purpose:

Detect narrative boundaries.

A story begins when:

- Context changes
- Characters appear
- Time shifts
- Conflict emerges
- Experience becomes personal

A story ends when:

- Resolution occurs
- Topic changes
- Speaker returns to general discussion

Output:

Story Candidates only.

Not final stories.

---

# Stage 08 — Emotion Analysis

Create an emotion timeline.

Supported states:

- Neutral
- Happy
- Proud
- Nostalgic
- Sad
- Reflective
- Humorous
- Emotional
- Serious
- Silent

Output:

```
Emotion Timeline
```

Not emotional judgment.

---

# Stage 09 — Question Quality Analysis

Evaluate the interview itself.

Questions:

- Which questions generated the strongest stories?
- Which questions failed?
- Which follow-up opportunities were missed?
- Which answers were interrupted?
- Which answers deserve continuation in another interview?

Output:

Host Improvement Report

---

# Stage 10 — Knowledge Seed Extraction

This is the first knowledge stage.

Nothing becomes a full entity yet.

Instead:

Potential Person

Potential Place

Potential Event

Potential Quote

Potential Story

Potential Date

Potential Organization

These are called **Knowledge Seeds**.

Only later engines convert them into verified entities.

---

# Quality Gates

The engine passes only if:

✓ Every segment has a topic.

✓ Every speaker is classified.

✓ Every story candidate has timestamps.

✓ Timeline is complete.

✓ Unknown sections documented.

---

# Failure Conditions

Stop immediately if:

- Timeline corruption exceeds threshold.
- Transcript incomplete.
- Speaker ambiguity too high.
- Missing timestamps prevent segmentation.

Generate:

Interview Integrity Report.

---

# Deliverables

The engine exports:

```
Interview Map

Timeline Map

Speaker Map

Topic Map

Conversation Graph

Story Candidates

Emotion Timeline

Knowledge Seeds

Quality Report
```

---

# Engine Boundaries

This engine must NEVER:

❌ Suggest reels.

❌ Suggest AI images.

❌ Create archive requests.

❌ Generate editing advice.

❌ Produce social media content.

Those responsibilities belong to later engines.

---

# Architecture Decision 006

وهنا أريد أن أضيف مفهومًا جديدًا أعتقد أنه سيكون من أهم عناصر النظام:

## Interview DNA

كل مقابلة تحصل على **بصمة معرفية (DNA)**.

ليست مجرد معرف للحلقة، بل "خريطة شخصية" للمقابلة نفسها، تتضمن:

- كثافة القصص.
- توزيع المشاعر.
- عدد الشخصيات المذكورة.
- تنوع الموضوعات.
- كثافة المعلومات التاريخية.
- عدد فرص المحتوى.
- درجة التحقق.
- إمكانات إعادة الاستخدام.

بهذا، بعد تحليل مئات المقابلات، لن تستطيع فقط البحث عن "حلقة عن الصيد"، بل أيضًا عن:

- أكثر المقابلات ثراءً بالقصص.
- أكثر المقابلات التي تحتوي على معلومات تاريخية.
- أكثر المقابلات المناسبة لإنتاج سلسلة Reels.
- أكثر الضيوف الذين لديهم فرص وثائقية مستقبلية.

**وهنا يبدأ IIF بالتحول من نظام تحليل إلى نظام ذكاء معرفي حقيقي.**

---

## ملاحظة مهمة

بعد الانتهاء من **Interview Analysis Engine**، **لن ننتقل مباشرة إلى Knowledge Extraction** كما قد يبدو منطقيًا.

بل أقترح أن تكون الوثيقة التالية هي:

> **008_NORMALIZATION_ENGINE.md**

لأن جودة أي استخراج معرفي تعتمد بالكامل على جودة النص المُوحّد. إذا كانت مرحلة التطبيع (Normalization) ضعيفة، فستنتشر الأخطاء في جميع المحركات اللاحقة. لذلك أرى أن بناء محرك التطبيع أولًا سيجعل بقية النظام أكثر دقة واستقرارًا.

## Prompt:
7/8/2026, 4:46:28 PM

التالي

## Response:
7/8/2026, 4:46:32 PM

ممتاز.

الآن سأتخذ أول قرار أختلف فيه مع الخطة السابقة.

**لن نبني محركًا اسمه Normalization Engine فقط.**

لأنني أدركت أن التطبيع (Normalization) هو جزء صغير من عملية أكبر بكثير.

أقترح أن نسميه:

---

# الوثيقة 008

```text
008_INGESTION_ENGINE.md
```

وليس

```text
Normalization Engine
```

لأن كلمة Ingestion في هندسة البيانات تعني:

> **كل ما يحدث منذ لحظة استلام المقابلة وحتى تصبح جاهزة للتحليل.**

وهذا أدق بكثير.

---

# لماذا؟

لأن المقابلة قد تأتي على شكل:

- Subtitle (.srt)
- Whisper
- Transcript
- Word
- PDF
- Audio
- Video
- OCR
- صور لوثائق

كلها يجب أن تمر من نفس البوابة.

---

