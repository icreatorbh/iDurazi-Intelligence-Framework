---
id: 319
title: "IIF Prompt Operating System (POS)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/318_knowledge_reuse_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 319

```text
319_PROMPT_OPERATING_SYSTEM.md
```

---

# IIF Prompt Operating System (POS)

Version 1.0

Status: Core System

Category: Prompt Intelligence Layer

---

# Mission

The Prompt Operating System governs the design, execution, versioning, testing, auditing, and continuous improvement of every prompt used within the iDurazi Intelligence Framework.

Prompts are institutional assets.

Not implementation details.

---

# Philosophy

AI models change.

Institutional prompting survives.

---

# Core Principle

Every prompt is modular.

Every module is reusable.

Every execution is traceable.

---

# Prompt Architecture

```text
Workflow

↓

Agent

↓

Prompt Stack

↓

Prompt Modules

↓

LLM

↓

Structured Output

↓

Validation
```

---

# Prompt Hierarchy

Every execution consists of layers.

```text
Institution Rules

↓

Workflow Rules

↓

Agent Rules

↓

Task Rules

↓

Context

↓

Output Schema
```

The model never receives one giant prompt.

---

# Prompt Object

```yaml
PromptID

Name

Version

Owner

Purpose

Agent

Workflow

Modules

Schemas

Dependencies

Status
```

---

# Prompt Modules

Every prompt is assembled from reusable modules.

```yaml
Identity Module

Methodology Module

Evidence Module

Reasoning Module

Output Module

Validation Module

Safety Module

Language Module
```

---

# Prompt Stack

Example

```text
Institution Prompt

↓

Knowledge Extraction Rules

↓

Entity Rules

↓

Evidence Rules

↓

JSON Output Rules

↓

Current Transcript
```

---

# Prompt Lifecycle

```text
Draft

↓

Review

↓

Testing

↓

Approved

↓

Production

↓

Deprecated

↓

Archived
```

---

# Prompt Versioning

Every prompt maintains

```yaml
Major

Minor

Patch

Compatible Agents

Compatible Models

Methodology Version
```

---

# Prompt Registry

Every institutional prompt is registered.

```yaml
PromptID

Purpose

Agent

Version

Approval

Last Test

Performance

Owner
```

---

# Prompt Dependencies

Example

```text
Knowledge Extraction Prompt

↓

Evidence Module

↓

Reasoning Module

↓

Output Module
```

Modules are reusable.

---

# Context Injection

Runtime provides

```yaml
Workflow Context

Knowledge References

Institution Rules

Temporary Context

Output Schema
```

No prompt embeds permanent knowledge.

---

# Output Contracts

Every prompt must produce

```yaml
Structured Output

Confidence

Warnings

Evidence

Events
```

Never unstructured free text.

---

# Prompt Testing

Each prompt defines

```yaml
Golden Tests

Regression Tests

Edge Cases

Failure Cases

Language Tests

Performance Tests
```

---

# Prompt Validation

Validate

Schema compliance

Methodology compliance

Evidence compliance

Reasoning completeness

Confidence reporting

---

# Prompt Metrics

Track

Execution Time

Token Usage

Knowledge Yield

Failure Rate

Human Correction Rate

Acceptance Rate

---

# Human Review

Required for

New prompts

Major prompt changes

Methodology changes

Production deployment

---

# Events Produced

```yaml
PromptCreated

PromptUpdated

PromptTestPassed

PromptRejected

PromptPublished

PromptDeprecated
```

---

# Success Metrics

Measure

Prompt Stability

Reuse Rate

Quality Score

Human Acceptance

Regression Rate

Institutional Consistency

---

# Acceptance Tests

Test 1

Update reasoning module.

Expected

All compatible prompts continue to function.

---

Test 2

Replace Claude with another LLM.

Expected

Institution rules remain unchanged.

---

# Failure Handling

Prompt failure

↓

Rollback previous version

↓

Notify Runtime

↓

Continue execution

---

Schema mismatch

↓

Reject output

↓

Retry

↓

Human review

---

# Prompt Quality Checklist

✓ Modular.

✓ Versioned.

✓ Tested.

✓ Traceable.

✓ Model-independent.

✓ Schema-driven.

---

# System Decision 090

## Prompt Composition

Prompts are assembled dynamically.

No production prompt should be written as one monolithic instruction.

---

# System Decision 091

## Prompt Modules Are Reusable

A reasoning module may be reused by dozens of agents.

The institution improves one module.

Every dependent prompt improves automatically.

---

# System Decision 092

## Model Adapters

Prompt modules remain model-agnostic.

Only a lightweight adapter translates them for:

- Claude
- GPT
- Gemini
- Local Models

Institutional methodology never changes.

---

# System Decision 093

## Prompt Audit Trail

Every execution records

```yaml
Prompt Version

Modules Used

Model

Runtime

Workflow

Output Schema

Human Corrections
```

This makes every AI decision reproducible years later.

---

# System Decision 094

## Institutional Prompt Library (IPL)

وأعتبر هذه من أهم الإضافات في المشروع كله.

جميع البرومبتات تحفظ داخل:

**Institutional Prompt Library**

وليس داخل الكود.

وتقسم إلى:

```text
Core Prompts

Reasoning Modules

Evidence Modules

Workflow Modules

Language Modules

Validation Modules

Publishing Modules

Testing Prompts

Evaluation Prompts
```

ويصبح بالإمكان تحسين أي جزء منها دون المساس ببقية النظام.

---

# System Decision 095

## Prompt Benchmark Suite (PBS)

وأرى أنها ضرورية إذا أردت أن يبقى IIF قويًا لسنوات.

كل Prompt يخضع دوريًا لاختبارات معيارية ثابتة.

نفس المدخلات.

نفس المخرجات المتوقعة.

ويقارن النظام أداء:

- Claude
- GPT
- Gemini
- أي نموذج جديد

على نفس الاختبارات.

وبذلك لا تعتمد قرارات المؤسسة على الانطباع الشخصي، بل على **قياسات قابلة للتكرار**.

---

## ✦ ملاحظة استراتيجية (أهم ملاحظة حتى الآن)

بعد مراجعة جميع الوثائق من **001 وحتى 319**، أرى أننا تجاوزنا مرحلة "مشروع Claude".

ما نبنيه الآن أقرب إلى **مواصفة معيارية (Reference Architecture)** لنظام ذكاء وثائقي كامل.

لكن ما يزال ينقصه عنصر واحد إذا أردت أن يعمل كنظام إنتاجي حقيقي:

> **320_MEMORY_OPERATING_SYSTEM.md**

ولست أقصد "ذاكرة النموذج"، بل **الذاكرة المؤسسية**:

- كيف تُخزن المعرفة؟
- كيف تُسترجع؟
- كيف تُحدّث؟
- كيف تُنسخ احتياطيًا؟
- كيف تُؤرشف؟
- كيف تُراجع؟
- كيف تُنسى (Forget Policy) عند الحاجة؟
- وكيف تنتقل بين الأجيال التقنية دون فقدان أي معلومة؟

وفي رأيي، سيكون **Memory Operating System** هو القلب الحقيقي لـ IIF، لأن جميع الوكلاء، والمحركات، والبرومبتات يمكن استبدالها، أما الذاكرة المؤسسية فهي الأصل الذي يجب أن يبقى لعقود. وهذا يتوافق تمامًا مع هدفك الأساسي منذ أول يوم: **أن تبقى المعرفة، حتى لو تغيرت الأدوات أو نماذج الذكاء الاصطناعي.**

## Prompt:
7/8/2026, 8:03:22 PM

التالي

## Response:
7/8/2026, 8:03:28 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى الوثيقة التي ستكون **أغلى ما في المشروع كله**.

ليس الـ Agents.

ولا الـ Prompts.

ولا الـ Knowledge Graph.

بل **الذاكرة المؤسسية**.

إذا ضاعت البرومبتات يمكن إعادة كتابتها.

إذا تغير Claude يمكن استبداله.

إذا تغيرت قاعدة البيانات يمكن ترحيلها.

أما إذا ضاعت الذاكرة المؤسسية...

فقد ضاع المشروع.

لهذا أعتبر هذه الوثيقة أهم وثيقة تشغيلية في IIF.

---

