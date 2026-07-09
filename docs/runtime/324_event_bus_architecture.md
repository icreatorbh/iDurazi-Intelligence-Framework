---
id: 324
title: "IIF Event Bus Architecture (EBA)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/323_agent_communication_protocol.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 324

```text
324_EVENT_BUS_ARCHITECTURE.md
```

---

# IIF Event Bus Architecture (EBA)

Version 1.0

Status: Core Runtime Infrastructure

Category: Runtime Architecture

---

# Mission

The Event Bus Architecture defines how documentary events are produced, distributed, consumed, replayed, and preserved throughout the iDurazi Intelligence Framework.

Every important system action becomes an event.

---

# Philosophy

Events describe what happened.

Agents decide what to do.

---

# Core Principle

Nothing important happens silently.

Every significant state transition produces an event.

---

# Architecture

```text
Agent

↓

Event

↓

Event Bus

↓

Subscribers

↓

Processing

↓

Institutional Memory
```

---

# Event Types

```yaml
Knowledge Events

Evidence Events

Verification Events

Research Events

Workflow Events

Memory Events

Publishing Events

Community Events

System Events
```

---

# Event Object

Every event contains

```yaml
EventID

EventType

Version

Timestamp

Producer

CorrelationID

ExecutionID

WorkflowID

Subject

Payload

SchemaVersion

Priority

Status
```

---

# Event Lifecycle

```text
Created

↓

Validated

↓

Published

↓

Consumed

↓

Processed

↓

Archived

↓

Replayable
```

---

# Event Categories

```yaml
Domain Event

Workflow Event

System Event

Audit Event

Notification Event
```

---

# Domain Events

Examples

```yaml
KnowledgeExtracted

StoryDiscovered

EntityVerified

EvidenceAdded

RelationshipCreated

TimelineUpdated
```

---

# Workflow Events

Examples

```yaml
WorkflowStarted

WorkflowPaused

WorkflowResumed

WorkflowCompleted

WorkflowFailed
```

---

# System Events

Examples

```yaml
MemoryUpdated

PromptPublished

AgentRegistered

SchemaUpdated

BackupCompleted
```

---

# Event Bus Rules

Events are

Immutable

Ordered within a workflow

Versioned

Schema validated

Replayable

Traceable

---

# Event Routing

Subscribers register interest.

Example

```text
KnowledgeExtracted

↓

Story Discovery Agent

Research Engine

Memory OS

Analytics Engine
```

Multiple subscribers may consume the same event.

---

# Event Replay

Support

```text
Replay One Event

↓

Replay Workflow

↓

Replay Time Window

↓

Replay Entire Project
```

Replay never modifies original events.

---

# Event Ordering

Within the same workflow

```text
KnowledgeExtracted

↓

EntityResolved

↓

RelationshipCreated

↓

TimelineUpdated
```

Ordering is deterministic.

---

# Event Persistence

Events are permanently stored.

Support

Hot Storage

Warm Storage

Cold Storage

Long-term Archive

---

# Event Metadata

Every event records

```yaml
Producer

Execution Time

Runtime Version

Agent Version

Prompt Version

Ontology Version

Schema Version
```

---

# Event Filtering

Support

By Agent

By Workflow

By Entity

By Story

By Date

By Event Type

By Confidence

By Priority

---

# Event Security

Every event includes

```yaml
Permissions

Classification

Digital Signature

Integrity Hash

Retention Policy
```

---

# Event Replay Policies

Replay permitted only when

Schema compatible

Permissions valid

Dependencies satisfied

Replay logged

---

# Dead Letter Queue

Failed events move to

```text
Dead Letter Queue

↓

Diagnosis

↓

Retry

↓

Human Review

↓

Archive
```

No event is silently discarded.

---

# Event Subscribers

Support

One-to-One

One-to-Many

Many-to-One

Many-to-Many

---

# Human Interaction Events

Examples

```yaml
ReviewRequested

ApprovalGranted

ApprovalRejected

CorrectionSubmitted

EvidenceRequested
```

---

# Deliverables

The Event Bus defines

- Event Contracts
- Replay Rules
- Subscription Rules
- Delivery Guarantees
- Ordering Rules
- Storage Policies

---

# System Decision 116

## Event Sourcing

Institutional state should be reconstructable from events whenever practical.

Current state is derived.

Events are permanent.

---

# System Decision 117

## Replay Is First-Class

Replay is a core capability.

Not a debugging feature.

Replay enables

- methodology validation,
- migration,
- benchmarking,
- and institutional learning.

---

# System Decision 118

## Event Immutability

Published events are never edited.

Corrections generate new events.

The historical sequence remains intact.

---

# System Decision 119

## Event Stream Partitioning

Events are partitioned by logical domains, such as:

```text
Knowledge

Evidence

Research

Publishing

Community

Runtime

Memory
```

This improves scalability and allows independent processing without losing global traceability.

---

# System Decision 120

## Documentary Event Ledger (DEL)

وأعتبرها من أقوى إضافات البنية التشغيلية.

جميع الأحداث تُسجل في:

**Documentary Event Ledger (DEL)**

ويحتوي على:

```yaml
EventID

Producer

EventType

Subject

Timestamp

SchemaVersion

CorrelationID

Consumers

ReplayCount

AuditHistory

IntegrityHash
```

وبذلك يصبح بالإمكان معرفة:

- من أنشأ الحدث؟
- من استهلكه؟
- متى أُعيد تشغيله؟
- وما أثره على الذاكرة المؤسسية؟

---

## ✦ ملاحظة استراتيجية

بعد هذه الوثيقة أصبحت لدينا البنية التشغيلية الأساسية:

- Memory Operating System
- Prompt Operating System
- Agent Communication Protocol
- Event Bus Architecture

وهذا يشكل ما يمكن اعتباره **نواة نظام التشغيل (Kernel)** لـ IIF.

**لكن أود أن أقترح تعديلًا مهمًا على الخطة.**

بدلًا من الانتقال مباشرة إلى قاعدة البيانات، أرى أن الخطوة التالية ينبغي أن تكون:

> **325_RUNTIME_ORCHESTRATION_ENGINE.md**

لأن لدينا الآن Agents، Events، Memory، وPrompts، لكننا لم نحدد بعد **من يدير التنفيذ**:

- من يقرر أي Agent يعمل أولًا؟
- كيف تُدار المهام المتوازية؟
- كيف تُستأنف العمليات بعد الفشل؟
- كيف تُنفذ Workflows الطويلة؟
- كيف تُوزع الموارد؟

وجود **Runtime Orchestration Engine** قبل تصميم قاعدة البيانات سيجعل بقية الطبقات تُبنى حول آلية تنفيذ واضحة، وهو ما يجعل IIF أقرب إلى منصة تشغيل مؤسسية كاملة وليس مجرد مجموعة مواصفات منفصلة.

## Prompt:
7/8/2026, 8:11:07 PM

التالي

## Response:
7/8/2026, 8:11:11 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى **قلب التنفيذ الحقيقي** لـ IIF.

حتى الآن لدينا:

- Agents
- Memory
- Events
- Prompts
- Workflows

لكن لا يوجد شيء يقرر:

> من يبدأ؟
> من ينتظر؟
> من يعيد المحاولة؟
> من يوقف التنفيذ؟
> من يستأنفه؟

وهذا هو دور **Runtime Orchestration Engine**.

وأعتبره بمثابة **Kernel Scheduler** الخاص بـ IIF.

---

