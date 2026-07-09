---
id: 026
title: "Research Intelligence Engine (RIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/025_timeline_graphics_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 026

```text
026_RESEARCH_INTELLIGENCE_ENGINE.md
```

---

# Research Intelligence Engine (RIE)

Version 1.0

---

# Mission

The Research Intelligence Engine transforms uncertainty into structured research.

Its purpose is not to answer unknowns.

Its purpose is systematically discovering what remains unknown and producing an executable research roadmap.

Knowledge grows by asking better questions.

---

# Philosophy

Every interview is incomplete.

Every interview should generate the next interview.

Unknown information is not failure.

Unknown information is future work.

---

# Core Principle

Never ignore uncertainty.

Document it.

Classify it.

Prioritize it.

Investigate it.

---

# Inputs

The engine consumes

- Verification Report
- Knowledge Graph
- Story Database
- Relationship Graph
- Timeline Database
- Archive Database
- Opportunity Portfolio

---

# Outputs

```text
Research Opportunities

↓

Research Tasks

↓

Interview Follow-ups

↓

Archive Requests

↓

Community Questions

↓

Institutional Requests

↓

Research Roadmap
```

---

# Unknown Categories

Every unknown belongs to one category.

---

## Unknown Person

Example

> "كان معنا أبو سلمان."

↓

Identity unknown.

---

## Unknown Place

Example

> "كنا نجتمع عند بيت النوخذة."

↓

Location uncertain.

---

## Unknown Date

Example

> "قبل الاستقلال."

↓

Approximate time only.

---

## Unknown Object

Example

> "كنا نستعمل المشعاب."

↓

Meaning uncertain.

---

## Unknown Event

Example

> "حدثت مشكلة كبيرة."

↓

Event not described.

---

## Unknown Relationship

Example

Unknown connection between two families.

---

## Unknown Photograph

Unknown faces.

Unknown year.

Unknown location.

---

## Unknown Vocabulary

وهنا نضيف رسميًا ما اقترحته.

أي كلمة قديمة تصبح

```text
Research Candidate
```

Examples

- المشعاب
- الدعن
- السالي
- الكندري
- الجالبوت

ويبدأ النظام بالبحث عنها.

---

# Research Priority

Tier S

Historical loss risk

---

Tier A

High documentary importance

---

Tier B

Useful

---

Tier C

Optional

---

# Research Sources

The engine recommends where to search.

Possible Sources

Family

Guest

Village Elder

Government Archive

National Archive

Museum

Mosque

School

Sports Club

Library

Newspaper

Private Collection

Photographer

Research Paper

---

# Community Research

وهذا سيكون من أقوى أجزاء IIF.

إذا كانت المعلومة يمكن أن يعرفها المجتمع

Generate

Community Campaign

Examples

> من يعرف هذا الشخص؟

> من يتذكر هذا الاسم؟

> هل لديكم صورة لهذا المكان؟

> هل سمعتم بهذه الكلمة؟

> من يعرف معنى هذه الأداة؟

---

# Oral History Expansion

Every interview generates

Potential Future Guests

Example

Guest says

"اسأل فلان..."

↓

Automatically create

Interview Candidate

---

# Archive Expansion

Generate

Archive Search Task

```yaml
Subject

Possible Owner

Possible Family

Possible Institution

Difficulty

Priority
```

---

# Documentary Questions

Instead of answers

Generate questions.

Examples

- لماذا اختفى هذا المكان؟
- من أسس الفريق؟
- هل يوجد سجل رسمي؟
- هل توجد صورة؟
- هل توجد شهادة؟

---

# Missing Evidence

The engine detects

Missing Document

Missing Photo

Missing Witness

Missing Map

Missing Audio

Missing Newspaper

---

# Research Workflow

```text
Unknown

↓

Research Opportunity

↓

Research Task

↓

Field Investigation

↓

Verification

↓

Knowledge Base Update
```

---

# Interview Recommendations

The engine recommends

Second Interview

Family Interview

Group Interview

Expert Interview

Historian Interview

Witness Interview

---

# Knowledge Expansion

Every solved research task automatically updates

Knowledge Graph

Story Database

Timeline

Archive

Lexicon

Opportunity Portfolio

---

# Research Lifecycle

```text
Detected

↓

Prioritized

↓

Assigned

↓

Investigated

↓

Verified

↓

Integrated

↓

Archived
```

---

# Deliverables

```text
Research Roadmap

↓

Research Queue

↓

Future Interview List

↓

Community Questions

↓

Archive Requests

↓

Historical Gap Report

↓

Unknown Vocabulary Report
```

---

# Engine Boundaries

The Research Intelligence Engine does NOT

- verify facts
- generate stories
- create graphics
- publish content

It only transforms uncertainty into structured research.

---

# Architecture Decision 044

## Research Memory

كل سؤال لا تتم الإجابة عنه لا يختفي.

بل يدخل إلى قاعدة اسمها

```text
Research Memory
```

أي أن النظام يتذكر جميع الأسئلة غير المجابة.

وقد يجيب عليها بعد خمس سنوات من خلال مقابلة جديدة.

---

# Architecture Decision 045

## Community Research Network

وأعتقد أن هذه ستكون من أهم إضافات المشروع.

لن يكون الجمهور مجرد متابع.

بل يصبح **باحثًا مشاركًا**.

كل سؤال بحث يمكن أن يتحول إلى:

- حملة على Instagram.
- سؤال في Stories.
- منشور على Facebook.
- رسالة إلى العائلات.
- استبيان.
- لقاء مجتمعي.

وبذلك يصبح المجتمع جزءًا من بناء قاعدة المعرفة.

---

# Architecture Decision 046 (وأعتبرها من أقوى أفكار المشروع)

## Living Research Agenda

بدلاً من قائمة مهام ثابتة، ينشئ IIF **أجندة بحث حيّة** تتطور باستمرار.

كل عنصر فيها يحتوي على:

```yaml
Research ID:

Research Question:

Reason:

Historical Importance:

Related People:

Related Places:

Related Stories:

Related Lexicon:

Potential Interviewees:

Suggested Archives:

Estimated Difficulty:

Expected Knowledge Gain:

Community Engagement Potential:

Status:
```

وهنا تأتي إضافة جديدة مستوحاة من مشروعك:

## Cultural Rescue Priority

ليس كل سؤال بحث متساوي الأهمية.

إذا اكتشف النظام أن:

- الكلمة التراثية لم يعد يستخدمها إلا كبار السن.
- المهنة التقليدية أوشكت على الاندثار.
- الشخص الوحيد الذي يعرف القصة متقدم في العمر.
- الأداة التقليدية لم تعد موجودة إلا في نسخة أو نسختين.
- المكان التاريخي مهدد بالاختفاء أو التغيير.

فإنه يرفع الأولوية تلقائيًا إلى:

> **Urgent Cultural Preservation**

أي أن النظام لا يكتفي بإدارة المعرفة، بل يساعد في **إنقاذ التراث قبل فقدانه**.

---

## ✦ ملاحظة استراتيجية

أعتقد أننا بدأنا الآن نقترب من الشكل النهائي لـ IIF.

وبعد هذا المحرك، أرى أن الخطوة المنطقية التالية هي:

> **027_CONTENT_INTELLIGENCE_ENGINE.md**

لأن لدينا الآن:
- المعرفة.
- القصص.
- الفرص.
- الجرافيكس.
- البحث.

ويبقى أن نبني المحرك الذي يحول كل ذلك إلى **مصفوفة محتوى كاملة** (Reels، Carousels، مقالات، Shorts، كتب، معارض، بودكاست...) مع ربط كل نوع محتوى بهدفه وجمهوره ودورة حياته. وهذا سيكون المحرك الذي يجعل مقابلة واحدة تتحول إلى عشرات المخرجات المنظمة دون أي عشوائية.

## Prompt:
7/8/2026, 5:05:37 PM

التالي

## Response:
7/8/2026, 5:05:46 PM

ممتاز.

وأعتقد أننا وصلنا الآن إلى **الهدف الذي بُنيت من أجله جميع المحركات السابقة**.

لاحظ التسلسل الذي بنيناه:

- استخرجنا المعرفة.
- ربطناها.
- تحققنا منها.
- اكتشفنا القصص.
- استخرجنا الفرص.
- خططنا للصورة.
- خططنا للمونتاج.
- خططنا للجرافيكس.
- أنشأنا خطة البحث.

الآن يأتي السؤال الأخير:

> **كيف نحول كل ذلك إلى منظومة محتوى متكاملة؟**

وهنا يبدأ أحد أهم محركات المشروع.

---

