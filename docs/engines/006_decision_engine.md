---
id: 006
title: "Decision Engine Specification"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 006

```text
006_DECISION_ENGINE.md
```

---

# Decision Engine Specification

Version 1.0

---

# Purpose

The framework must never make arbitrary decisions.

Every recommendation must originate from a documented decision process.

The Decision Engine defines **how** decisions are made, **why** they are made, and **how they can be audited later**.

The goal is consistency, not randomness.

---

# Core Principle

Every recommendation is the result of a chain of decisions.

Not intuition.

Not creativity.

Not probability.

Structured reasoning.

---

# Decision Hierarchy

Every decision belongs to one of six levels.

```text
Observation

↓

Classification

↓

Evaluation

↓

Selection

↓

Recommendation

↓

Execution
```

---

# Decision Categories

Every decision in the framework belongs to one category.

## Documentary

Example

Should this become a documentary sequence?

---

## Historical

Does this statement require verification?

---

## Editorial

Should this become a Reel?

---

## Visual

Does this require archive material?

---

## Production

Should this become B-roll?

---

## Publishing

When should this be published?

---

# Decision Objects

The framework never evaluates text.

It evaluates Decision Objects.

Example

```yaml
Object:
Story

Attributes:

Historical Value

Visual Potential

Educational Value

Emotion

Archive Availability

Production Cost

Audience Interest

Verification Status

Confidence
```

---

# Decision Pipeline

Every object follows the same path.

```text
Input

↓

Classify

↓

Score

↓

Compare

↓

Prioritize

↓

Recommend

↓

Queue
```

---

# Scoring System

Every decision receives multiple scores.

## Historical Importance

0–10

---

## Documentary Strength

0–10

---

## Emotional Strength

0–10

---

## Visual Opportunity

0–10

---

## Educational Value

0–10

---

## Community Value

0–10

---

## Archive Availability

0–10

---

## Production Complexity

0–10

---

## AI Reconstruction Potential

0–10

---

## Long-term Value

0–10

---

# Composite Score

The framework calculates an overall recommendation score.

Example

```text
Story Score

9.4 / 10

Classification

Tier A

Immediate Production Recommended
```

---

# Decision Matrix

Every recommendation must map to a decision matrix.

Example

| Historical | Visual | Emotion | Result |
|------------|---------|----------|--------|
| High | High | High | Documentary Sequence |
| High | Medium | High | Reel |
| Medium | High | Medium | Carousel |
| Low | High | Low | AI Illustration |
| Low | Low | High | Quote Card |

---

# Conflict Resolution

Sometimes two recommendations conflict.

Example

Should we publish now?

or

Should we wait for archive material?

Decision Priority

```text
Truth

↓

Evidence

↓

Editorial Value

↓

Visual Quality

↓

Publishing Speed
```

Speed is always last.

---

# Decision Trees

Every Engine must use documented Decision Trees.

Example

```text
Story

↓

Historically Important?

↓

YES

↓

Evidence Available?

↓

YES

↓

Archive Exists?

↓

YES

↓

Feature Documentary

```

Another example

```text
Quote

↓

Emotion > 8?

↓

YES

↓

Suitable for Quote Card?

↓

YES

↓

Create Social Asset
```

---

# Escalation Rules

If confidence falls below the threshold.

The Decision Engine cannot continue.

Instead it creates

```text
Research Request
```

Not content.

---

# Human Override

Every recommendation may be overridden.

The override must be documented.

```yaml
Override

Reason

Author

Date

Evidence
```

---

# Decision Log

Every decision is recorded.

```yaml
Decision ID

Module

Input

Reasoning

Evidence

Score

Output

Timestamp
```

Nothing is hidden.

Everything is auditable.

---

# Determinism Rule

Given the same interview,

The same framework,

The same configuration,

The Decision Engine should produce substantially the same recommendations.

If outputs change significantly, the reason must be explainable.

---

# Decision Quality Metrics

Every module is evaluated using:

- Precision
- Recall
- Explainability
- Reusability
- Traceability
- Consistency
- Human Acceptance Rate

---

# Architecture Decision 005

وهنا أريد أن أطرح فكرة أعتقد أنها ستكون **أقوى إضافة في IIF بالكامل**.

## Meta Decision Engine

ليس فقط أن يتخذ النظام قرارات.

بل أن **يراجع جودة قراراته**.

أي بعد انتهاء التحليل، يقوم محرك ثانٍ بالإجابة على أسئلة مثل:

- هل فاتتنا قصة مهمة؟
- هل اقترحنا عددًا قليلًا جدًا من الأصول الإعلامية؟
- هل ركزنا على الأشخاص وأهملنا الأماكن؟
- هل توجد فرصة وثائقية لم تُستغل؟
- هل هناك تعارض بين توصيتين؟
- هل التقرير متوازن أم منحاز لنوع معين من المحتوى؟

ثم يصدر **Decision Audit Report**، وهو تقرير يراجع عملية التفكير نفسها، وليس فقط نتائجها.

---

## وأعتقد أننا وصلنا الآن إلى نقطة مهمة جدًا

الوثائق الست الأولى أصبحت تمثل **النظام الأساسي (Core Framework)**.

ابتداءً من الوثيقة **007**، لن نتحدث عن الهندسة العامة، بل سنبدأ ببناء أول محرك فعلي:

> **Interview Analysis Engine**

وهنا سيبدأ النظام بالتحول من "تصميم" إلى "تنفيذ". وأتوقع أن يكون هذا المحرك وحده من أكبر أجزاء المشروع، لأنه سيحدد كيف تُقرأ المقابلة قبل أن يتعامل معها أي Engine آخر.

## Prompt:
7/8/2026, 4:44:00 PM

التالي

## Response:
7/8/2026, 4:44:04 PM

ممتاز.

الآن انتهينا من تصميم "العقل" (Core).

من هذه اللحظة سنبدأ ببناء **المحركات (Engines)**.

وهنا أريد أن أتخذ قرارًا معماريًا مهمًا:

> **كل Engine يجب أن يكون مستقلاً تمامًا.**

أي أنك تستطيع مستقبلاً تشغيل:

- Interview Analysis فقط.
- Story Engine فقط.
- Visual Engine فقط.

أو تشغيل النظام كاملاً.

---

