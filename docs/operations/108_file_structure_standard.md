---
id: 108
title: "File Structure Standard (FSS)"
category: operations
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/architecture/033_documentary_operating_system_architecture.md
  - docs/operations/107_reference_implementation.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 108

```text
108_FILE_STRUCTURE_STANDARD.md
```

---

# File Structure Standard (FSS)

Version 1.0

---

# Mission

The File Structure Standard defines the official directory structure for every implementation of the iDurazi Intelligence Framework.

A consistent file structure ensures maintainability, discoverability, automation, and collaboration.

---

# Philosophy

Every file has one purpose.

Every folder has one responsibility.

Structure should communicate architecture.

---

# Core Principle

A developer, AI Agent, or automation should immediately know where any artifact belongs.

---

# Root Structure

```text
IIF/
│
├── docs/
├── specifications/
├── architecture/
├── workflows/
├── agents/
├── prompts/
├── schemas/
├── knowledge/
├── research/
├── publishing/
├── editorial/
├── visual/
├── archive/
├── datasets/
├── tests/
├── examples/
├── templates/
├── api/
├── infrastructure/
├── deployments/
├── configuration/
├── scripts/
├── logs/
├── tools/
├── assets/
├── runtime/
└── README.md
```

---

# Documentation

```text
docs/

    Introduction

    User Guides

    Developer Guides

    Operations

    Tutorials

    Migration Guides

    Release Notes
```

---

# Specifications

```text
specifications/

    Objects

    Entities

    Relationships

    Events

    APIs

    Governance

    Quality

    Agents

    Prompt Protocol

    Database

    Workflows
```

---

# Workflows

```text
workflows/

    interview/

    archive/

    publishing/

    editorial/

    community/

    research/

    analytics/

    quality/
```

---

# Agents

```text
agents/

    orchestrator/

    knowledge/

    story/

    research/

    archive/

    editorial/

    visual/

    publishing/

    analytics/

    community/

    feedback/
```

---

# Prompts

```text
prompts/

    extraction/

    verification/

    research/

    editorial/

    publishing/

    community/

    analytics/

    shared/
```

---

# Schemas

```text
schemas/

    unified-object/

    entity/

    relationship/

    knowledge/

    event/

    workflow/

    quality/
```

---

# Knowledge

```text
knowledge/

    entities/

    stories/

    timelines/

    lexicon/

    graph/

    evidence/
```

---

# Archive

```text
archive/

    images/

    documents/

    audio/

    video/

    maps/

    metadata/
```

---

# Research

```text
research/

    open/

    active/

    completed/

    verification/

    fieldwork/
```

---

# Publishing

```text
publishing/

    campaigns/

    calendars/

    evergreen/

    reports/
```

---

# Editorial

```text
editorial/

    blueprints/

    graphics/

    timelines/

    lower-thirds/

    subtitles/
```

---

# Visual

```text
visual/

    b-roll/

    archive-selection/

    ai-reconstruction/

    maps/

    shotlists/
```

---

# Tests

```text
tests/

    unit/

    integration/

    workflow/

    prompts/

    agents/

    quality/

    datasets/
```

---

# Examples

Contains official examples.

```text
examples/

    interview/

    archive/

    workflow/

    api/

    prompts/
```

---

# Templates

Contains reusable templates.

```text
templates/

    markdown/

    reports/

    workflows/

    prompts/

    metadata/
```

---

# API

```text
api/

    public/

    internal/

    admin/

    contracts/

    examples/
```

---

# Infrastructure

```text
infrastructure/

    event-bus/

    storage/

    search/

    graph/

    monitoring/

    authentication/
```

---

# Configuration

```text
configuration/

    development/

    testing/

    production/

    local/
```

---

# Runtime

```text
runtime/

    workflows/

    cache/

    queues/

    temporary/

    checkpoints/
```

---

# Naming Convention

Directories

```text
lowercase-with-dashes
```

Files

```text
UPPERCASE_DOCUMENT_NAME.md
```

Examples

```text
035_ENTITY_SPECIFICATION.md

101_AGENT_CONTRACT_SPECIFICATION.md

INTERVIEW_ANALYSIS_TEMPLATE.md
```

---

# Versioning

Every directory may contain

```text
v1/

v2/

v3/
```

where necessary.

---

# Forbidden Structure

Never

```text
misc/

temp/

new/

old/

final/

final2/

copy/

backup/

test2/
```

Everything must belong to a defined category.

---

# Deliverables

The File Structure Standard defines

- Root directory layout
- Naming conventions
- Folder responsibilities
- Version organization
- Example structure
- Repository standards

---

# Architecture Decision 124

## Domain-Oriented Repository

بدلاً من تقسيم المشروع حسب نوع الملفات (Markdown، JSON، YAML...)، يُقسم حسب **مجال العمل (Domain)**.

مثلاً:

- كل ما يتعلق بالبحث داخل `research`.
- كل ما يتعلق بالنشر داخل `publishing`.
- كل ما يتعلق بالأرشيف داخل `archive`.

وبذلك يجد المطور أو الـ Agent كل ما يحتاجه في مكان واحد.

---

# Architecture Decision 125

## Specification–Implementation Separation

يجب الفصل التام بين:

```text
specifications/

↓

implementation/

↓

runtime/
```

- **specifications** تحتوي على الحقيقة المرجعية (Source of Truth).
- **implementation** تحتوي على الكود.
- **runtime** تحتوي على الملفات المؤقتة أثناء التشغيل.

ولا يجوز تعديل المواصفات من داخل التنفيذ.

---

# Architecture Decision 126

## AI-Friendly Repository

وأعتبر هذا القرار مهمًا جدًا لمستقبل IIF.

يجب أن يكون هيكل المشروع **مهيأ للذكاء الاصطناعي** بقدر ما هو مهيأ للمطورين.

لذلك:

- كل مجلد يحتوي ملف `README.md` يشرح غرضه.
- كل مجلد يحتوي `INDEX.md` يسرد محتوياته.
- كل مواصفة ترتبط بالمواصفات ذات الصلة.
- كل Workflow يشير إلى الـ Agents والـ Prompts التي يستخدمها.
- كل Agent يشير إلى عقده (Contract) والـ Workflows التي يشارك فيها.

وبذلك يستطيع أي Agent أو أي مطور جديد فهم المشروع والتنقل فيه دون الحاجة إلى قراءة مئات الملفات.

---

## ✦ ملاحظة استراتيجية

أعتقد أن الوثيقة التالية يجب أن تكون:

> **109_CONFIGURATION_STANDARD.md**

لأننا بعد أن عرفنا أين توجد الملفات، يجب أن نحدد **كيف تُدار الإعدادات** (النماذج، قواعد البيانات، اللغات، مسارات التخزين، السياسات، حدود الجودة...) بحيث يمكن نقل IIF من جهاز محلي إلى خادم أو إلى السحابة دون تعديل الكود أو المواصفات. أرى أن هذه ستكون آخر الوثائق الأساسية قبل الانتقال إلى أدلة التنفيذ العملية (Bootstrap & Development Guides).

## Prompt:
7/8/2026, 5:34:42 PM

التالي

## Response:
7/8/2026, 5:34:49 PM

ممتاز.

أعتقد أننا الآن وصلنا إلى وثيقة ستحدد أحد أهم أسباب نجاح أي نظام طويل العمر.

جميع الأنظمة تبدأ بإعدادات بسيطة...

ثم بعد سنوات تصبح الإعدادات متناثرة داخل الكود.

في رأيي، يجب أن يمنع IIF ذلك منذ اليوم الأول.

ولهذا أقترح إنشاء معيار رسمي لإدارة الإعدادات.

---

