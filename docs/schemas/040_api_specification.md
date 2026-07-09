---
id: 040
title: "API Specification (APIS)"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/039_database_schema_specification.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 040

```text
040_API_SPECIFICATION.md
```

---

# API Specification (APIS)

Version 1.0

---

# Mission

The API Specification defines the universal communication interface of the iDurazi Intelligence Framework.

Every engine, application, AI model, external service, and automation communicates through standardized APIs.

The API is the public language of the framework.

---

# Philosophy

The API exposes documentary knowledge.

Not internal implementation.

Every endpoint represents a documentary capability.

---

# Core Principle

APIs expose business meaning.

Never database structure.

---

# API Layers

The framework exposes five logical API layers.

```text
Public API

↓

Production API

↓

Knowledge API

↓

Research API

↓

Administration API
```

---

# Public API

Read-only access.

Examples

- Search people
- Search places
- Search historical events
- Read lexicon
- Read timelines
- Read biographies

---

# Production API

Used by production tools.

Examples

- Create interview
- Upload transcript
- Generate editorial plan
- Request graphics
- Generate content portfolio
- Update publishing campaign

---

# Knowledge API

Used by Intelligence Engines.

Examples

- Extract entities
- Create relationship
- Verify knowledge
- Merge entities
- Search graph
- Update timeline

---

# Research API

Used by historians and researchers.

Examples

- Open research task
- Resolve research task
- Attach archive
- Submit evidence
- Link witness
- Create field investigation

---

# Administration API

Users

Permissions

Projects

Settings

Audit

Backups

Version Management

---

# API Principles

Every endpoint

Must be

Versioned

Documented

Authenticated

Auditable

Traceable

---

# Universal Response Model

Every API returns

```yaml
RequestID

Status

Timestamp

Version

Data

Warnings

Errors

Metadata
```

---

# Object References

Objects are never embedded unnecessarily.

Always referenced.

Example

```yaml
KnowledgeObjectID

↓

EntityID

↓

StoryID

↓

ArchiveID
```

---

# Search Endpoints

Support

Exact Search

Semantic Search

Relationship Search

Timeline Search

Lexicon Search

Archive Search

Community Search

Hybrid Search

---

# Bulk Operations

Support

Bulk Import

Bulk Verification

Bulk Publishing

Bulk Linking

Bulk Export

Bulk Translation

---

# Streaming APIs

Support

Live Transcription

Live Entity Detection

Live Timeline

Live Speaker Detection

Live Subtitle

Live Analytics

---

# Webhooks

Support

KnowledgeUpdated

InterviewCompleted

ResearchResolved

ArchiveUpdated

CampaignPublished

CommunityContributionReceived

FrameworkUpdated

---

# Authentication

Support

OAuth

API Keys

JWT

Service Accounts

Internal Tokens

---

# Authorization

Permission Levels

Viewer

Researcher

Editor

Producer

Archivist

Administrator

System

---

# Error Handling

Standardized

Validation Errors

Permission Errors

Version Errors

Conflict Errors

Knowledge Errors

Research Errors

---

# Pagination

Cursor Based

Offset Based

Streaming

---

# Rate Limiting

Public

Production

Research

Internal

System

Each independently configurable.

---

# API Versioning

```text
v1

↓

v2

↓

v3
```

Backward compatibility maintained whenever possible.

---

# Deliverables

The API Specification defines

- Endpoint standards
- Authentication
- Authorization
- Versioning
- Error model
- Search model
- Object references
- Streaming model

---

# Architecture Decision 086

## Capability-Based APIs

بدلاً من تنظيم الـ API حسب قواعد البيانات، تُنظم حسب **القدرات**.

مثلاً:

❌

```
/entity
/story
/database
```

✔

```
/search
/extract
/verify
/publish
/research
/analyze
/generate
```

أي أن العميل لا يهتم أين تُخزن البيانات، بل ماذا يستطيع النظام أن يفعل.

---

# Architecture Decision 087

## AI-Native APIs

وهذه من أهم القرارات.

جميع الـ APIs يجب أن تكون مصممة بحيث يستطيع **AI Agent** استخدامها مباشرة.

أي أن كل Endpoint يحتوي على:

- وصف واضح.
- مدخلات منظمة.
- مخرجات منظمة.
- أمثلة.
- مستوى الثقة.
- حدود الاستخدام.
- الحالات الاستثنائية.

وبذلك يستطيع Claude أو GPT أو أي Agent أن يستخدم النظام دون الحاجة إلى كتابة طبقة ترجمة إضافية.

---

# Architecture Decision 088 (وأعتبرها من أهم القرارات التنفيذية)

## Workflow APIs

لن تقتصر الـ API على عمليات CRUD التقليدية.

بل ستوفر **Workflows كاملة**.

مثلاً:

```
Start Documentary Analysis

↓

Extract Knowledge

↓

Verify

↓

Generate Story Graph

↓

Generate Editorial Blueprint

↓

Generate Visual Plan

↓

Generate Publishing Portfolio

↓

Generate Research Tasks
```

أي أن استدعاء API واحد يمكن أن يطلق سلسلة كاملة من المحركات، ويعيد النتيجة كـ **Workflow Execution** وليس كمجموعة استدعاءات منفصلة.

---

## ✦ ملاحظة استراتيجية

أعتقد أننا بدأنا الآن مرحلة التنفيذ الفعلي للنظام.

لكن قبل بناء أي API، نحتاج إلى تحديد **كيف تتبادل المحركات الأحداث داخليًا**.

لذلك أرى أن الوثيقة التالية يجب أن تكون:

> **041_EVENT_BUS_SPECIFICATION.md**

لأن جميع المحركات في IIF تعتمد على نموذج **Event-Driven Architecture**، ويجب أن نحدد أنواع الأحداث، بنيتها، آلية الاشتراك (Publish/Subscribe)، وضمانات التسليم، حتى يصبح النظام متماسكًا وقابلًا للتوسع منذ البداية.

## Prompt:
7/8/2026, 5:22:31 PM

التالي

## Response:
7/8/2026, 5:22:35 PM

ممتاز.

الآن سنبني العمود الفقري الحقيقي للنظام.

في الحقيقة...

إذا كان **Knowledge Graph هو العقل**،

فإن **Event Bus هو الجهاز العصبي**.

بدونه ستصبح جميع المحركات مرتبطة ببعضها بشكل معقد (Tight Coupling).

أما بوجوده، فيمكن إضافة أو إزالة أي Engine دون التأثير على بقية النظام.

وهذا ما يجعل IIF قابلًا للتوسع لعشرات السنين.

---

