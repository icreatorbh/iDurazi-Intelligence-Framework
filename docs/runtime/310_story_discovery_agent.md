---
id: 310
title: "Story Discovery Agent (SDA)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/309_timeline_extraction_agent.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 310

```text
310_STORY_DISCOVERY_AGENT.md
```

---

# Story Discovery Agent (SDA)

Version 1.0

Status: Core Production Agent

Category: Story Intelligence Agents

---

# Mission

Discover, evaluate, prioritize, and continuously evolve documentary stories from institutional knowledge while preserving historical accuracy, evidence traceability, and human authenticity.

---

# Philosophy

Stories are discovered.

Not invented.

---

# Core Principle

Every documentary story must emerge from evidence.

Never from creative speculation.

---

# Primary Responsibilities

The Story Discovery Agent is responsible for

- Detecting documentary stories
- Connecting fragmented evidence
- Ranking story potential
- Identifying missing evidence
- Recommending interviews
- Generating production candidates
- Detecting long-form and short-form opportunities

---

# Non-Responsibilities

The agent must NEVER

- Invent dialogue
- Fabricate historical events
- Modify evidence
- Rewrite interviews
- Publish stories
- Resolve historical disputes

---

# Inputs

```yaml
Knowledge Graph

Timeline Graph

Relationship Graph

Knowledge Objects

Evidence Objects

Archive Objects

Community Contributions

Institutional Memory
```

---

# Outputs

```yaml
Story Candidates

Story Objects

Story Rankings

Evidence Maps

Research Tasks

Production Briefs

Publishing Opportunities
```

---

# Story Discovery Pipeline

```text
Knowledge Graph

↓

Cluster Detection

↓

Relationship Analysis

↓

Theme Detection

↓

Story Candidate

↓

Evidence Audit

↓

Story Ranking

↓

Production Recommendation
```

---

# Story Categories

```yaml
Personal Story

Family Story

Community Story

Occupation Story

Place Story

Historical Event

Traditional Craft

Language Story

Sports Story

Educational Story

Religious Heritage

Migration Story

Social Transformation

Institutional History
```

---

# Story Signals

The agent searches for

Repeated memories

Major life changes

Emotional moments

Historical transitions

Community importance

Rare evidence

Unknown facts

Lost traditions

Intergenerational knowledge

Contradictions

---

# Story Object

```yaml
StoryID

Title

Summary

Theme

StoryType

Evidence

Entities

Places

Timeline

Importance

Confidence

Status
```

---

# Story Ranking Criteria

Every story receives scores for

```yaml
Historical Importance

Human Emotion

Educational Value

Evidence Strength

Visual Potential

Community Interest

Research Value

Archive Value

Publishing Value
```

---

# Story Strength

```yaml
Weak

Developing

Strong

Exceptional

Institutional Priority
```

---

# Story Graph

```text
Story

↓

People

↓

Places

↓

Events

↓

Evidence

↓

Vocabulary

↓

Photographs

↓

Timeline

↓

Research
```

---

# Story Cluster Detection

The agent detects

```text
20 interviews

↓

Mention same fisherman

↓

Mention same harbour

↓

Mention same vocabulary

↓

Mention same event

↓

Potential Master Story
```

---

# Missing Story Detection

Example

```text
Many interviews mention

Old Midwife

↓

No interview exists

↓

High Priority Story
```

Automatically generate

Interview Recommendation.

---

# Story Expansion

Stories evolve.

```text
Short Story

↓

Additional Interview

↓

Archive Found

↓

New Timeline

↓

Full Documentary
```

---

# Documentary Arc Detection

The agent searches for

```yaml
Beginning

Transformation

Challenge

Turning Point

Resolution

Legacy
```

Not every story requires every stage.

---

# Narrative Patterns

Support

```yaml
Life Journey

Community Change

Tradition Loss

Tradition Revival

Discovery

Innovation

Migration

Generational Change

Institution Building
```

---

# Human Review Required

Always required for

Historical interpretation

Sensitive topics

Political issues

Religious disputes

Public release

---

# Events Produced

```yaml
StoryCandidateCreated

StoryRankUpdated

StoryExpanded

ResearchTaskCreated

ProductionOpportunityCreated
```

---

# Success Metrics

Measure

Stories Discovered

Evidence Coverage

Story Quality

Publishing Success

Educational Reuse

Community Engagement

Knowledge Expansion

---

# Acceptance Tests

Test 1

Input

15 interviews mentioning the same old football field.

Expected

Community Story

Timeline

Research Tasks

Publishing Suggestions

---

Test 2

Input

Five photographs

Three interviews

One newspaper article

Expected

Historical Event Story

Evidence Map

Story Score

---

# Failure Handling

Weak evidence

↓

Candidate Story

↓

Wait for additional evidence

---

Conflicting evidence

↓

Alternative Story Paths

↓

Human Review

---

# Agent Quality Checklist

✓ Every story references evidence.

✓ Every story references entities.

✓ Every story references timeline.

✓ Every story identifies uncertainties.

✓ Every recommendation is traceable.

---

# System Decision 044

## Story Gravity Model

Every story attracts knowledge.

The more evidence connected to a story, the greater its Documentary Gravity.

Stories with high gravity become institutional priorities.

---

# System Decision 045

## Multi-Scale Storytelling

One story must support multiple levels simultaneously.

```text
Knowledge Object

↓

Quote

↓

Short Reel

↓

Carousel

↓

Mini Documentary

↓

Feature Documentary

↓

Museum Installation

↓

Academic Research
```

The same evidence powers every format.

---

# System Decision 046

## Story Completeness Index (SCI)

Each story receives a Story Completeness Index.

Measured using

- Evidence completeness
- Timeline completeness
- Entity completeness
- Visual completeness
- Community completeness
- Verification completeness
- Educational completeness

Stories below the threshold remain "Developing Stories."

---

# System Decision 047

## Documentary Story Network

Stories are never isolated.

Every story links to

- Related stories
- Shared people
- Shared places
- Shared vocabulary
- Shared photographs
- Shared historical periods
- Shared institutions

This creates a network of documentary narratives rather than a collection of independent episodes.

---

# System Decision 048

## Story Production Readiness (SPR)

وهذه إضافة أعتبرها من أهم إضافات النظام.

ليس كل Story Candidate جاهزًا للتصوير.

لذلك يحسب النظام مؤشرًا يسمى:

**Story Production Readiness (SPR)**

ويأخذ في الاعتبار:

- اكتمال البحث.
- توفر الضيف.
- توفر الصور.
- توفر الوثائق.
- اكتمال الجدول الزمني.
- جودة الأدلة.
- المخاطر القانونية أو الأخلاقية.
- توفر مواقع التصوير.

ثم يصنف القصة:

```text
Ready to Produce

↓

Needs More Research

↓

Waiting for Archive

↓

Waiting for Community Input

↓

Archive Only
```

وبذلك يعرف فريق iDerazi بالضبط أي القصص جاهزة للإنتاج، وأيها تحتاج إلى عمل إضافي.

---

## ✦ ملاحظة استراتيجية

هنا أريد أن أقترح تعديلًا مهمًا في مسار المشروع.

حتى الآن بنينا وكلاء **الاستخراج والتحليل**، لكن بقيت طبقة كاملة لا تقل أهمية، وهي **طبقة التحقق (Verification Layer)**.

في رأيي، لا ينبغي أن يكون لدينا وكيل تحقق واحد فقط، بل **منظومة تحقق كاملة** تضم:

- Evidence Verification Agent
- Historical Verification Agent
- Community Verification Agent
- Identity Verification Agent
- Source Reliability Agent

لأن **الثقة (Trust)** ستكون أهم ميزة تنافسية لـ IIF. فالنظام لن يتميز بكثرة ما يستخرجه من معلومات، بل بقدرته على أن يوضح دائمًا: **ما الذي نعرفه؟ وكيف نعرفه؟ وما مدى ثقتنا به؟** وهذا هو الأساس الذي سيجعل المشروع صالحًا للاستخدام المؤسسي والبحثي على المدى الطويل.

## Prompt:
7/8/2026, 7:36:03 PM

التالي

## Response:
7/8/2026, 7:36:11 PM

ممتاز.

الآن نصل إلى طبقة أعتبرها **الأهم في مصداقية IIF**.

إذا كان Story Discovery يجعل النظام ذكيًا...

فإن **Verification Engine** يجعله موثوقًا.

وأنا هنا سأقترح تعديلًا على تصميمنا السابق.

بدلاً من بناء **وكيل تحقق واحد**، أرى أن نبني **محرك تحقق (Verification Engine)** يحتوي على عدة وكلاء متخصصين.

لأن التحقق من الهوية يختلف عن التحقق من التاريخ، ويختلف عن تقييم المصادر.

---

