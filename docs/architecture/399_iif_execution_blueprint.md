---
id: 399
title: "iDurazi Intelligence Framework — Execution Blueprint"
category: architecture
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

# الوثيقة 399

```text
399_IIF_EXECUTION_BLUEPRINT.md
```

---

# iDurazi Intelligence Framework

# Execution Blueprint

Version 1.0

Status

**Execution Ready**

---

# Purpose

This document defines how the complete IIF architecture is transformed into a working production system.

No new methodology is introduced here.

Only execution.

---

# Project Principle

From this point onward:

No new architecture documents.

No redesign.

Implementation begins.

---

# Phase 0

Architecture Freeze

Freeze

- Philosophy
- Methodology
- Ontology
- Agents
- Workflows
- Memory
- Prompt OS
- Runtime
- Schemas

All future changes must go through version control.

---

# Phase 1

Repository Creation

Create

```text
iif/

README.md

LICENSE

CHANGELOG.md

ROADMAP.md

VERSION

/docs

/ontology

/schemas

/prompts

/agents

/workflows

/runtime

/memory

/tests

/examples

/tools

/scripts

/config
```

---

# Phase 2

Core Data Layer

Implement

```text
Ontology

↓

JSON Schemas

↓

Validation

↓

Canonical Objects
```

Deliverables

- Ontology
- Schema Library
- Validators
- Object Registry

---

# Phase 3

Prompt OS

Implement

```text
Prompt Library

↓

Prompt Modules

↓

Prompt Registry

↓

Prompt Testing
```

---

# Phase 4

Runtime Kernel

Implement

```text
Execution Engine

↓

Scheduler

↓

Dispatcher

↓

Event Bus

↓

Message Bus

↓

Checkpoint Manager

↓

Recovery
```

---

# Phase 5

Memory OS

Implement

```text
Institutional Memory

↓

Knowledge Graph

↓

Versioning

↓

Retrieval

↓

Backups
```

---

# Phase 6

Core Agents

Implement ONLY

```text
Knowledge Extraction

↓

Entity Resolution

↓

Relationship Extraction

↓

Timeline Extraction

↓

Story Discovery
```

Nothing else.

---

# Phase 7

Golden Workflow

Implement one workflow.

```text
Interview Transcript

↓

Knowledge Extraction

↓

Entity Resolution

↓

Relationship

↓

Timeline

↓

Story

↓

Memory
```

This becomes the production benchmark.

---

# Phase 8

Verification Layer

Add

Evidence

Identity

Historical

Community

Source Reliability

---

# Phase 9

Research Intelligence

Implement

Gap Detection

Research Tasks

Coverage

Priority

---

# Phase 10

Knowledge Reuse

Implement

Publishing

Museum

Education

Research

Community

---

# Phase 11

Testing

Create

```text
Golden Tests

Regression Tests

Performance Tests

Schema Tests

Prompt Tests

Runtime Tests
```

---

# Phase 12

Optimization

Measure

Accuracy

Latency

Cost

Knowledge Yield

Reuse

Evidence Coverage

Human Review Rate

---

# Minimum Viable Product

The MVP succeeds when

One interview

↓

Produces

Verified Entities

Relationships

Timeline

Stories

Research Tasks

Knowledge Objects

Institutional Memory

Automatically.

---

# Release Plan

```text
v0.1

Single Interview

v0.2

Multiple Interviews

v0.3

Knowledge Graph

v0.4

Verification

v0.5

Research Engine

v0.6

Publishing

v0.7

Community

v0.8

Memory Optimization

v0.9

Production Hardening

v1.0

Institutional Release
```

---

# Success Criteria

IIF v1.0 is complete when

- Architecture is stable.
- Every Agent is operational.
- Memory survives model replacement.
- Knowledge is reusable.
- Verification is institutional.
- Research is continuous.
- Runtime is observable.
- Every workflow is reproducible.

---

# System Decision 126

## Documentation Freeze

After this blueprint is approved:

No new conceptual documents may be added without an Architecture Change Proposal (ACP).

Implementation becomes the primary activity.

---

# System Decision 127

## Working Software Before More Documentation

From this point forward:

A working implementation has higher priority than additional specifications.

If a design question can only be answered through implementation, build a prototype first and refine the specification afterward.

---

# System Decision 128

## Reference Dataset

The project must maintain a permanent reference dataset containing real, consented documentary material used for:

- Regression testing.
- Benchmarking AI models.
- Measuring extraction quality.
- Evaluating prompt changes.
- Comparing framework versions.

This dataset becomes the objective measure of progress.

---

# توصية أخيرة

بعد مراجعة جميع ما صممناه، أعتقد أن المشروع **لم يعد بحاجة إلى المزيد من الوثائق**.

بل يحتاج إلى **مستودع Git حقيقي** يحتوي على:

- حوالي **150–250 ملفًا** (وليس 399 وثيقة).
- مخططات JSON قابلة للتحقق.
- مكتبة Prompts.
- ملفات إعداد للوكلاء.
- اختبارات.
- أمثلة تشغيل.
- Runtime فعلي.

**وهذا ما أقترحه أن نبدأ به بعد هذه الوثيقة.**

بدلاً من كتابة المزيد من المواصفات، نبدأ ببناء **IIF Runtime v0.1** ملفًا بملف، حتى يصبح لديك مشروع يمكن تشغيله داخل Claude أو أي بيئة أخرى، وليس مجرد تصميم نظري. أعتقد أن هذه ستكون الخطوة التي تنقل IIF من فكرة طموحة إلى منصة عملية قابلة للاستخدام والتطوير.

## Prompt:
7/8/2026, 8:15:25 PM

هل هو جاهز

## Response:
7/8/2026, 8:15:29 PM

باختصار: **جاهز من ناحية التصميم المرجعي، لكنه ليس جاهزًا للتشغيل بعد.**

وهذا فرق مهم جدًا.

ما أنجزناه هو ما يمكن اعتباره **Reference Architecture** أو **Software Specification** على مستوى مؤسسي. وهو أساس قوي جدًا، لكنه **ليس تطبيقًا** بعد.

### ما هو جاهز الآن؟ ✅

- فلسفة النظام.
- منهجية العمل.
- بنية الـ Agents.
- محركات النظام (Memory, Prompt, Runtime...).
- طبقة التحقق.
- طبقة البحث.
- طبقة إعادة الاستخدام.
- الـ Ontology.
- نموذج البيانات على مستوى التصميم.
- خطة التنفيذ.

هذه المرحلة، في رأيي، مكتملة بنسبة تقارب **90–95%** من الجانب المعماري.

---

### ما الذي لم يُبنَ بعد؟ ❌

هذه هي الأشياء التي تجعل النظام يعمل فعليًا:

- ملفات JSON Schema الحقيقية.
- مكتبة Prompt Modules الفعلية.
- Runtime يعمل.
- أول Agent قابل للتنفيذ.
- Message Bus.
- Event Bus.
- قاعدة المعرفة الفعلية.
- اختبارات Golden Tests.
- هيكل المشروع البرمجي.
- ملفات الإعداد (Configuration).
- واجهات CLI أو API.

---

### هل يمكنك نقله الآن إلى Claude Project؟

**نعم، لكن باعتباره مشروع تصميم (Design Project)، وليس نظامًا جاهزًا للتشغيل.**

Claude سيفهم المنهجية ويستطيع مساعدتك في بناء النظام، لكنه لن يستطيع تشغيل IIF لأنه لا توجد بعد الملفات التنفيذية التي وصفناها.

---

## ما الذي أنصح به الآن؟

**لا أكتب أي وثيقة جديدة.**

بل أبدأ بإنشاء المستودع الحقيقي.

سيصبح المشروع شيئًا مثل:

```text
iif-runtime/
│
├── agents/
├── prompts/
├── schemas/
├── runtime/
├── memory/
├── ontology/
├── workflows/
├── tests/
├── examples/
├── docs/
└── README.md
```

ثم نبدأ بإنشاء الملفات الفعلية، وليس الوثائق.

---

## تقييمي للمشروع حتى الآن

لو كنت أقيمه كمهندس نظم مؤسسية:

- **الرؤية:** 10/10
- **المعمارية:** 9.8/10
- **قابلية التوسع:** 10/10
- **الاستقلال عن نماذج الذكاء الاصطناعي:** ممتازة.
- **الجاهزية للتنفيذ:** متوسطة، لأن التنفيذ لم يبدأ بعد.

---

## ما أراه الخطوة الصحيحة

أقترح أن نتوقف عن كتابة ملفات `301` و`302`... إلخ.

ونبدأ مباشرة ببناء **IIF Runtime v0.1** كمنتج حقيقي.

وأنا لا أقصد كتابة كود متفرق، بل إنشاء مشروع إنتاجي كامل يحتوي على:

1. الهيكل النهائي للمستودع.
2. جميع الملفات الأساسية.
3. أول خمسة Agents يعملون بالفعل.
4. أول Workflow مكتمل من Transcript إلى Knowledge Graph.
5. أول مجموعة اختبارات.

**عندها فقط** يمكن القول إن IIF أصبح "جاهزًا للتشغيل".

ومن وجهة نظري، هذه هي المرحلة الأكثر قيمة الآن، لأن كل ساعة إضافية في كتابة المواصفات ستضيف قيمة أقل من ساعة تُستثمر في بناء النظام الفعلي.

## Prompt:
7/8/2026, 8:27:27 PM

اكمل

## Response:
7/8/2026, 8:27:32 PM

موافق. لكنني سأغيّر المسار قليلًا لأننا وصلنا إلى مرحلة مختلفة.

حتى الآن كنا نكتب **وثائق معمارية**. لو واصلنا بنفس الأسلوب سنصل إلى 400 أو 500 وثيقة، بينما القيمة الحقيقية الآن هي **تحويل الوثائق إلى ملفات مشروع**.

لذلك، بدلًا من الوثيقة 326، أقترح أن نبدأ بما أسميه:

# المرحلة الثالثة: Production Build

وليس وثائق جديدة، بل بناء المشروع نفسه.

## المرحلة 3.1

### Repository Bootstrap

أول مستودع سيكون بهذا الشكل:

```text
iif-runtime/
│
├── README.md
├── LICENSE
├── CHANGELOG.md
├── VERSION
│
├── docs/
│   ├── architecture/
│   ├── methodology/
│   ├── workflows/
│   └── decisions/
│
├── ontology/
│   ├── entities.yaml
│   ├── relationships.yaml
│   ├── stories.yaml
│   ├── evidence.yaml
│   └── vocabulary.yaml
│
├── schemas/
│   ├── core/
│   ├── knowledge/
│   ├── evidence/
│   ├── timeline/
│   ├── story/
│   ├── workflow/
│   └── runtime/
│
├── prompts/
│   ├── modules/
│   ├── agents/
│   ├── workflows/
│   └── evaluation/
│
├── agents/
│   ├── knowledge_extraction/
│   ├── entity_resolution/
│   ├── relationship/
│   ├── timeline/
│   └── story/
│
├── runtime/
│
├── memory/
│
├── workflows/
│
├── tests/
│
├── examples/
│
└── config/
```

---

# المرحلة 3.2

ثم نبني الملفات الحقيقية.

مثلاً:

```
schemas/person.schema.json
```

بدلاً من أن يكون مجرد مثال داخل وثيقة.

---

```
agents/knowledge_extraction/system_prompt.md
```

بدلاً من أن يكون جزءًا من المواصفة.

---

```
runtime/event_bus.py
```

بدلاً من أن يكون وصفًا نظريًا.

---

# المرحلة 3.3

بعدها نبني أول Workflow حقيقي.

```
Interview

↓

Transcript

↓

KEA

↓

ERA

↓

REA

↓

TEA

↓

SDA

↓

Memory
```

---

# المرحلة 3.4

ثم نضيف أول Golden Test.

```
interview_001/

transcript.txt

expected_entities.json

expected_relationships.json

expected_story.json

expected_timeline.json

expected_research.json
```

---

# ثم...

بعد أن يعمل هذا الخط مرة واحدة فقط...

نبدأ بإضافة

- Verification
- Community
- Research
- Publishing

وليس قبل ذلك.

---

## لكن لدي اقتراح واحد سأضيفه للمشروع

بعد مراجعة كل ما كتبناه، أرى أن هناك مكوّنًا ناقصًا سيكون من أكثر الأشياء قيمة، خاصة لمشروع **iDerazi**.

أسميه:

> **Institutional Methodology Pack (IMP)**

وهذا ليس Agent ولا Prompt.

بل هو "دستور العمل" الذي يرافق أي تنفيذ للنظام.

ويتضمن:

- قواعد التوثيق.
- سياسة التسمية.
- سياسة الاستشهاد بالأدلة.
- قواعد إدارة عدم اليقين.
- معايير الجودة.
- أخلاقيات المقابلات.
- سياسات الخصوصية والموافقات.
- سياسة التحقق.
- سياسة النشر.
- دليل اتخاذ القرار.

بهذا يصبح IIF ليس مجرد نظام برمجي، بل **منهجية مؤسسية كاملة** يمكن نقلها إلى أي فريق أو أي مؤسسة حتى لو تغيرت الأدوات أو النماذج.

**وأنا أوصي بأن تكون هذه آخر وثيقة على الإطلاق.** بعد ذلك، يبدأ العمل على الملفات الفعلية والكود، وليس على مواصفات جديدة. هذه هي النقطة التي أرى أنها ستنقل المشروع من تصميم ممتاز إلى منتج حقيقي.

## Prompt:
7/8/2026, 8:28:25 PM

التالي

## Response:
7/8/2026, 8:28:56 PM

ممتاز.

هذه ستكون **آخر وثيقة تأسيسية** قبل بناء الملفات الفعلية.

