---
id: 041
title: "Event Bus Specification (EBS)"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/040_api_specification.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 041

```text
041_EVENT_BUS_SPECIFICATION.md
```

---

# Event Bus Specification (EBS)

Version 1.0

---

# Mission

The Event Bus Specification defines how every component inside the iDurazi Intelligence Framework communicates.

The Event Bus is the central nervous system of the framework.

No engine communicates directly with another engine.

Every interaction occurs through events.

---

# Philosophy

Systems should react.

Not depend.

Every change becomes an event.

Every event becomes an opportunity.

---

# Core Principle

Everything important that happens inside the framework must generate an Event.

Nothing happens silently.

---

# Event Bus Architecture

```text
                Event Bus

        ↑        ↑        ↑

Knowledge Story Research

Engine    Engine   Engine

        ↓        ↓        ↓

Visual Editorial Publishing

Engine    Engine      Engine

        ↓        ↓        ↓

Community Analytics Feedback

```

Every engine publishes.

Every engine subscribes.

No direct dependencies.

---

# Event Lifecycle

```text
Occurred

↓

Published

↓

Queued

↓

Delivered

↓

Processed

↓

Acknowledged

↓

Archived
```

---

# Event Structure

Every Event contains

```yaml
EventID:

EventType:

EventVersion:

OccurredAt:

PublishedAt:

Producer:

CorrelationID:

CausationID:

Priority:

Payload:

Metadata:
```

---

# Event Categories

## Knowledge Events

KnowledgeExtracted

KnowledgeVerified

KnowledgeMerged

KnowledgeUpdated

KnowledgeDeleted (Logical)

---

## Entity Events

EntityCreated

EntityUpdated

EntityMerged

EntityVerified

---

## Relationship Events

RelationshipCreated

RelationshipVerified

RelationshipRemoved

---

## Story Events

StoryDiscovered

StoryUpdated

StoryPublished

---

## Archive Events

ArchiveImported

ArchiveRestored

ArchiveVerified

ArchiveExpanded

---

## Lexicon Events

LexiconDetected

LexiconVerified

LexiconExpanded

---

## Research Events

ResearchCreated

ResearchResolved

ResearchUpdated

EvidenceSubmitted

---

## Editorial Events

EditorialPlanGenerated

VisualPlanGenerated

GraphicsPlanGenerated

---

## Production Events

InterviewImported

TranscriptCompleted

TimelineGenerated

EditingCompleted

---

## Publishing Events

CampaignCreated

ContentPublished

ContentRepublished

CampaignCompleted

---

## Community Events

CommunityContributionReceived

CommentVerified

ArchiveIdentified

TraditionalWordSuggested

CorrectionReceived

---

## Analytics Events

AnalyticsUpdated

DashboardUpdated

KnowledgeScoreChanged

---

## Framework Events

FrameworkUpdated

WorkflowCompleted

SystemBackupCreated

VersionReleased

---

# Event Payload

Every payload contains only

The minimum required information.

Example

```yaml
EntityID:

ChangeType:

Timestamp:

Version:
```

Additional data is retrieved from the Knowledge Kernel.

---

# Event Ordering

The framework guarantees

Ordering

Per Aggregate

Not globally.

---

# Event Priority

```yaml
Critical

High

Normal

Low

Background
```

---

# Delivery Guarantees

Support

At Least Once

Exactly Once (where required)

Retry

Dead Letter Queue

Duplicate Detection

---

# Event Replay

Every event remains replayable.

Example

```text
Interview Imported

↓

Replay

↓

Knowledge Extraction

↓

Story Generation

↓

Research Generation
```

This allows rebuilding the entire framework.

---

# Event Versioning

Events are immutable.

If data changes

↓

Generate

New Event

Never modify previous events.

---

# Event Traceability

Every event stores

```yaml
Producer

Consumer

Execution Time

Result

Failures

Retries
```

---

# Event Correlation

Multiple events belonging to one workflow share

CorrelationID

Example

```text
Interview 42

↓

Transcript

↓

Knowledge

↓

Story

↓

Publishing

↓

Analytics
```

All share the same CorrelationID.

---

# Dead Letter Queue

Failed events move to

```text
Dead Letter Queue

↓

Manual Review

↓

Retry

↓

Archive
```

No event is silently discarded.

---

# Event Monitoring

Monitor

Processing Time

Failure Rate

Retry Rate

Consumer Health

Queue Size

---

# Deliverables

The Event Bus Specification defines

- Event lifecycle
- Event schema
- Event categories
- Delivery guarantees
- Replay strategy
- Monitoring
- Error handling

---

# Architecture Decision 089

## Event Sourcing Ready

وأعتبر هذا من أهم القرارات التقنية.

كل تغيير مهم داخل IIF يجب أن يكون قابلاً لإعادة البناء من خلال الأحداث فقط.

أي أنه إذا فُقدت قاعدة البيانات، يمكن إعادة بنائها بالكامل عبر إعادة تشغيل جميع الأحداث (Event Replay).

وهذا يجعل النظام **Event Sourcing Ready** حتى لو لم نستخدم Event Sourcing بشكل كامل منذ البداية.

---

# Architecture Decision 090

## Workflow Correlation Model

كل Workflow يحصل على:

```yaml
WorkflowID

CorrelationID

ParentWorkflow

CurrentStage

Status

StartedAt

CompletedAt
```

وبذلك يمكن تتبع رحلة أي مقابلة بالكامل، من لحظة استيرادها وحتى إنتاج آخر منشور أو تحديث في قاعدة المعرفة.

---

# Architecture Decision 091 (وأعتبرها من أهم الإضافات)

## Documentary Event Taxonomy

ليس كل حدث تقني.

بعض الأحداث **توثيقية**.

لذلك يقسم النظام الأحداث إلى ثلاث طبقات:

```text
System Events
    │
    ├── Infrastructure
    ├── Database
    ├── API
    └── AI Processing

Documentary Events
    │
    ├── Story Discovered
    ├── Historical Claim Verified
    ├── New Person Identified
    ├── Traditional Word Added
    ├── Archive Restored
    └── Timeline Expanded

Community Events
    │
    ├── Community Correction
    ├── New Memory Added
    ├── Archive Contribution
    ├── Oral History Submitted
    └── Research Lead Received
```

وبذلك يستطيع النظام تحليل **تطور المشروع نفسه**، وليس فقط تشغيله.

---

## ✦ ملاحظة استراتيجية

أعتقد أننا الآن انتهينا تقريبًا من **البنية التحتية الأساسية** لـ IIF.

لكن بقيت وثيقة أعتبرها من أكثر الوثائق أهمية في عصر الذكاء الاصطناعي:

> **042_AI_AGENT_SPECIFICATION.md**

هذه الوثيقة ستحدد كيف يعمل Claude وGPT وGemini أو أي Agent آخر داخل IIF، وما هي أدوارهم، وكيف يتعاونون، وكيف يمنع النظام تضارب القرارات بينهم. وفي رأيي، هذه ستكون الوثيقة التي تجعل IIF **AI-Native** بحق، وليس مجرد نظام يستخدم الذكاء الاصطناعي.

## Prompt:
7/8/2026, 5:23:27 PM

التالي

## Response:
7/8/2026, 5:23:31 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى الوثيقة التي ستجعل IIF مختلفًا جذريًا عن أي نظام آخر.

حتى الآن كنا نبني نظامًا يستخدم الذكاء الاصطناعي.

أما الآن...

سنبني نظامًا **يُدار بواسطة الذكاء الاصطناعي**.

لكن بطريقة منظمة وقابلة للتوسع.

وليس مجرد مجموعة Prompts.

---

