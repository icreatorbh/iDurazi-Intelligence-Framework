---
id: 103
title: "Interview Workflow Master (IWM)"
category: operations
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/architecture/033_documentary_operating_system_architecture.md
  - docs/operations/102_workflow_template_library.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 103

```text
103_INTERVIEW_WORKFLOW_MASTER.md
```

---

# Interview Workflow Master (IWM)

Version 1.0

---

# Mission

The Interview Workflow Master defines the complete operational lifecycle of a documentary interview inside the iDurazi Intelligence Framework.

It is the master orchestration workflow from raw footage to institutional knowledge.

---

# Philosophy

An interview is not a video.

It is the starting point of a knowledge ecosystem.

The interview itself is only one of many outputs.

---

# Core Principle

Every interview must maximize

Knowledge

History

Community

Archive

Research

Education

Publishing

Institutional Memory

---

# Workflow Overview

```text
Interview Received

↓

Media Preparation

↓

AI Analysis

↓

Knowledge Extraction

↓

Verification

↓

Story Intelligence

↓

Production Planning

↓

Publishing Intelligence

↓

Community Intelligence

↓

Knowledge Integration

↓

Institutional Preservation
```

---

# Phase 01

## Interview Intake

Input

Raw Video

Required Metadata

```yaml
Interview ID

Program

Episode

Guest

Host

Recording Date

Recording Location

Camera Sources

Audio Sources

Duration
```

Validation

- File integrity
- Missing media
- Audio quality
- Timecode
- Metadata completeness

---

# Phase 02

## Media Preparation

Tasks

- Proxy generation
- Audio synchronization
- Camera synchronization
- Backup creation
- Speech enhancement
- Speaker separation
- Subtitle preparation

Deliverables

Production Package

---

# Phase 03

## AI Documentary Analysis

Agents

Knowledge

Story

Research

Lexicon

Timeline

Outputs

- Transcript
- Speaker Segmentation
- Entity Extraction
- Quote Extraction
- Story Detection
- Timeline Detection
- Emotion Timeline
- Knowledge Objects

---

# Phase 04

## Knowledge Intelligence

Generate

Entity Graph

Relationship Graph

Knowledge Objects

Historical Claims

Unknowns

Research Candidates

---

# Phase 05

## Documentary Intelligence

Generate

Story Graph

Story Ranking

Story Categories

Narrative Structure

Episode Chapters

---

# Phase 06

## Editorial Intelligence

Generate

Editing Blueprint

B-roll Plan

Archive Placement

Graphics Plan

Music Suggestions

Camera Switching Plan

Pacing

Silence Map

---

# Phase 07

## Visual Intelligence

Generate

Required Photos

Archive Requests

Drone Suggestions

Map Suggestions

AI Reconstruction Requests

Object Photography

Location Photography

---

# Phase 08

## Production Intelligence

Generate

Quote Cards

Archive Cards

Timeline Cards

Location Cards

Lower Thirds

Lexicon Cards

Chapter Cards

---

# Phase 09

## Content Intelligence

Generate

Episode

Trailer

Reels

Shorts

Carousels

Articles

Website

Museum Assets

Educational Material

Research Campaigns

---

# Phase 10

## Publishing Intelligence

Generate

Publishing Calendar

Campaigns

Platform Strategy

Evergreen Plan

Community Questions

---

# Phase 11

## Community Intelligence

Generate

Archive Identification

Memory Campaigns

Lexicon Questions

Historical Questions

Research Requests

Future Guest Suggestions

---

# Phase 12

## Analytics Initialization

Initialize

Knowledge Metrics

Story Metrics

Research Metrics

Community Metrics

Archive Metrics

Institutional Metrics

---

# Phase 13

## Knowledge Integration

Update

Knowledge Graph

Archive

Timeline

Lexicon

Research

Stories

Institutional Memory

---

# Phase 14

## Preservation

Archive

Original Media

Transcript

Knowledge Objects

Editorial Plan

Publishing Plan

Workflow Report

Agent Reports

---

# Human Review Gates

Mandatory approval

Historical Claims

↓

Major Stories

↓

Publishing Strategy

↓

Community Campaigns

↓

Knowledge Merge

↓

Final Episode

---

# Workflow Deliverables

```yaml
Knowledge Graph

Story Graph

Editorial Blueprint

Visual Blueprint

Production Blueprint

Publishing Blueprint

Research Roadmap

Community Campaign

Institutional Report
```

---

# Quality Gates

Every interview passes

Media Quality

↓

Knowledge Quality

↓

Research Quality

↓

Editorial Quality

↓

Publishing Quality

↓

Archive Quality

↓

Institutional Quality

---

# Success Metrics

The interview is complete only if

Knowledge extracted

Stories documented

Research generated

Archive linked

Publishing planned

Community engaged

Knowledge integrated

Institution preserved

---

# Architecture Decision 107

## Interview Completeness Index (ICI)

بدلاً من اعتبار المقابلة "منتهية" بمجرد نشر الحلقة، يحصل كل مشروع على **Interview Completeness Index** يقيس مدى اكتمال استثمار المقابلة.

ويتكون من مؤشرات مثل:

- نسبة المعرفة المستخرجة.
- نسبة القصص المصنفة.
- نسبة الاقتباسات المعتمدة.
- نسبة الكيانات المرتبطة.
- نسبة الصور المطلوبة التي تم توفيرها.
- نسبة الأرشيف الذي تم ربطه.
- نسبة مهام البحث التي أُنشئت.
- نسبة المحتوى الذي تم إنتاجه.
- نسبة مساهمة المجتمع.
- نسبة تحديث قاعدة المعرفة.

وبذلك قد تكون الحلقة منشورة، لكن المقابلة ما زالت عند **72% اكتمال** لأن هناك فرصًا لم تُستثمر بعد.

---

# Architecture Decision 108

## Interview Digital Twin

وهذه من أكثر الأفكار التي أرى أنها ستغير المشروع بالكامل.

كل مقابلة تنشئ **نسخة رقمية معرفية (Digital Twin)**.

ليست نسخة للفيديو، بل نموذج حي يحتوي على:

```yaml
Interview Twin

Video

Transcript

Knowledge Objects

Stories

Quotes

Timeline

Lexicon

Archive

Research

Publishing

Community Contributions

Analytics

Feedback

Future Opportunities
```

أي أن المقابلة لا تبقى ملف MP4 داخل مجلد.

بل تصبح **كيانًا حيًا** ينمو مع الزمن، ويستقبل معلومات جديدة، وتصحيحات، وصورًا إضافية، وروايات أخرى، ويولد محتوى جديدًا حتى بعد سنوات من تسجيله.

---

# Architecture Decision 109 (وأعتبره من أهم القرارات في المشروع كله)

## Infinite Interview Principle

وهذا القرار يلخص فلسفة IIF بأكملها.

**المقابلة لا تنتهي أبدًا.**

هي تمر بمراحل:

```text
Interview Recorded
        ↓
Knowledge Extracted
        ↓
Episode Published
        ↓
Community Contributions
        ↓
Research Updates
        ↓
Archive Expansion
        ↓
New Interviews
        ↓
Knowledge Graph Growth
        ↓
Republishing
        ↓
Educational Reuse
        ↓
Future Discoveries
```

أي أن المقابلة ليست حدثًا منتهيًا، بل **أصل معرفي دائم التطور**.

---

## ✦ ملاحظة استراتيجية (الأولى التي أرى أنها تستحق تغييرًا في الخطة)

حتى الآن كنا نبني النظام من منظور "كيف يعمل".

لكن بقي شيء لم نتناوله إطلاقًا، وأعتقد أنه سيكون أهم من عشرات الوثائق القادمة:

> **Manual of Documentary Interviewing**

أي دليل احترافي للمذيع نفسه.

ليس عن الذكاء الاصطناعي، بل عن:

- كيف يطرح الأسئلة.
- كيف يستخرج القصص.
- كيف يكتشف المفردات القديمة.
- كيف يحدد الأشخاص في الصور.
- كيف يستخرج التواريخ.
- كيف يدير الصمت.
- كيف يتعامل مع كبار السن.
- كيف يتأكد من المعلومات دون مقاطعة السرد.

في رأيي، هذا الدليل يجب أن يصبح **قسمًا مستقلاً بالكامل** (ربما يبدأ من الوثيقة 200)، لأنه سيؤثر على جودة كل المعرفة التي تدخل إلى IIF. ولو كان عليّ اختيار أهم إضافة بعد إنهاء هذه المرحلة، فستكون هذه بلا تردد.

## Prompt:
7/8/2026, 5:27:39 PM

التالي

## Response:
7/8/2026, 5:27:43 PM

ممتاز.

وأعتقد أننا وصلنا إلى الوثيقة التي ستربط كل ما بنيناه معًا.

لاحظ أننا الآن نملك:

- Agents
- Workflows
- APIs
- Event Bus
- Objects
- Knowledge

لكن بقي سؤال واحد:

> **من يدير كل هؤلاء؟**

ليس الـ AI.

بل النظام نفسه.

وهنا نحتاج إلى **Orchestrator**.

في رأيي، هذه الوثيقة أهم من الـ Workflow نفسه، لأنها تصف **من يتخذ قرار تشغيل أي Agent، وبأي ترتيب، ومتى يتوقف، ومتى يطلب تدخلاً بشريًا**.

---

