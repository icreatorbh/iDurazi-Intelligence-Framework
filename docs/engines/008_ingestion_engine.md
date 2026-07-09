---
id: 008
title: "Ingestion Engine"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/007_interview_analysis_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 008

# Ingestion Engine

Version 1.0

---

# Mission

The Ingestion Engine transforms raw documentary material into standardized analytical input.

It does not interpret.

It prepares.

---

# Principle

Garbage in

↓

Garbage out

High-quality input is the foundation of high-quality intelligence.

---

# Supported Sources

## Video

MP4

MOV

MXF

BRAW

---

## Audio

WAV

MP3

AAC

FLAC

---

## Subtitle

SRT

VTT

ASS

---

## Documents

TXT

DOCX

PDF

Markdown

---

## Images

JPG

PNG

TIFF

Scanned documents

Handwritten notes

Archive photos

---

# Input Validation

First question

Can this source be trusted?

---

## File Integrity

Check

- encoding
- corruption
- missing frames
- duration
- timestamp continuity

---

## Language Detection

Detect

Arabic

English

Mixed

Dialect

---

## Dialect Recognition

Very important.

Never normalize dialect.

Store it.

Examples

درازية

بحرينية

خليجية

فصحى

Mixed

---

## Speaker Detection

Estimate

How many speakers?

Unknown

Allowed.

---

## Timestamp Validation

Are timestamps

Continuous?

Missing?

Overlapping?

Broken?

---

# Text Cleaning

Remove

- duplicate subtitles
- OCR noise
- encoding errors
- HTML
- invisible characters

Never remove

- hesitation
- laughter
- silence
- interruptions

---

# Documentary Preservation Rules

This is one of the most important sections.

Never replace

"إحنا"

with

"نحن"

Never replace dialect.

Never modernize language.

Never rewrite oral history.

Preserve documentary authenticity.

---

# Linguistic Layers

Store two versions.

Version A

Original Transcript

Version B

Normalized Transcript

Both remain permanent.

---

# Metadata Extraction

Extract

Program

Episode

Guest

Location

Recording Date

Language

Camera

Source

Version

Operator

---

# Source Quality Score

Every interview receives

Input Quality Score

Based on

Audio

Transcript

Synchronization

Completeness

OCR

Metadata

Confidence

---

# Failure Conditions

Reject if

Transcript

< 40%

Timestamp corruption

> threshold

Language

Unknown

Source

Unreadable

---

# Output Package

The engine exports

```text
Raw Transcript

↓

Clean Transcript

↓

Metadata

↓

Quality Report

↓

Language Report

↓

Speaker Estimate

↓

Ready For Analysis
```

---

# Design Decision 007

## Dual Transcript Architecture

وهنا أعتقد أننا وصلنا إلى أول قرار سيؤثر على كل النظام.

**لا ينبغي أن يعمل IIF على نسخة واحدة من النص.**

بل على نسختين دائمًا:

```text
Archive Transcript

↓

Immutable
```

لا يُعدَّل أبدًا.

ويمثل الحقيقة كما وردت.

---

```text
Working Transcript

↓

Structured
```

يُضاف إليه:

- تقسيمات.
- علامات.
- IDs.
- ملاحظات.
- تصنيفات.

لكن **لا يُغيَّر النص الأصلي**.

---

## Architecture Decision 008 (وأراه من أهم قرارات المشروع)

أريد أن نضيف طبقة جديدة لم تكن في أي تصور سابق:

# Provenance Layer

أي أن كل تعديل أو تصنيف أو استخراج أو توصية يحمل معه سجلًا يوضح:

- من أين جاء؟
- متى أُنشئ؟
- أي Engine أنشأه؟
- هل هو من النص الأصلي أم من تحليل لاحق؟
- ما درجة الثقة؟
- هل راجعه إنسان؟

بهذا يصبح IIF ليس فقط **قادرًا على إنتاج المعرفة**، بل أيضًا **قادرًا على إثبات أصل كل معلومة**. وفي مشروع يعتمد على التاريخ الشفهي مثل iDurazi، أعتقد أن هذه الطبقة ستكون من أهم أسباب موثوقية النظام على المدى الطويل.

## Prompt:
7/8/2026, 4:47:32 PM

التالي

## Response:
7/8/2026, 4:47:37 PM

ممتاز.

الآن وصلنا إلى أول Engine يعتبر "ذكياً" فعلاً.

حتى الآن كنا نجهز البيانات.

من هذه الوثيقة يبدأ النظام بفهم المقابلة.

وأعتقد أن هذه ستكون **أكبر وثيقة في المشروع كله**.

---

