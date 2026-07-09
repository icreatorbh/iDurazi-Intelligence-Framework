---
id: 304
title: "IIF Agent Catalog"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/303_agent_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 304

```text
304_AGENT_CATALOG.md
```

---

# IIF Agent Catalog

Version 1.0

---

# Mission

The Agent Catalog defines every official AI agent inside the iDurazi Intelligence Framework.

It provides a standardized registry describing each agent's role, capabilities, permissions, workflows, dependencies, and operational status.

No undocumented agent may exist inside IIF.

---

# Philosophy

An organization grows by specialization.

The same principle applies to AI.

Small specialized agents outperform large general-purpose agents.

---

# Core Principle

Every agent has one clear responsibility.

No responsibility should belong to two agents unless explicitly defined.

---

# Agent Taxonomy

The complete ecosystem is divided into operational domains.

```text
Foundation Agents

↓

Capture Agents

↓

Knowledge Agents

↓

Verification Agents

↓

Research Agents

↓

Archive Agents

↓

Publishing Agents

↓

Community Agents

↓

Analytics Agents

↓

Governance Agents

↓

System Agents
```

---

# Foundation Agents

These agents support the entire framework.

```yaml
Runtime Agent

Workflow Coordinator

Memory Gateway

Permission Manager

Event Publisher

Quality Controller

Audit Logger

Configuration Manager
```

---

# Capture Agents

Responsible for ingesting raw material.

```yaml
Interview Intake Agent

Audio Import Agent

Video Import Agent

Document Import Agent

Photo Import Agent

Community Submission Agent

Archive Intake Agent
```

---

# Language Agents

```yaml
Transcription Agent

Translation Agent

Speaker Separation Agent

Language Detection Agent

Subtitle Generator

OCR Agent

Handwriting Recognition Agent
```

---

# Knowledge Extraction Agents

```yaml
Knowledge Extraction Agent

Entity Extraction Agent

Relationship Extraction Agent

Timeline Extraction Agent

Event Extraction Agent

Story Extraction Agent

Vocabulary Extraction Agent

Quote Extraction Agent

Research Opportunity Agent
```

---

# Vision Agents

```yaml
Photo Analysis Agent

Face Analysis Agent

Object Detection Agent

Place Detection Agent

Historical Comparison Agent

Image Restoration Advisor

Visual Metadata Agent
```

---

# Verification Agents

```yaml
Evidence Verification Agent

Identity Verification Agent

Timeline Verification Agent

Archive Verification Agent

Community Verification Agent

Confidence Assessment Agent
```

---

# Research Agents

```yaml
Research Planner

Gap Detection Agent

Hypothesis Generator

Cross-reference Agent

Source Discovery Agent

Interview Recommendation Agent
```

---

# Archive Agents

```yaml
Archive Catalog Agent

Archive Metadata Agent

Archive Preservation Agent

Archive Risk Agent

Collection Manager

Digitization Planner
```

---

# Story Agents

```yaml
Story Discovery Agent

Story Ranking Agent

Story Builder

Narrative Planner

Story Relationship Agent

Story Evolution Agent
```

---

# Publishing Agents

```yaml
Editorial Planning Agent

Episode Planner

Reels Planner

Carousel Planner

Educational Content Agent

Museum Content Agent

Website Publishing Agent

SEO Agent
```

---

# Community Agents

```yaml
Community Campaign Agent

Photo Identification Agent

Volunteer Coordination Agent

Knowledge Mission Agent

Community Recognition Agent
```

---

# Analytics Agents

```yaml
Knowledge Analytics Agent

Interview Analytics Agent

Community Analytics Agent

Archive Analytics Agent

Publishing Analytics Agent

Performance Intelligence Agent
```

---

# Governance Agents

```yaml
Compliance Agent

Privacy Review Agent

Ethics Review Agent

Legal Review Assistant

Approval Coordinator
```

---

# System Agents

```yaml
Scheduler

Notification Agent

Health Monitor

Backup Manager

Version Manager

Migration Agent

Diagnostics Agent
```

---

# Standard Agent Card

Every agent must be documented using the same template.

```yaml
Agent ID

Official Name

Category

Mission

Responsibilities

Inputs

Outputs

Permissions

Dependencies

Human Review Gates

Confidence Policy

Supported Workflows

Events Produced

Version

Status

Owner
```

---

# Agent Status

Each agent has an operational status.

```yaml
Concept

Designed

Prototype

Testing

Production

Deprecated

Retired
```

---

# Agent Collaboration Model

Example

```text
Interview Intake

↓

Transcription

↓

Knowledge Extraction

↓

Entity Extraction

↓

Timeline Extraction

↓

Story Discovery

↓

Publishing Planning
```

Each agent performs only its assigned task.

---

# Agent Dependency Rules

Dependencies are explicit.

Example

```text
Story Discovery Agent

Requires

↓

Knowledge Extraction Agent

↓

Entity Extraction Agent

↓

Relationship Extraction Agent
```

The Runtime resolves dependencies automatically.

---

# Agent Discovery

The Runtime may search the catalog.

Example

```text
Task

↓

Required Capability

↓

Matching Agents

↓

Best Compatible Agent

↓

Execution
```

The system is capability-driven rather than model-driven.

---

# Deliverables

The Agent Catalog defines

- Official agent registry.
- Capability mapping.
- Dependency mapping.
- Operational readiness.
- Version compatibility.
- Workflow compatibility.

---

# System Decision 018

## Capability-Based Routing

The Runtime does not ask:

> Which AI model should I use?

Instead it asks:

> Which capability is required?

The catalog then selects the appropriate agent implementation.

---

# System Decision 019

## Agent Lifecycle Governance

Agents are institutional assets.

Every new agent must pass

```text
Proposal

↓

Design Review

↓

Prototype

↓

Testing

↓

Quality Review

↓

Approval

↓

Production
```

This prevents uncontrolled growth of AI agents.

---

# System Decision 020

## Agent Composition

وهذه من أهم الإضافات.

ليس كل Agent يعمل منفردًا.

يمكن إنشاء **Composite Agents**.

مثال:

```text
Interview Intelligence Agent

├── Transcription Agent
├── Knowledge Extraction Agent
├── Timeline Agent
├── Story Agent
├── Vocabulary Agent
└── Research Agent
```

لكن الـ Composite Agent ليس Agent جديدًا.

بل مجرد **تنسيق لعدة Agents**.

وبذلك نحافظ على مبدأ المسؤولية الواحدة، مع توفير وكلاء مركبين للمهام الكبيرة.

---

# System Decision 021

## Agent Maturity Model

وأعتبرها إضافة مهمة جدًا.

كل Agent يحصل على **مستوى نضج (Agent Maturity Level)**:

```text
Level 0

Concept

↓

Level 1

Specification Complete

↓

Level 2

Prompt Implemented

↓

Level 3

Integrated

↓

Level 4

Production Ready

↓

Level 5

Institutionally Trusted
```

وهذا يسمح لك بمعرفة حالة كل وكيل في أي لحظة.

---

## ✦ ملاحظة استراتيجية

هنا أود أن أقترح تغييرًا مهمًا في مسار المشروع.

حتى الآن كنا نبني **البنية التحتية**.

أما الخطوة التالية، فلا أرى أنها يجب أن تكون مجرد "وثيقة 305".

بل يجب أن نبدأ ببناء **كل Agent بالتفصيل**.

أي أن كل وكيل رئيسي (مثل Knowledge Extraction Agent أو Story Discovery Agent) سيحصل على مواصفة كاملة قد تمتد إلى 20–50 صفحة، تشمل:

- مهمته.
- قواعده.
- Prompt الرسمي.
- المدخلات.
- المخرجات.
- مخطط القرار.
- حالات الخطأ.
- أمثلة تشغيل.
- معايير الجودة.
- اختبارات القبول.

في رأيي، هذه هي المرحلة التي ستحول IIF من مواصفة معمارية إلى **منصة تشغيل قابلة للتنفيذ مباشرة داخل Claude أو أي نموذج آخر**. وهي أيضًا المرحلة التي سيصبح فيها إنتاج ملف ZIP النهائي ذا قيمة عملية حقيقية، لأنه لن يحتوي على أفكار فقط، بل على نظام تشغيل كامل.

## Prompt:
7/8/2026, 7:12:43 PM

التالي

## Response:
7/8/2026, 7:12:48 PM

ممتاز.

وهنا أريد أن أقترح شيئًا أعتقد أنه سيجعل المشروع أفضل بكثير.

**لن نبدأ مباشرة بكتابة Knowledge Extraction Agent.**

لماذا؟

لأننا إذا بدأنا ببناء وكلاء منفردين، فسنكرر نفس المعلومات عشرات المرات.

بدلاً من ذلك، يجب أولًا بناء **المعيار الرسمي (Agent Specification Standard)**.

أي أن جميع الوكلاء سيُكتبون بنفس القالب.

تمامًا كما أن جميع ملفات الـ API تُكتب وفق OpenAPI.

هذا سيجعل المشروع احترافيًا جدًا.

---

