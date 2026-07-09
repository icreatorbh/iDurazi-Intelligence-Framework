---
id: 004
title: "Output Standard Specification"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 004

```text
004_OUTPUT_STANDARD.md
```

---

# Output Standard Specification

Version 1.0

---

# Philosophy

The framework never produces "answers."

The framework produces **structured intelligence**.

Every output must be:

- Structured
- Reusable
- Expandable
- Searchable
- Traceable
- Auditable

The purpose is not to impress the reader.

The purpose is to build institutional knowledge.

---

# Universal Output Structure

أي Engine داخل النظام يجب أن ينتج نفس البنية الأساسية.

```text
Metadata

↓

Executive Summary

↓

Detailed Analysis

↓

Extracted Knowledge

↓

Recommendations

↓

Tasks

↓

Assets

↓

Validation

↓

Appendices
```

لا يسمح لأي Module بتغيير هذا الترتيب إلا إذا كانت هناك ضرورة موثقة.

---

# Output Metadata

كل تقرير يبدأ دائمًا بـ:

```yaml
Framework Version:
Module:
Execution Date:
Program:
Episode:
Guest:
Source File:
Transcript Version:
Language:
Analyst:
Model:
Confidence Score:
Execution Time:
```

---

# Executive Summary

الملخص التنفيذي لا يزيد عن صفحة واحدة.

ويجيب على أربعة أسئلة فقط:

1. ماذا تتحدث الحلقة؟
2. لماذا هي مهمة؟
3. ما أهم النتائج؟
4. ما الأولويات التنفيذية؟

---

# Analysis Levels

كل معلومة تصنف إلى مستوى.

### Level 0

Raw Data

كما وردت في المقابلة.

---

### Level 1

Observation

وصف مباشر.

---

### Level 2

Extracted Knowledge

معلومة منظمة.

---

### Level 3

Relationship

ربط بين المعلومات.

---

### Level 4

Insight

استنتاج مبني على الأدلة.

---

### Level 5

Recommendation

اقتراح عملي.

---

### Level 6

Production Task

مهمة تنفيذية.

---

### Level 7

Long-term Memory

تضاف إلى قاعدة المعرفة.

---

# Confidence Standard

لا يوجد نص بدون درجة ثقة.

```text
★★★★★

Verified
```

```text
★★★★☆

Highly Likely
```

```text
★★★☆☆

Likely
```

```text
★★☆☆☆

Weak Evidence
```

```text
★☆☆☆☆

Requires Verification
```

---

# Recommendation Format

كل توصية تكتب بنفس الشكل.

```text
Recommendation ID

Priority

Reason

Evidence

Estimated Impact

Required Assets

Dependencies

Execution Difficulty

Estimated Time
```

---

# Task Format

كل مهمة يجب أن تحتوي على:

```text
Task

Owner

Priority

Deadline

Dependencies

Inputs

Outputs

Validation Criteria
```

---

# Asset Format

أي أصل إعلامي يقترحه النظام يجب أن يحتوي على:

```text
Asset Type

Title

Purpose

Target Platform

Related Story

Related Entities

Required Images

Required Video

Required Audio

Estimated Production Time

Priority
```

---

# Citation Standard

هذه من أهم القواعد.

**لا يسمح بذكر معلومة بدون مرجع داخلي.**

كل استنتاج يجب أن يحتوي على:

```text
Interview

↓

Timestamp

↓

Speaker

↓

Evidence Type
```

مثال:

```text
Interview:
Episode 07

Timestamp:
14:32

Speaker:
Guest

Evidence:
Direct Statement
```

---

# Unknown Handling Standard

إذا لم يعرف النظام شيئًا...

لا يخترع.

يكتب فقط:

```text
Status:

Unknown
```

أو

```text
Requires Verification
```

ثم يقترح:

- أين نتحقق؟
- من يمكن سؤاله؟
- هل توجد وثيقة محتملة؟
- هل يحتاج مقابلة متابعة؟

---

# Executive Priority Matrix

كل تقرير ينتهي بهذا الجدول.

| Priority | Action | Why | Owner |
|----------|--------|-----|-------|
| High | ... | ... | ... |
| Medium | ... | ... | ... |
| Low | ... | ... | ... |

---

# Naming Convention

كل شيء في النظام يجب أن يحمل معرفًا ثابتًا.

مثلاً:

```text
INT-2026-0007
```

Interview

---

```text
PER-00124
```

Person

---

```text
PLA-00032
```

Place

---

```text
STR-00051
```

Story

---

```text
QOT-00091
```

Quote

---

```text
IMG-00451
```

Image Request

---

```text
REEL-00012
```

Reel Opportunity

---

# Failure Report

إذا فشل أي Engine.

لا يتوقف بصمت.

بل يخرج تقريرًا:

```text
Failure

Reason

Missing Inputs

Suggested Fix

Retry Possible

Confidence
```

---

# Final Output Rule

كل تقرير يجب أن يكون قابلًا لأن:

- يقرأه الباحث.
- يستخدمه المونتير.
- يعتمد عليه المصمم.
- يبني عليه مدير المحتوى.
- يراجعه المؤرخ.
- يضيفه مسؤول الأرشيف.

أي أن التقرير الواحد يخدم جميع أعضاء الفريق.

---

# Architecture Decision 003

وأعتقد أننا وصلنا الآن إلى نقطة ستغيّر المشروع.

**لا أريد أن يكون IIF مجرد "يحلل المقابلات".**

أريد أن يكون **Event-Driven Intelligence System**.

أي أن كل معلومة جديدة (شخص، مكان، حدث، صورة، وثيقة...) تُعتبر "حدثًا" داخل النظام، ويمكن أن تُطلق سلسلة من المهام تلقائيًا.

مثلاً:

> ذُكر اسم شخص لأول مرة.

فتُنشأ تلقائيًا:
- بطاقة شخصية.
- مهمة بحث.
- طلب صور.
- صفحة في قاعدة المعرفة.
- فرصة لمقابلة مستقبلية.
- قائمة محتوى محتمل.

بهذا لا يصبح النظام مجرد محلل، بل **محرك سير عمل (Workflow Engine)** يتفاعل مع المعرفة ويحوّلها إلى أعمال قابلة للتنفيذ. وهذا، في رأيي، هو ما سيجعل IIF مختلفًا عن أي برومبت أو دليل عمل تقليدي.

## Prompt:
7/8/2026, 4:37:06 PM

التالي

## Response:
7/8/2026, 4:37:15 PM

ممتاز.

الآن سنكتب أول وثيقة لا تتحدث عن "النظام"، بل عن **طريقة تفكير النظام**.

وأعتقد أنها ستكون الوثيقة التي تجعل IIF مختلفًا عن أي Framework آخر.

---

