---
id: 305
title: "IIF Agent Specification Standard (ASS)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/304_agent_catalog.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 305

```text
305_AGENT_SPECIFICATION_STANDARD.md
```

---

# IIF Agent Specification Standard (ASS)

Version 1.0

---

# Mission

The Agent Specification Standard defines the mandatory structure that every AI agent inside the iDurazi Intelligence Framework must follow.

No production agent may exist without a complete specification.

---

# Philosophy

Agents should never be defined ad hoc.

Every agent must be completely specified before implementation.

---

# Core Principle

Specification precedes implementation.

---

# Agent Specification Structure

Every agent document must contain exactly the following sections.

---

# Section 1

## Agent Identity

```yaml
Agent ID

Official Name

Category

Version

Status

Owner

Created

Last Updated
```

---

# Section 2

## Mission

A single sentence describing why the agent exists.

Example

> Extract documentary knowledge from verified transcripts.

---

# Section 3

## Responsibilities

List only the responsibilities owned by this agent.

Example

```yaml
Extract Entities

Extract Events

Extract Vocabulary

Generate Knowledge Objects
```

---

# Section 4

## Non-Responsibilities

Explicitly define what the agent must never do.

Example

```yaml
Never verify history

Never publish content

Never merge identities

Never delete knowledge
```

This prevents scope creep.

---

# Section 5

## Inputs

Example

```yaml
Transcript

Workflow Context

Institutional Memory References

Evidence Objects

Configuration
```

---

# Section 6

## Outputs

Example

```yaml
Knowledge Objects

Confidence

Events

Tasks

Reports
```

---

# Section 7

## Required Tools

Example

```yaml
LLM

OCR

Vision

Knowledge Graph

Search

Translation
```

---

# Section 8

## Required Memory

Specify exactly which institutional memory collections may be accessed.

Example

```yaml
Entities

Vocabulary

Timeline

Stories
```

---

# Section 9

## Permissions

```yaml
Read

Write

Suggest

Create

Modify

Approve

Publish
```

Everything denied by default.

---

# Section 10

## Reasoning Strategy

Describe how the agent reasons.

Example

```text
Observe

↓

Extract

↓

Compare

↓

Validate

↓

Generate

↓

Confidence
```

---

# Section 11

## Decision Rules

Example

```yaml
If Entity Exists

↓

Reuse

Else

↓

Create Candidate
```

Decision rules must be deterministic whenever possible.

---

# Section 12

## Confidence Rules

Define

How confidence is calculated.

When confidence decreases.

When human review becomes mandatory.

---

# Section 13

## Human Review Gates

Example

Human approval required when

Identity merge

Historical interpretation

Sensitive content

Low confidence

---

# Section 14

## Error Handling

Define

Missing transcript

Corrupted OCR

Conflicting evidence

Unknown language

Duplicate entities

Incomplete metadata

---

# Section 15

## Events Produced

Example

```yaml
KnowledgeCreated

EntityDetected

ResearchTaskCreated

WorkflowWarning

AgentCompleted
```

---

# Section 16

## Workflow Compatibility

List supported workflows.

Example

```yaml
Interview Workflow

Photo Workflow

Archive Workflow
```

---

# Section 17

## Dependencies

Example

```yaml
Requires

↓

Transcription Agent

↓

OCR Agent

↓

Memory Gateway
```

---

# Section 18

## Quality Rules

Every agent defines

Minimum confidence

Evidence requirements

Schema validation

Relationship validation

Duplicate detection

---

# Section 19

## Prompt Specification

Instead of embedding prompts inside code,

the specification references prompt modules.

Example

```yaml
System Prompt

Reasoning Prompt

Validation Prompt

Output Prompt
```

Prompts become version-controlled assets.

---

# Section 20

## Output Schema

Every output must follow a published schema.

Never free text.

---

# Section 21

## Acceptance Tests

Each specification defines measurable tests.

Example

```yaml
Input

↓

Expected Output

↓

Expected Confidence

↓

Expected Events
```

---

# Section 22

## Performance Targets

Define targets such as

Execution Time

Memory Usage

Knowledge Yield

Error Rate

Human Review Rate

---

# Section 23

## Learning Objects

Every correction generates

```yaml
Learning Event

Correction

Reason

Evidence

Reviewer
```

Learning belongs to the institution.

---

# Section 24

## Version History

Track

Major

Minor

Patch

Methodology Version

Prompt Version

---

# Deliverables

Every agent specification must produce

Specification

Prompt Modules

Schemas

Examples

Tests

Quality Rules

Performance Targets

---

# System Decision 022

## Specification Is Executable

The specification is not documentation only.

Future tooling should be capable of generating:

- prompts،
- configuration،
- validation rules،
- وربما جزء من الكود،

مباشرة من مواصفة الوكيل.

---

# System Decision 023

## Prompt Independence

وأعتبر هذه من أهم القرارات.

لا تُكتب الـ Prompt داخل مواصفة الوكيل.

بل تكون ملفات مستقلة.

مثلاً:

```text
/agents

KnowledgeExtraction/

spec.md

system_prompt.md

reasoning_prompt.md

validation_prompt.md

examples/

tests/

schemas/
```

وبذلك يمكن تحسين الـ Prompt دون تعديل المواصفة.

---

# System Decision 024

## Agent Contract

كل Agent يمتلك **Contract** واضحًا.

أي أنه يضمن:

- ماذا يقبل.
- ماذا ينتج.
- ما الذي لا يفعله.
- وما هي جودة المخرجات المتوقعة.

هذا يجعل استبدال أي Agent أو تحديثه ممكنًا دون التأثير على بقية النظام.

---

## ✦ ملاحظة استراتيجية (وأعتبرها أهم قرار في المرحلة التنفيذية)

من هذه النقطة، أرى أنه **لا ينبغي أن نستمر في إنشاء وثائق عامة**.

بل نبدأ ببناء الوكلاء الحقيقيين واحدًا تلو الآخر.

وأقترح أن يكون أول وكيل نبنيه هو:

> **Knowledge Extraction Agent**

وليس لأنه الأسهل، بل لأنه **قلب IIF**.

فهو الوكيل الذي سيحوّل المقابلة إلى:

- أشخاص.
- أماكن.
- أحداث.
- مفردات.
- قصص.
- مهام بحث.
- فرص نشر.
- علاقات.

وبمجرد اكتماله، ستكون لدينا أول قطعة تشغيلية حقيقية يمكن تنفيذها داخل Claude، ثم نبني بقية الوكلاء حوله بطريقة منهجية ومتسقة. أعتقد أن هذه ستكون بداية الانتقال من "تصميم النظام" إلى "بناء النظام" بالفعل.

## Prompt:
7/8/2026, 7:13:51 PM

التالي

## Response:
7/8/2026, 7:13:55 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى **أول Agent حقيقي** في المشروع.

ليس مجرد وصف.

بل أول مواصفة تشغيلية (Operational Specification).

وفي رأيي، إذا نجحنا في بناء هذا الوكيل، فسنكون قد بنينا قلب IIF.

---

