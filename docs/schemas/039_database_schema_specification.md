---
id: 039
title: "Database Schema Specification (DSS)"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/038_event_specification.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 039

```text
039_DATABASE_SCHEMA_SPECIFICATION.md
```

---

# Database Schema Specification (DSS)

Version 1.0

---

# Mission

The Database Schema Specification defines the complete storage architecture of the iDurazi Intelligence Framework.

The framework stores documentary knowledge using multiple specialized databases.

No single database is responsible for every workload.

---

# Philosophy

Choose the right database for the right problem.

Knowledge is heterogeneous.

Storage should reflect that.

---

# Core Principle

Store once.

Reference everywhere.

Never duplicate documentary knowledge unnecessarily.

---

# Storage Architecture

The framework consists of six primary storage systems.

```text
Graph Database

↓

Document Database

↓

Vector Database

↓

Object Storage

↓

Search Index

↓

Relational Database
```

---

# 1. Graph Database

Purpose

Store relationships.

Contains

- Entities
- Relationships
- Knowledge Graph
- Timeline Graph
- Story Graph
- Community Graph

Suitable Technologies

Neo4j

Memgraph

Amazon Neptune

ArangoDB

---

# Stored Objects

```yaml
Entities

Relationships

Events

Stories

Knowledge Objects

Organizations

Families

Places
```

---

# Example Query

```text
Find every fisherman connected to Diraz Harbour between 1965 and 1980.
```

---

# 2. Document Database

Purpose

Store rich documentary objects.

Contains

- Interview metadata
- Story objects
- Research tasks
- Publishing plans
- Production reports
- Analytics reports

Suitable Technologies

MongoDB

Couchbase

Firestore

---

# Example Object

```yaml
Interview

↓

Transcript

↓

Editorial Plan

↓

Research Tasks

↓

Publishing Strategy
```

---

# 3. Vector Database

Purpose

Semantic understanding.

Stores

- Transcript embeddings
- Image embeddings
- Audio embeddings
- Story embeddings
- Knowledge embeddings

Suitable Technologies

Qdrant

Weaviate

Milvus

Pinecone

---

# Example Query

```text
Find interviews similar to this fishing story.
```

---

# 4. Object Storage

Purpose

Binary files.

Stores

- Video
- Images
- Audio
- Documents
- Scans
- AI outputs
- Maps

Suitable Technologies

S3

Cloudflare R2

MinIO

Backblaze

---

# 5. Search Index

Purpose

Fast search.

Indexes

Everything searchable.

Suitable Technologies

OpenSearch

Elasticsearch

Meilisearch

---

Supports

Arabic

English

Dialect

Fuzzy Search

Phonetic Search

---

# 6. Relational Database

Purpose

System operations.

Stores

Users

Permissions

Projects

Workflow Status

Notifications

Audit Logs

---

# Unified Object IDs

Every database references

```yaml
UniversalObjectID
```

Never local IDs.

---

# Data Ownership

Every object has exactly one owner.

Example

Entity

↓

Graph Database

Story

↓

Document Database

Image

↓

Object Storage

Embedding

↓

Vector Database

Index

↓

Search Engine

---

# Synchronization

```text
Knowledge Object Updated

↓

Event Bus

↓

Graph Updated

↓

Search Updated

↓

Vectors Updated

↓

Analytics Updated
```

---

# Database Communication

Databases never communicate directly.

Everything passes through

```text
Knowledge Kernel

↓

Event Bus
```

---

# Search Strategy

The framework supports

Exact Search

Semantic Search

Relationship Search

Historical Search

Timeline Search

Lexicon Search

Archive Search

Community Search

---

# Backup Strategy

Daily Incremental

Weekly Full

Monthly Archive

Yearly Snapshot

Cold Storage

---

# Versioning

Every change creates

Object Version

Never overwrite.

---

# Archiving

Objects move through

```text
Active

↓

Historical

↓

Cold Archive

↓

Permanent Preservation
```

---

# Security

Every object tracks

Owner

Access Level

Visibility

License

Audit History

---

# Performance

Optimize for

Reads

Knowledge Traversal

Relationship Queries

Semantic Retrieval

Long-term Preservation

Not transaction throughput.

---

# Deliverables

The Database Specification defines

- Storage Architecture
- Ownership Model
- Synchronization
- Search Architecture
- Backup Strategy
- Versioning
- Archiving

---

# Architecture Decision 082

## Polyglot Persistence

IIF officially adopts multiple database technologies.

No database is forced to solve problems it was not designed for.

Each storage engine has a single responsibility.

---

# Architecture Decision 083

## Event Bus Synchronization

Every database update generates an event.

Example

```text
Entity Updated

↓

KnowledgeUpdatedEvent

↓

Search Index

↓

Vector Index

↓

Analytics

↓

Publishing

↓

Research
```

This guarantees consistency without tight coupling.

---

# Architecture Decision 084

## Single Knowledge Ownership

كل كائن معرفي له **مالك واحد فقط (Single Source of Truth)**.

مثلاً:

- الكيان (Entity) يملكه Graph Database.
- القصة (Story) يملكها Document Database.
- الصورة الأصلية يملكها Object Storage.
- التضمين (Embedding) يملكه Vector Database.

أما بقية الأنظمة فلا تنسخه، بل تشير إليه عبر **UniversalObjectID**.

وبذلك نتجنب تكرار البيانات، ونضمن أن أي تحديث يتم مرة واحدة فقط ثم ينتشر عبر النظام.

---

# ✦ Architecture Decision 085 (أعتبره مهمًا جدًا)

## Documentary Knowledge Lake

إلى جانب قواعد البيانات التشغيلية، أقترح إنشاء **Knowledge Lake**.

هذا ليس للاستخدام اليومي، بل لحفظ جميع البيانات الخام كما وصلت إلى النظام:

- التسجيلات الأصلية.
- النصوص غير المعدلة.
- نسخ التفريغ المختلفة.
- مخرجات نماذج الذكاء الاصطناعي.
- نتائج OCR.
- نتائج التعرف على الوجوه.
- نتائج استخراج الكيانات.
- نتائج استخراج المفردات.

لا يُعدل أي شيء داخل هذا المستودع.

وجوده يسمح بإعادة تحليل المواد مستقبلًا باستخدام نماذج ذكاء اصطناعي أحدث، دون فقدان البيانات الأصلية.

---

## ملاحظة استراتيجية

بعد هذه الوثيقة، أصبح لدينا:

- الفلسفة.
- المحركات.
- المواصفات.
- قاعدة البيانات.

أي أن **النواة المعمارية لـ IIF أصبحت مكتملة**.

وأرى أن المرحلة التالية يجب أن تنتقل من **Architecture** إلى **Implementation**، وتبدأ بوثائق مثل:

- `040_API_SPECIFICATION.md`
- `041_EVENT_BUS_SPECIFICATION.md`
- `042_WORKFLOW_ORCHESTRATION.md`
- `043_AI_AGENT_SPECIFICATION.md`
- `044_PROMPT_PROTOCOL_SPECIFICATION.md`

وهنا يبدأ تحويل IIF من تصميم نظري إلى نظام يمكن أن يبنيه فريق هندسي أو مجموعة من وكلاء الذكاء الاصطناعي خطوة بخطوة.

## Prompt:
7/8/2026, 5:21:35 PM

التالي

## Response:
7/8/2026, 5:21:43 PM

ممتاز.

الآن نبدأ أول وثيقة تنفيذية حقيقية.

بعد أن انتهينا من تصميم البيانات، يجب أن نحدد **كيف تتواصل جميع المحركات مع بعضها**.

وهنا نبدأ بـ API.

لكن لاحظ...

هذه ليست REST API فقط.

بل هي **واجهة النظام بالكامل**.

---

