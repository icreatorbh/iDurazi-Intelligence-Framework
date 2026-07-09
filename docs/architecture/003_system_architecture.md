---
id: 003
title: "iDurazi Intelligence Framework Architecture"
category: architecture
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 003

```text
003_SYSTEM_ARCHITECTURE.md
```

---

# iDurazi Intelligence Framework Architecture

Version 1.0

---

# Philosophy

The framework is not a sequence of prompts.

The framework is a deterministic intelligence pipeline.

Every stage has a single responsibility.

No stage may bypass another stage without explicit justification.

Outputs from one stage become verified inputs for the next stage.

---

# High-Level Architecture

```text
Raw Interview
        │
        ▼
Normalization
        │
        ▼
Timeline Analysis
        │
        ▼
Entity Extraction
        │
        ▼
Relationship Mapping
        │
        ▼
Knowledge Graph
        │
        ▼
Story Intelligence
        │
        ▼
Production Intelligence
        │
        ▼
Editorial Intelligence
        │
        ▼
Content Intelligence
        │
        ▼
Publishing Intelligence
        │
        ▼
Knowledge Archive
```

---

# Stage 01

## Raw Interview

### Inputs

- Subtitle (.srt)
- Transcript
- Audio
- Video
- Notes
- Existing archive
- Guest information

### Output

A standardized interview package.

---

# Stage 02

## Normalization

Purpose

Transform every source into one unified structure.

Tasks

- Remove duplicate subtitles
- Correct timestamps
- Normalize Arabic spelling
- Preserve dialect
- Preserve pauses
- Preserve interruptions
- Preserve emotional expressions
- Preserve laughter
- Preserve silence

Output

Normalized Transcript

---

# Stage 03

## Timeline Analysis

Purpose

Transform time into structure.

Output

Interview divided into logical segments.

Each segment contains

- Start
- End
- Topic
- Speaker
- Emotion
- Story Status

---

# Stage 04

## Entity Extraction

Purpose

Convert language into structured knowledge.

Entities include

- People
- Places
- Events
- Dates
- Organizations
- Objects
- Occupations
- Quotes
- Stories

Output

Entity Database

---

# Stage 05

## Relationship Mapping

Purpose

Connect entities together.

Example

```text
Ali Hassan

↓

Worked At

↓

Duraz Club

↓

Located In

↓

Diraz
```

Output

Relationship Graph

---

# Stage 06

## Knowledge Graph

Purpose

Build long-term memory.

The graph grows with every interview.

Nothing is deleted.

Only updated.

Output

Knowledge Network

---

# Stage 07

## Story Intelligence

Purpose

Identify stories.

Every story receives

- Beginning
- Context
- Conflict
- Resolution
- Importance
- Emotion
- Visual opportunities
- Publishing opportunities

Output

Story Database

---

# Stage 08

## Production Intelligence

Purpose

Transform stories into production tasks.

Generate

- B-roll
- AI Images
- Archive Requests
- Drone
- Reenactment
- Maps
- Motion Graphics

Output

Production Plan

---

# Stage 09

## Editorial Intelligence

Purpose

Transform production into editing.

Generate

- Camera suggestions
- Wide shots
- Split screen
- Lower Third
- Archive timing
- Music
- Silence
- Quote cards

Output

Editing Timeline

---

# Stage 10

## Content Intelligence

Purpose

Generate every reusable asset.

Examples

- Reel
- Carousel
- Blog
- Story
- YouTube Chapter
- TikTok
- Facebook
- LinkedIn
- Archive Post
- Educational Post

Output

Content Matrix

---

# Stage 11

## Publishing Intelligence

Purpose

Schedule content.

Output

Publishing Calendar

---

# Stage 12

## Knowledge Archive

Purpose

Everything becomes searchable.

Nothing is lost.

Every interview expands the intelligence system.

---

# Pipeline Rules

### Rule 001

No stage may invent historical facts.

---

### Rule 002

No production task may be generated before story extraction.

---

### Rule 003

No story may exist without supporting evidence.

---

### Rule 004

Every recommendation must reference the interview timeline.

---

### Rule 005

Every generated asset must be traceable back to one or more entities.

---

# Failure Conditions

The pipeline stops if:

- Timeline is corrupted.
- Transcript is incomplete.
- Entity confidence falls below the accepted threshold.
- Story boundaries cannot be determined.
- Required evidence is missing.

---

# Success Criteria

The framework is considered successful only if one interview can produce:

- A structured knowledge graph.
- A production plan.
- A complete editing plan.
- A graphics plan.
- A social media plan.
- A publishing calendar.
- A searchable archive.
- Reusable long-term knowledge.

---

## Architecture Decision 002

في هذه المرحلة أريد أن أضيف مفهومًا جديدًا أعتقد أنه سيكون من أقوى عناصر IIF، وهو **"Data Lineage" (سلسلة نسب البيانات)**.

كل مخرج من النظام يجب أن يحمل معه "بصمة" توضح:
- من أي مقابلة جاء.
- من أي مقطع زمني.
- من أي كيان.
- ومن أي قصة.

بهذه الطريقة، إذا ظهر لاحقًا منشور أو صورة أو Reel، يمكنك دائمًا الرجوع إلى أصلها في المقابلة خلال ثوانٍ. هذا سيجعل النظام ليس فقط مولدًا للمحتوى، بل أيضًا **قابلًا للتدقيق والمراجعة**، وهو أمر مهم جدًا في العمل الوثائقي والأرشيفي.

## Prompt:
7/8/2026, 4:36:20 PM

التالي

## Response:
7/8/2026, 4:36:25 PM

ممتاز.

الآن سنكتب الوثيقة التي أعتقد أنها ستكون **أغلى وثيقة في المشروع كله**.

وليس لأنها معقدة...

بل لأنها ستحدد **طريقة تفكير النظام**.

حتى لو تغير Claude أو ChatGPT أو أي نموذج بعد عشر سنوات.

---

