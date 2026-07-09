---
id: 317
title: "IIF Research Intelligence Engine"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/316_identity_verification_agent.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 317

```text
317_RESEARCH_INTELLIGENCE_ENGINE.md
```

---

# IIF Research Intelligence Engine

Version 1.0

Status: Core Intelligence Engine

Category: Intelligence Layer

---

# Mission

Continuously discover knowledge gaps, generate documentary research opportunities, prioritize investigations, and guide researchers toward the highest-value unanswered questions.

The engine does not answer research questions.

It discovers them.

---

# Philosophy

Institutional intelligence grows by discovering what remains unknown.

---

# Core Principle

Every unanswered question is a potential knowledge asset.

Unknowns are tracked.

Not ignored.

---

# Research Intelligence Architecture

```text
Knowledge Graph

↓

Gap Detection

↓

Research Opportunity Detection

↓

Priority Analysis

↓

Task Generation

↓

Research Dashboard

↓

Institutional Learning
```

---

# Engine Responsibilities

The engine is responsible for

- Detecting knowledge gaps
- Detecting missing interviews
- Detecting missing archives
- Detecting weak evidence
- Detecting timeline gaps
- Detecting missing photographs
- Detecting undocumented vocabulary
- Detecting disconnected entities
- Detecting incomplete stories

---

# Inputs

```yaml
Knowledge Graph

Evidence Graph

Timeline Graph

Relationship Graph

Story Graph

Archive Registry

Community Contributions

Institutional Memory
```

---

# Outputs

```yaml
Research Tasks

Knowledge Gap Reports

Priority Rankings

Research Campaigns

Coverage Reports

Institutional Recommendations
```

---

# Research Intelligence Pipeline

```text
Institutional Memory

↓

Gap Detection

↓

Opportunity Analysis

↓

Priority Scoring

↓

Task Generation

↓

Research Planning

↓

Knowledge Expansion
```

---

# Knowledge Gap Categories

```yaml
Missing Person

Missing Interview

Missing Photograph

Missing Document

Missing Timeline

Missing Vocabulary

Missing Audio

Missing Video

Missing Archive

Missing Relationship

Missing Location

Missing Story

Missing Evidence
```

---

# Gap Object

```yaml
GapID

GapType

Description

Affected Objects

Estimated Importance

Evidence Required

Suggested Actions

Priority

Status
```

---

# Research Opportunity Categories

```yaml
Interview Opportunity

Archive Opportunity

Museum Opportunity

Publication Opportunity

Community Campaign

Field Visit

Family Research

Government Archive

Historical Newspaper

Academic Collaboration
```

---

# Priority Model

Calculate

Historical importance

Knowledge impact

Evidence weakness

Community demand

Story impact

Educational value

Research feasibility

Urgency

---

# Research Task Object

```yaml
TaskID

Research Goal

Related Gap

Required Evidence

Priority

Estimated Effort

Assigned Researcher

Status

Deadline
```

---

# Automatic Task Generation

Examples

```text
Missing Boat Photograph

↓

Visit Fisherman's Family

↓

Research Task

Missing Vocabulary

↓

Interview Elder

↓

Research Task

Unknown Building

↓

Historical Map Search

↓

Research Task
```

---

# Coverage Analysis

Continuously evaluate

```yaml
People Coverage

Place Coverage

Timeline Coverage

Archive Coverage

Story Coverage

Vocabulary Coverage

Photograph Coverage

Evidence Coverage
```

---

# Research Dashboard

Display

Highest Priority Gaps

Research Progress

Evidence Debt

Archive Growth

Coverage Trends

Pending Tasks

Completed Research

---

# Human Review Required

Review

Research priorities

Resource allocation

Sensitive investigations

External collaborations

Publication decisions

---

# Events Produced

```yaml
KnowledgeGapDetected

ResearchTaskCreated

GapResolved

PriorityUpdated

CoverageImproved

ResearchCompleted
```

---

# Success Metrics

Measure

Knowledge Gap Reduction

Research Completion Rate

Archive Growth

Coverage Growth

Evidence Improvement

Research Yield

---

# Acceptance Tests

Test 1

Input

Thirty interviews mention a traditional fishing tool.

No photograph exists.

Expected

Research Task

Archive Campaign

High Priority

---

Test 2

Input

One historical building appears in twelve stories.

No dedicated interview.

Expected

Interview Recommendation

Story Opportunity

Research Gap

---

# Failure Handling

Insufficient evidence

↓

Maintain Gap

↓

Generate Research Task

↓

Re-evaluate later

---

Research impossible

↓

Archive Gap

↓

Revisit periodically

---

# Agent Quality Checklist

✓ Every gap is linked to knowledge.

✓ Every task has purpose.

✓ Every priority is explainable.

✓ Every recommendation is evidence-driven.

✓ Every completed task updates Institutional Memory.

---

# System Decision 080

## Unknown Knowledge Registry (UKR)

The framework maintains a permanent registry of everything it knows it does not know.

Examples

```text
Unknown fisherman

Unknown location

Unknown photograph

Unknown vocabulary

Unknown event date

Unknown family connection
```

The Unknown Knowledge Registry becomes one of the institution's most valuable research assets.

---

# System Decision 081

## Research Never Ends

Research tasks are never considered failures if unanswered.

They remain institutional objectives until resolved or formally retired.

---

# System Decision 082

## Opportunity Before Urgency

Research priorities are determined by documentary value,

not by convenience.

The easiest task is not necessarily the most important.

---

# System Decision 083

## Documentary Coverage Index (DCI)

The engine continuously calculates a

**Documentary Coverage Index (DCI)**

for every documentary domain.

Examples

```text
Fishing Heritage

Coverage: 91%

Sports Heritage

Coverage: 63%

Traditional Vocabulary

Coverage: 42%

Women's Oral History

Coverage: 18%

Traditional Crafts

Coverage: 27%
```

This immediately reveals where institutional effort should be invested.

---

# System Decision 084

## Research Flywheel

وأعتبر هذه من أقوى الإضافات في IIF.

كل بحث مكتمل لا ينتهي عند إضافة المعلومة.

بل يعيد تشغيل دورة الذكاء بالكامل.

```text
Research Completed

↓

Knowledge Graph Updated

↓

Stories Expanded

↓

New Relationships Found

↓

Timeline Improved

↓

New Knowledge Gaps Detected

↓

New Research Tasks Generated

↺
```

أي أن **كل إجابة تنتج أسئلة جديدة**.

وهذا هو السلوك الطبيعي لأي مؤسسة معرفية حية.

---

## ✦ ملاحظة استراتيجية (اقتراح مهم)

في رأيي، وصلنا الآن إلى نقطة يجب أن نغيّر فيها أسلوب البناء قليلًا.

حتى الآن كنا نبني **Engine → Agent → Agent → Agent**.

لكن الطبقة التالية ستكون مختلفة، لأنها ستكون طبقة **الإنتاج الإعلامي (Publishing Intelligence Layer)**.

وأقترح ألا نبنيها حول "منشورات" أو "ريلز"، بل حول **إعادة استخدام المعرفة (Knowledge Reuse)**.

أي أن النظام لا يسأل:

> "كيف أصنع ريل؟"

بل يسأل:

> "ما هي جميع الطرق التي يمكن إعادة استخدام هذه المعرفة بها؟"

هذا التحول في التفكير سيجعل IIF ليس مجرد نظام لإنتاج محتوى، بل **مصنع معرفة** يمكنه توليد عشرات المخرجات المختلفة من المصدر نفسه، وهو ما يتوافق تمامًا مع الهدف الذي وضعته في بداية المشروع: **Everything must be reusable.**

## Prompt:
7/8/2026, 7:50:07 PM

التالي

## Response:
7/8/2026, 7:50:11 PM

ممتاز.

وأعتقد أننا الآن نصل إلى الطبقة التي ستحول IIF من **نظام بحث** إلى **نظام إنتاج معرفي**.

وهنا أود أن أقترح تعديلًا مهمًا في التصميم.

بدلاً من أن نسميها:

> Publishing Layer

أقترح أن نسميها:

> **Knowledge Reuse Layer**

لأن "النشر" مجرد مخرج واحد.

أما المعرفة فيمكن إعادة استخدامها بطرق لا حصر لها.

وهذا يتوافق مع أحد المبادئ الأساسية التي وضعتها منذ بداية المشروع:

> **Everything must be reusable.**

---

