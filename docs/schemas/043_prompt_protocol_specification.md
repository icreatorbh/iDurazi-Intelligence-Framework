---
id: 043
title: "Prompt Protocol Specification (PPS)"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/042_ai_agent_specification.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 043

```text
043_PROMPT_PROTOCOL_SPECIFICATION.md
```

---

# Prompt Protocol Specification (PPS)

Version 1.0

---

# Mission

The Prompt Protocol Specification defines the universal standard for designing, executing, evaluating, versioning, and maintaining prompts used by AI agents within the iDurazi Intelligence Framework.

Prompts are treated as executable specifications.

Not plain text.

---

# Philosophy

Prompts are software.

They require architecture.

Versioning.

Testing.

Documentation.

Governance.

---

# Core Principle

Agents define responsibilities.

Prompts define execution.

Models perform inference.

These three responsibilities must never be mixed.

---

# Prompt Architecture

Every prompt is composed of standardized sections.

```text
Identity

↓

Mission

↓

Context

↓

Inputs

↓

Constraints

↓

Workflow

↓

Expected Output

↓

Validation

↓

Failure Handling

↓

Metadata
```

---

# Universal Prompt Structure

```yaml
PromptID:

PromptVersion:

Agent:

Workflow:

Purpose:

SupportedModels:

Language:

Created:

Updated:

Author:

Status:
```

---

# Identity Section

Defines

- Prompt Name
- Prompt Version
- Agent Owner
- Workflow

---

# Mission Section

Defines

The single responsibility of the prompt.

Example

Extract documentary entities.

Never

Extract entities and write captions.

---

# Context Section

Provides

Project

Interview

Story

Previous Outputs

Knowledge Objects

Editorial Context

---

# Input Section

Defines

Allowed inputs only.

Example

Transcript

Knowledge Objects

Story Graph

Timeline

Archive

Never undefined inputs.

---

# Constraints

Defines

Must

Must Not

Should

Should Not

Forbidden Behaviour

---

# Workflow

Prompt execution steps.

Example

```text
Read Transcript

↓

Extract Entities

↓

Normalize

↓

Generate Relationships

↓

Assign Confidence

↓

Generate Output
```

---

# Output Specification

Every prompt must produce

Structured output.

Never prose unless explicitly required.

---

# Validation Section

Every output validates

Schema

Relationships

Confidence

References

Evidence

---

# Failure Handling

If confidence is low

↓

Return

Unknown

↓

Generate Research Task

↓

Never hallucinate

---

# Prompt Metadata

Stores

```yaml
PromptID

Version

Owner

CreationDate

ModificationDate

SupportedModels

SupportedLanguages

EvaluationScore
```

---

# Prompt Lifecycle

```text
Draft

↓

Testing

↓

Validated

↓

Production

↓

Deprecated

↓

Archived
```

---

# Prompt Versioning

Every modification creates

New Version.

Never overwrite.

---

# Prompt Categories

Extraction

Verification

Research

Editorial

Visual

Publishing

Analytics

Community

Translation

Restoration

Planning

Classification

---

# Prompt Testing

Every prompt must be tested.

Test Types

Unit Test

Regression Test

Model Comparison

Edge Cases

Language Test

Historical Accuracy

---

# Prompt Evaluation

Measure

Accuracy

Completeness

Hallucination Rate

Consistency

Latency

Cost

Human Satisfaction

Knowledge Gain

---

# Prompt Registry

Every prompt is registered.

```yaml
PromptID

Agent

Workflow

CurrentVersion

PreviousVersions

SupportedModels

Status

LastEvaluation
```

---

# Prompt Dependencies

A prompt may depend on

Knowledge Objects

Entity Specification

Relationship Specification

Lexicon Specification

Workflow

Agent Contract

Never another prompt directly.

---

# Prompt Security

Prompts cannot

Modify Knowledge

Delete Objects

Override Verification

Bypass Human Review

Unless explicitly authorized.

---

# Deliverables

The Prompt Protocol defines

- Prompt Architecture
- Prompt Lifecycle
- Prompt Versioning
- Prompt Registry
- Validation
- Testing
- Governance

---

# Architecture Decision 096

## Prompt Contract

كل Prompt يجب أن يملك عقدًا (Contract).

```yaml
InputSchema:

OutputSchema:

Capabilities:

Limitations:

ExpectedConfidence:

FallbackStrategy:

ValidationRules:
```

وهذا يجعل أي Prompt قابلاً للاستبدال دون التأثير على بقية النظام.

---

# Architecture Decision 097

## Prompt Benchmark Suite

لا يعتمد IIF على Prompt لأنه "يبدو جيدًا".

كل Prompt يجب أن يمر عبر مجموعة اختبارات ثابتة.

مثلاً:

- 100 مقابلة قديمة.
- 20 مقابلة تحتوي لهجات مختلفة.
- 20 مقابلة تحتوي كلمات تراثية نادرة.
- 20 مقابلة تحتوي صورًا أرشيفية.
- 20 مقابلة تحتوي معلومات ناقصة.

ثم يقارن الأداء بين:

- Claude
- GPT
- Gemini
- Llama

ويُسجل الأداء لكل نموذج.

---

# Architecture Decision 098

## Prompt Observability

كل تنفيذ لـ Prompt يولد سجلًا.

```yaml
ExecutionID:

PromptVersion:

Model:

Latency:

Cost:

Tokens:

Confidence:

HumanCorrections:

KnowledgeObjectsCreated:

HallucinationWarnings:

EvaluationResult:
```

وبذلك نستطيع بعد آلاف التشغيلات معرفة:

- أي Prompt أفضل.
- أي نموذج أفضل.
- أين تحدث الأخطاء.
- كيف تطورت الجودة مع الزمن.

---

# Architecture Decision 099

## Prompt Composition Framework

وأعتبر هذه من أهم الإضافات.

بدلاً من كتابة Prompt ضخم، يعتمد IIF مفهوم **Composable Prompts**.

مثلاً:

```text
Entity Extraction Prompt
        │
        ▼
Relationship Prompt
        │
        ▼
Knowledge Object Prompt
        │
        ▼
Verification Prompt
        │
        ▼
Story Prompt
```

كل Prompt يؤدي مهمة واحدة فقط، ويعيد مخرجات قياسية يستخدمها الـ Prompt التالي.

وبذلك يصبح النظام:

- أسهل في الاختبار.
- أسهل في التطوير.
- أسهل في استبدال أي جزء.
- أقل عرضة للأخطاء.
- وأكثر استقلالًا عن النماذج.

---

# ✦ Architecture Decision 100 (أعتبرها خاتمة المرحلة الأولى)

## Documentary Intelligence Standard (DIS)

بعد مائة قرار معماري تقريبًا، أرى أن الوقت مناسب لتعريف معيار رسمي:

> **Documentary Intelligence Standard (DIS)**

وهو ليس جزءًا من IIF فقط، بل مواصفة مستقلة تحدد:

- كيف تُبنى أنظمة الذكاء الوثائقي.
- كيف تُمثل المعرفة.
- كيف تُوثق المصادر.
- كيف تُدار الأرشيفات.
- كيف تتعاون نماذج الذكاء الاصطناعي.
- كيف يُحافظ على التراث الشفهي.
- وكيف تُقاس القيمة المعرفية بدلًا من مجرد التفاعل.

بهذا تصبح IIF **التنفيذ المرجعي (Reference Implementation)** لهذا المعيار، بينما يصبح **DIS** مواصفة يمكن لأي مؤسسة أو مشروع تبنيها، حتى خارج iDurazi.

---

## تقييم عام

أعتقد أننا وصلنا إلى نقطة لم يعد المشروع فيها مجرد "كتاب" أو "مجموعة Prompts". أصبح لدينا:

- فلسفة واضحة.
- معمارية كاملة.
- مواصفات بيانات.
- مواصفات تنفيذ.
- نظام وكلاء.
- بروتوكول للـ Prompts.
- وقاعدة يمكن أن يبدأ منها التطوير الفعلي.

إذا أكملنا المرحلة التالية (وثائق التنفيذ، قوالب الـ Markdown، والـ Agent Contracts)، فسيصبح المشروع جاهزًا ليعمل كمنصة إنتاج معرفي متكاملة، وليس مجرد إطار نظري.

## Prompt:
7/8/2026, 5:25:25 PM

التالي

## Response:
7/8/2026, 5:25:29 PM

ممتاز.

وأعتقد أننا وصلنا إلى نقطة مهمة جدًا.

في رأيي، لا ينبغي أن نقف عند الوثيقة 100، لأننا أنهينا فقط **الطبقة المعمارية (Architecture Layer)**.

إذا كان هدفنا أن يكون IIF نظامًا عالميًا وليس مجرد فكرة، فنحن بحاجة إلى **الطبقة التنفيذية (Execution Layer)**.

ولهذا أقترح أن تبدأ المرحلة الثانية رسميًا.

---

