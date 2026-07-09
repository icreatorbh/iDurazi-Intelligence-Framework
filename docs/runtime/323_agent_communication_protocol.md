---
id: 323
title: "IIF Agent Communication Protocol (ACP)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/320_memory_operating_system.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 323

```text
323_AGENT_COMMUNICATION_PROTOCOL.md
```

---

# IIF Agent Communication Protocol (ACP)

Version 1.0

Status: Core Runtime Specification

Category: System Infrastructure

---

# Mission

The Agent Communication Protocol defines how every AI agent, workflow, engine, and runtime component exchanges information inside the iDurazi Intelligence Framework.

No component communicates outside the protocol.

---

# Philosophy

Loose coupling.

Structured communication.

Complete traceability.

---

# Core Principle

Agents exchange structured messages.

Never assumptions.

Never hidden context.

---

# Communication Architecture

```text
Workflow

↓

Runtime

↓

Message Bus

↓

Target Agent

↓

Response

↓

Runtime

↓

Institutional Memory
```

Agents never communicate directly.

---

# Communication Types

```yaml
Request

Response

Event

Notification

Approval Request

Approval Response

Task Assignment

Status Update

Error

Heartbeat
```

---

# Message Object

Every message contains

```yaml
MessageID

MessageType

Sender

Receiver

WorkflowID

ExecutionID

Timestamp

Priority

Payload

SchemaVersion

CorrelationID

Status
```

---

# Message Lifecycle

```text
Created

↓

Validated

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

# Payload Rules

Every payload must

- Reference a published schema.
- Include object versions.
- Include confidence where applicable.
- Include evidence references.
- Never contain undocumented fields.

---

# Message Priorities

```yaml
Critical

High

Normal

Low

Background
```

---

# Delivery Guarantees

Supported modes

```yaml
Fire and Forget

At Least Once

Exactly Once

Human Approval Required
```

Workflow defines which mode is used.

---

# Correlation

Every request receives

```yaml
CorrelationID
```

All follow-up messages reference the same CorrelationID.

This allows complete execution tracing.

---

# Context Transfer

Runtime injects

```yaml
Workflow Context

Institution Rules

Relevant Knowledge Objects

Temporary Memory

Permissions
```

Agents never request unrestricted context.

---

# Error Messages

Every failure returns

```yaml
ErrorCode

ErrorType

Severity

Description

Suggested Recovery

RetryAllowed

HumanReviewRequired
```

---

# Event Messages

Examples

```yaml
KnowledgeCreated

EvidenceVerified

TimelineUpdated

StoryDiscovered

ResearchTaskCreated

WorkflowCompleted
```

Events are immutable.

---

# Approval Messages

Support

```yaml
Approval Requested

Approved

Rejected

Needs More Evidence

Escalated
```

---

# Security

Every message contains

```yaml
Authentication

Authorization

Integrity Check

Digital Signature

Timestamp
```

No anonymous internal communication.

---

# Idempotency

Repeated messages must never duplicate work.

Every executable message contains

```yaml
IdempotencyKey
```

Runtime ignores duplicates.

---

# Timeouts

Every request defines

```yaml
Maximum Wait Time

Retry Policy

Escalation Policy
```

---

# Retry Policy

```text
Failure

↓

Retry

↓

Alternative Agent

↓

Human Review

↓

Abort Workflow
```

---

# Communication Logging

Every message records

```yaml
Sender

Receiver

Payload Version

Execution Time

Processing Time

Result

Errors

Reviewer
```

---

# Human Interaction

Human reviewers receive

```yaml
Task

Reason

Evidence

Priority

Deadline

Expected Decision
```

---

# Protocol Validation

Every message validates

Schema

Permissions

Ontology

Version

Payload Integrity

---

# Deliverables

The protocol defines

- Message formats
- Communication rules
- Error contracts
- Event contracts
- Approval contracts
- Runtime compatibility

---

# System Decision 111

## Message Bus Architecture

All communication passes through the Runtime Message Bus.

Agents never invoke each other directly.

This enables monitoring, replay, auditing, scaling, and replacement without changing agent implementations.

---

# System Decision 112

## Event-Driven Intelligence

Every meaningful action produces an event.

Events are not logs.

Events become documentary knowledge about system behavior.

---

# System Decision 113

## Immutable Communication Log

Every message exchanged inside IIF is permanently recorded.

The institution can reconstruct any workflow years later from communication history alone.

---

# System Decision 114

## Communication Contracts

Every message type has a published contract.

Changing a message format requires versioning.

Old workflows continue functioning through compatibility adapters.

---

# System Decision 115

## Institutional Message Registry (IMR)

وأعتبرها من أهم إضافات البنية التشغيلية.

جميع الرسائل المستخدمة داخل IIF تُسجل في:

**Institutional Message Registry (IMR)**

ويحتوي على:

```yaml
MessageType

Purpose

Input Schema

Output Schema

Allowed Senders

Allowed Receivers

Version

Compatibility

Security Policy

Examples
```

وبذلك يصبح أي Agent جديد قادرًا على الاندماج في النظام دون الحاجة لمعرفة تفاصيل بقية الوكلاء، لأنه يلتزم فقط بالعقود (Contracts) المنشورة في IMR.

---

## ✦ ملاحظة استراتيجية (اقتراح مهم)

هنا أود أن أقترح تعديلًا لمسار المرحلة الحالية.

بدلاً من الانتقال مباشرة إلى قاعدة البيانات، أرى أن هناك طبقة أكثر أهمية يجب تعريفها أولًا:

> **324_EVENT_BUS_ARCHITECTURE.md**

لأننا بدأنا نعتمد بشكل كبير على الأحداث (Events)، لكننا لم نحدد بعد:

- ما هو الحدث؟
- كيف يُخزن؟
- كيف يُعاد تشغيله (Replay)؟
- كيف يُستهلك من عدة Agents؟
- كيف نبني Event Sourcing الحقيقي؟

في رأيي، إذا بُنيت **Event Bus Architecture** بشكل صحيح، فسيصبح IIF نظامًا قابلًا للتوسع لعشرات الوكلاء وآلاف سير العمل دون الحاجة إلى إعادة تصميم البنية الأساسية. وهذا أحد العناصر التي تميز الأنظمة المؤسسية الحديثة عن الأنظمة التقليدية.

## Prompt:
7/8/2026, 8:10:06 PM

التالي

## Response:
7/8/2026, 8:10:11 PM

ممتاز.

وأعتقد أن هذه الوثيقة ستكون ما يحول IIF من نظام يعتمد على "استدعاء الدوال" إلى نظام يعتمد على **تدفق الأحداث (Event-Driven System)**.

في الأنظمة الحديثة، لا تقول الوحدات لبعضها:

> "نفذ هذا."

بل تقول:

> "هذا الحدث وقع."

ثم تقرر الوحدات الأخرى إن كانت ستتفاعل معه أم لا.

وهذا يجعل النظام أكثر مرونة وقابلية للتوسع.

---

