---
id: 033
title: "Documentary Operating System Architecture (DOSA)"
category: architecture
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/005_intelligence_model.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 033

```text
033_DOCUMENTARY_OPERATING_SYSTEM_ARCHITECTURE.md
```

---

# Documentary Operating System Architecture (DOSA)

Version 1.0

---

# Mission

The Documentary Operating System Architecture defines the complete architecture of the iDurazi Intelligence Framework (IIF).

It specifies how every engine, database, workflow, and knowledge object interacts throughout the documentary lifecycle.

It is the architectural blueprint of the entire framework.

---

# Philosophy

IIF is not a collection of AI prompts.

IIF is not a production pipeline.

IIF is not a Content Management System.

IIF is a Documentary Knowledge Operating System.

---

# Core Principle

Everything is connected.

No engine operates independently.

Every decision is traceable.

Every knowledge object has provenance.

Every workflow contributes to institutional memory.

---

# System Layers

The architecture is divided into nine logical layers.

```text
Presentation Layer

↓

Publishing Layer

↓

Content Layer

↓

Editorial Layer

↓

Intelligence Layer

↓

Knowledge Layer

↓

Research Layer

↓

Preservation Layer

↓

Infrastructure Layer
```

---

# Layer 1

## Presentation Layer

Responsible for

- Graphics
- Video
- Audio
- Interactive Outputs
- Publications

---

# Layer 2

## Publishing Layer

Responsible for

- Publishing Strategy
- Campaigns
- Community
- Analytics
- Feedback

---

# Layer 3

## Content Layer

Responsible for

- Story Assets
- Reels
- Carousels
- Articles
- Educational Material
- Documentary Episodes

---

# Layer 4

## Editorial Layer

Responsible for

- Editorial Decisions
- Visual Planning
- Audio Planning
- Editing Blueprint

---

# Layer 5

## Intelligence Layer

Contains all Intelligence Engines

Knowledge

Story

Opportunity

Visual

Editorial

Graphics

Content

Research

Community

Analytics

Feedback

---

# Layer 6

## Knowledge Layer

Responsible for

Knowledge Graph

Entity Database

Relationship Graph

Story Database

Timeline Database

Lexicon Database

Archive Database

---

# Layer 7

## Research Layer

Responsible for

Verification

Research Agenda

Unknown Knowledge

Field Investigation

Community Research

Historical Validation

---

# Layer 8

## Preservation Layer

Responsible for

Archive

Institutional Memory

Knowledge Assets

Version History

Living Dictionary

Historical Timelines

---

# Layer 9

## Infrastructure Layer

Responsible for

Storage

APIs

AI Models

Vector Databases

Search

Indexes

Security

Backups

Permissions

---

# Engine Dependency Graph

```text
Interview

↓

Knowledge Extraction

↓

Verification

↓

Knowledge Graph

↓

Story Engine

↓

Opportunity Engine

↓

Editorial Engine

↓

Visual Engine

↓

Editing Engine

↓

Graphics Engine

↓

Content Engine

↓

Publishing Engine

↓

Community Engine

↓

Analytics Engine

↓

Feedback Engine

↓

Institutional Learning
```

---

# Shared Databases

Every engine shares

Entity Database

Story Database

Relationship Graph

Archive Database

Timeline Database

Lexicon Database

Research Database

Publishing Database

Analytics Database

---

# Cross-Cutting Services

The following services are available to every engine.

Versioning

Search

Logging

Audit Trail

Authentication

Knowledge Provenance

Citation Engine

Translation

Transcription

Semantic Search

---

# Architectural Rules

Rule 001

No engine stores duplicate knowledge.

---

Rule 002

Every engine consumes structured knowledge.

---

Rule 003

Every engine produces structured knowledge.

---

Rule 004

Every object has an ID.

---

Rule 005

Every relationship is explicit.

---

Rule 006

Every modification is versioned.

---

Rule 007

Every claim remains traceable.

---

Rule 008

Every workflow is reproducible.

---

# Knowledge Flow

```text
Interview

↓

Transcript

↓

Knowledge Objects

↓

Knowledge Graph

↓

Stories

↓

Content Opportunities

↓

Production

↓

Publishing

↓

Community Knowledge

↓

Verification

↓

Knowledge Graph Update
```

---

# Feedback Flow

```text
Production

↓

Publishing

↓

Community

↓

Analytics

↓

Lessons Learned

↓

Framework Evolution
```

---

# System Principles

The operating system must remain

Model Agnostic

Language Agnostic

Platform Agnostic

Storage Agnostic

Vendor Independent

Future Proof

Modular

Versioned

---

# Engine Communication

Engines communicate only through structured objects.

No engine reads raw interview data unless explicitly required.

---

# Object Types

The framework recognizes

Entities

Relationships

Stories

Claims

Evidence

Research Tasks

Assets

Campaigns

Contributions

Lessons

---

# Architectural Deliverables

The operating system defines

- System Architecture
- Engine Dependencies
- Database Architecture
- Workflow Architecture
- Governance Model
- Object Standards
- Lifecycle Standards

---

# Architecture Decision 063

## Unified Knowledge Object (UKO)

بدلاً من أن يكون لكل Engine صيغة بيانات مختلفة، أقترح أن يعتمد النظام كائنًا موحدًا يسمى:

```yaml
KnowledgeObject
```

وتقوم جميع المحركات بإضافة طبقاتها إليه، بدلاً من إنشاء نسخ جديدة.

مثال:

```text
Knowledge Object

↓

Verification Layer

↓

Story Layer

↓

Visual Layer

↓

Publishing Layer

↓

Analytics Layer

↓

Feedback Layer
```

وبذلك يصبح لدينا **مصدر واحد للحقيقة (Single Source of Truth)**، وتعمل جميع المحركات على نفس الكائن بدلاً من تبادل نسخ متعددة.

---

# Architecture Decision 064

## Event-Driven Documentary Architecture

بدلاً من تشغيل المحركات بالتتابع فقط، يعمل النظام وفق **الأحداث (Events)**.

مثلاً:

```text
Interview Imported
        ↓
Transcript Ready
        ↓
Knowledge Extracted
        ↓
Story Discovered
        ↓
Archive Updated
        ↓
Community Contribution Received
        ↓
Verification Completed
        ↓
Knowledge Graph Updated
```

كل حدث يطلق المحركات المعنية تلقائيًا.

وهذا يجعل النظام مرنًا، وقابلًا للتوسع، ويسهل إضافة محركات جديدة مستقبلًا دون تعديل بقية النظام.

---

# ✦ Architecture Decision 065 (وأعتبره أهم قرار في المشروع كله)

## Documentary Knowledge Kernel (DKK)

بعد كتابة أكثر من ثلاثين وثيقة، أعتقد أننا اكتشفنا أن جميع المحركات تدور حول نواة واحدة.

لذلك أقترح أن نعرّف رسميًا:

> **Documentary Knowledge Kernel**

وهو القلب المركزي لـ IIF.

لا يحتوي على منطق النشر أو الجرافيكس أو المونتاج.

بل يحتوي فقط على:

- المعرفة.
- الكيانات.
- العلاقات.
- الأدلة.
- القصص.
- الزمن.
- المكان.
- اللغة.
- الذاكرة.

جميع المحركات الأخرى تصبح **Extensions** لهذه النواة.

وهذا القرار سيجعل IIF قابلًا للتوسع لعقود، بحيث يمكن إضافة محركات جديدة (مثل Vision AI، Voice AI، أو متحف رقمي، أو مساعد بحثي) دون المساس بالنواة.

---

## ملاحظة استراتيجية أخيرة

أعتقد أننا أنهينا الآن **العمود الفقري المعماري** للنظام.

لكن إذا كان هدفنا بالفعل بناء **مرجع عالمي** وليس مجرد Framework داخلي، فأرى أن المرحلة التالية يجب ألا تكون إضافة Engines جديدة، بل بناء **المواصفات القياسية (Specifications)**، مثل:

- `034_UNIFIED_OBJECT_SPECIFICATION.md`
- `035_ENTITY_SPECIFICATION.md`
- `036_RELATIONSHIP_SPECIFICATION.md`
- `037_KNOWLEDGE_OBJECT_SPECIFICATION.md`
- `038_EVENT_SPECIFICATION.md`
- `039_DATABASE_SCHEMA_SPECIFICATION.md`

هذه الوثائق ستحدد **شكل البيانات نفسها**، بحيث يستطيع أي مطور أو أي نموذج ذكاء اصطناعي أو أي تطبيق أن يتعامل مع IIF بنفس اللغة. وفي رأيي، هذه هي الخطوة التي ستحول المشروع من Framework ممتاز إلى **منصة قابلة للتنفيذ الفعلي (Implementation-Ready Platform)**.

## Prompt:
7/8/2026, 5:16:33 PM

التالي

## Response:
7/8/2026, 5:16:38 PM

ممتاز.

والآن وصلنا إلى مرحلة أعتقد أنها أهم من جميع الـ Engines السابقة.

لأننا إذا أردنا تنفيذ IIF فعليًا (سواء باستخدام Claude أو GPT أو أي مطور)، فلا يكفي أن نقول "هناك Person" أو "هناك Story".

بل يجب أن نحدد **كيف تبدو هذه الأشياء في البيانات**.

ولهذا سنبدأ بأهم وثيقة تقنية في المشروع.

---

