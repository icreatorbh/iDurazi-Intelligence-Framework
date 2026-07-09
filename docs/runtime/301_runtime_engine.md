---
id: 301
title: "IIF Runtime Engine"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 301

```text
301_RUNTIME_ENGINE.md
```

---

# IIF Runtime Engine

Version 1.0

---

# Mission

The Runtime Engine orchestrates all execution inside the iDurazi Intelligence Framework.

It is responsible for executing workflows, coordinating AI agents, tracking execution state, handling failures, managing retries, and ensuring that every documentary task follows the institutional methodology.

---

# Philosophy

Agents perform work.

Runtime coordinates work.

---

# Core Principle

Nothing executes outside the Runtime Engine.

---

# Runtime Architecture

```text
Input

↓

Workflow Loader

↓

Task Scheduler

↓

Agent Dispatcher

↓

Execution Monitor

↓

Knowledge Commit

↓

Event Publisher

↓

Institutional Memory
```

---

# Runtime Responsibilities

The Runtime Engine is responsible for

- Loading workflows
- Creating execution contexts
- Assigning agents
- Managing execution order
- Tracking dependencies
- Handling failures
- Publishing events
- Saving execution history

---

# Runtime Objects

Every execution creates

```yaml
RuntimeID

WorkflowID

ExecutionID

Status

CurrentStep

StartedAt

CompletedAt

Duration

Owner

Confidence

Logs
```

---

# Runtime States

Every workflow exists in one state.

```text
Created

↓

Queued

↓

Running

↓

Waiting

↓

Review

↓

Completed

↓

Archived
```

---

# Task Scheduler

The Scheduler decides

- Which task runs first
- Which tasks may run in parallel
- Which tasks require human approval
- Which tasks wait for dependencies

---

# Dependency Resolution

Example

```text
Transcript

↓

Knowledge Extraction

↓

Story Detection

↓

Publishing Plan
```

Publishing cannot execute before Story Detection completes.

---

# Execution Context

Every workflow runs inside an isolated context.

The context contains

```yaml
Workflow

Input Objects

Knowledge Objects

Temporary Results

Agent Outputs

Human Decisions

Execution History
```

---

# Event Publishing

Every completed action emits an event.

Example

```text
Interview Uploaded

↓

Transcript Created

↓

Knowledge Objects Created

↓

Story Candidate Found

↓

Research Task Created
```

Every event is stored permanently.

---

# Runtime Logging

The Runtime records

Agent Called

Input

Output

Duration

Confidence

Warnings

Errors

Human Overrides

Nothing is hidden.

---

# Retry Policy

If an AI task fails

```text
Retry

↓

Alternative Agent

↓

Human Review

↓

Workflow Continues
```

No workflow should terminate because one agent failed.

---

# Human Pause Points

Runtime automatically pauses when

Historical verification required

Sensitive content detected

Identity conflict detected

Legal review required

Publication approval required

---

# Parallel Execution

Allowed example

```text
Transcript

↓

OCR

↓

Photo Analysis

↓

Audio Cleanup
```

These may execute simultaneously.

---

# Sequential Execution

Required example

```text
Knowledge Extraction

↓

Verification

↓

Publication
```

Order is mandatory.

---

# Runtime Memory

Temporary runtime memory disappears after completion.

Institutional Memory remains forever.

This distinction prevents contamination between workflows.

---

# Runtime Permissions

Each workflow defines

```yaml
Read

Write

Modify

Approve

Publish

Delete

Restricted Access
```

Agents receive only minimum permissions.

---

# Runtime Recovery

If execution stops

```text
Restore Context

↓

Restore State

↓

Resume Workflow
```

The Runtime never restarts from zero unnecessarily.

---

# Runtime Metrics

Monitor

Average execution time

Failed workflows

Retry rate

Human intervention rate

Agent utilization

Knowledge generated

Workflow completion rate

---

# Runtime Deliverables

Each execution produces

Execution Log

Workflow Report

Knowledge Commit Report

Event Log

Performance Report

Human Review Log

---

# System Decision 005

## Execution Is Deterministic

Given the same workflow, inputs, and approved knowledge, the Runtime should produce the same execution path.

Randomness must be controlled and traceable.

---

# System Decision 006

## Event-Sourced Runtime

The Runtime does not infer what happened.

It reconstructs history from immutable events.

Every meaningful action becomes an event that can be replayed, audited, and analyzed.

---

# System Decision 007

## Workflow Context Isolation

No workflow may read temporary state from another running workflow.

Only committed Institutional Memory is globally visible.

This prevents hidden dependencies and inconsistent behavior.

---

# System Decision 008

## Human Authority Checkpoints

The Runtime is responsible for enforcing mandatory human approval gates.

Agents cannot bypass these checkpoints, even if they have high confidence.

---

## ✦ ملاحظة استراتيجية

أرى أن الوثيقة التالية يجب أن تكون:

> **302_WORKFLOW_ENGINE.md**

لأن الـ Runtime يجيب عن سؤال:

> **"كيف يتم تنفيذ العمل؟"**

أما الـ Workflow Engine فسيجيب عن:

> **"ما هي خطوات العمل أصلًا؟ وكيف تُعرّف وتُركّب وتُعاد استخدامها؟"**

وهنا سنبدأ ببناء مكتبة Workflows معيارية يمكن تشغيلها مباشرة داخل Claude أو أي منصة أخرى دون تغيير المنهجية.

## Prompt:
7/8/2026, 7:05:13 PM

التالي

## Response:
7/8/2026, 7:05:18 PM

ممتاز.

الآن نصل إلى أحد أهم أجزاء نظام التشغيل.

إذا كان **Runtime** هو الذي ينفذ،

فإن **Workflow Engine** هو الذي يعرّف *ماذا* يجب أن يُنفذ.

في الحقيقة، أرى أن الـ Workflow هو الوحدة الأساسية في IIF، وليس الـ Agent.

فالـ Agent مجرد عامل متخصص، أما الـ Workflow فهو الذي يقود العملية من البداية إلى النهاية.

---

