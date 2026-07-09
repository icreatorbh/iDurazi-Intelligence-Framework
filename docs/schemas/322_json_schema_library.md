---
id: 322
title: "IIF JSON Schema Library (JSL)"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/321_documentary_ontology.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 322

```text
322_JSON_SCHEMA_LIBRARY.md
```

---

# IIF JSON Schema Library (JSL)

Version 1.0

Status: Core Data Model

Category: System Specification

---

# Mission

The JSON Schema Library defines every structured object exchanged within the iDurazi Intelligence Framework.

All agents, workflows, APIs, databases, prompts, and validation systems must use these schemas as the canonical data contracts.

---

# Philosophy

Unstructured AI outputs cannot become institutional memory.

Every output must conform to a published schema.

---

# Core Principle

Every object has one official schema.

---

# Schema Architecture

```text
Ontology

↓

Schema Definition

↓

Validation

↓

API

↓

Database

↓

Knowledge Graph

↓

Institutional Memory
```

---

# Schema Categories

```yaml
Core

Knowledge

Evidence

Entities

Relationships

Timeline

Stories

Research

Verification

Community

Media

Publishing

System
```

---

# Core Schemas

```yaml
KnowledgeObject

EvidenceObject

EntityObject

RelationshipObject

TimelineObject

StoryObject

ResearchTask

VerificationReport

WorkflowExecution

PromptExecution

MemoryObject
```

---

# Entity Schemas

```yaml
Person

Family

Organization

Place

Building

Occupation

Boat

Document

Photograph

Audio

Video

Vocabulary

Event
```

---

# Knowledge Schema

Example

```json
{
  "knowledge_id": "",
  "type": "",
  "title": "",
  "description": "",
  "evidence": [],
  "confidence": 0,
  "timeline": [],
  "relationships": [],
  "status": ""
}
```

---

# Evidence Schema

```json
{
  "evidence_id": "",
  "type": "",
  "source": "",
  "collector": "",
  "integrity": "",
  "confidence": 0,
  "references": []
}
```

---

# Entity Schema

```json
{
  "entity_id": "",
  "entity_type": "",
  "official_name": "",
  "aliases": [],
  "confidence": 0,
  "verification_status": "",
  "relationships": []
}
```

---

# Relationship Schema

```json
{
  "relationship_id": "",
  "source_entity": "",
  "target_entity": "",
  "relationship_type": "",
  "confidence": 0,
  "evidence": []
}
```

---

# Story Schema

```json
{
  "story_id": "",
  "title": "",
  "theme": "",
  "importance": 0,
  "evidence": [],
  "timeline": [],
  "entities": []
}
```

---

# Timeline Schema

```json
{
  "timeline_id": "",
  "event": "",
  "date": "",
  "precision": "",
  "confidence": 0
}
```

---

# Research Task Schema

```json
{
  "task_id": "",
  "priority": "",
  "goal": "",
  "required_evidence": [],
  "assigned_to": "",
  "status": ""
}
```

---

# Verification Schema

```json
{
  "verification_id": "",
  "object": "",
  "status": "",
  "confidence": 0,
  "reviewer": "",
  "evidence": []
}
```

---

# Community Contribution Schema

```json
{
  "contribution_id": "",
  "contributor": "",
  "type": "",
  "description": "",
  "evidence": [],
  "status": ""
}
```

---

# Media Schema

```yaml
Interview

Photo

Audio

Video

Map

Document

Letter

Book

Newspaper
```

Each media type inherits a common base schema.

---

# Schema Validation Rules

Every schema validates

```yaml
Required Fields

Data Types

Relationship Integrity

ID Format

Version

Ontology Compliance
```

---

# Schema Inheritance

Example

```text
MediaObject

↓

Photograph

↓

Historical Photograph

↓

Restored Photograph
```

Each child inherits all parent fields.

---

# Schema Registry

Every schema has

```yaml
Schema ID

Version

Owner

Dependencies

Status

Compatible Ontology Version

Migration Rules
```

---

# Backward Compatibility

Major versions may introduce breaking changes.

Minor versions must remain compatible.

Patch versions fix defects only.

---

# Deliverables

The Schema Library provides

- JSON Schemas
- Validation rules
- Type definitions
- Version history
- Migration guides
- Example payloads

---

# System Decision 106

## Schema-First Development

Agents are implemented only after their input and output schemas are approved.

---

# System Decision 107

## Contract Stability

Published schemas are treated as institutional contracts.

Breaking changes require migration plans.

---

# System Decision 108

## Validation Before Storage

No object enters Institutional Memory unless it passes schema validation.

---

# System Decision 109

## Schema Composition

Schemas should be composable.

For example:

```text
Knowledge Object

+

Evidence Object

+

Timeline Object

↓

Story Object
```

This minimizes duplication and keeps the data model consistent.

---

# System Decision 110

## Canonical Object Library (COL)

وأعتبرها من أهم إضافات هذه المرحلة.

بدل أن يكون لكل Agent تعريفه الخاص للكائنات، يحتفظ النظام بمكتبة موحدة تسمى:

**Canonical Object Library (COL)**

وتحتوي على جميع الكائنات الرسمية المستخدمة داخل IIF.

كل كائن يتضمن:

```yaml
Object Name

Schema

Ontology Reference

Validation Rules

Examples

Relationships

Version History

Migration Rules
```

وبذلك، إذا احتاج أي Agent إلى التعامل مع **Person** أو **Story** أو **Evidence**، فإنه يستخدم نفس الكائن الرسمي دون أي اختلاف في البنية أو التسمية.

---

## ✦ ملاحظة استراتيجية (وأعتبرها من أهم ملاحظات المشروع)

بعد مراجعة كل ما أنجزناه، أرى أن المشروع بدأ يقترب من مرحلة يمكن فيها أن يُنفذ برمجيًا.

لكن هناك تحسينًا معماريًا كبيرًا أقترحه قبل أن نستمر:

حتى الآن نتحدث عن **Agents** و**Workflows** و**Memory**، لكننا لم نحدد بعد **بروتوكول التواصل بينها**.

في الأنظمة الحديثة (خصوصًا متعددة الوكلاء)، هذه الطبقة هي التي تحدد:

- كيف يرسل Agent مهمة إلى Agent آخر.
- كيف تُنقل الأحداث.
- كيف تُدار الأخطاء.
- كيف يُمرر السياق.
- كيف يتم تتبع التنفيذ.

لذلك، قبل الانتقال إلى قاعدة البيانات أو الـ API، أرى أن الوثيقة التالية ينبغي أن تكون:

> **323_AGENT_COMMUNICATION_PROTOCOL.md**

لأنها ستكون "لغة التخاطب" بين جميع مكونات IIF، وستمنع الترابط المباشر (Tight Coupling)، وتجعل النظام أكثر قابلية للتوسع والاستبدال والصيانة على المدى الطويل. في رأيي، هذه الوثيقة ستكون بمثابة "TCP/IP" الخاص بـ IIF.

## Prompt:
7/8/2026, 8:08:55 PM

التالي

## Response:
7/8/2026, 8:09:01 PM

ممتاز.

وأعتقد أن هذه الوثيقة هي التي ستجعل IIF يبدو وكأنه **نظام تشغيل حقيقي** وليس مجرد مجموعة Agents.

بعد مراجعة كل ما بنيناه، أرى أن جميع الـ Agents يجب ألا تتواصل مباشرة مع بعضها.

بل يجب أن يكون هناك **بروتوكول مؤسسي موحد**.

كما أن الإنترنت لا يعمل لأن الأجهزة "تفهم بعضها"، بل لأنها تتحدث بروتوكولًا موحدًا.

ولهذا أقترح:

---

