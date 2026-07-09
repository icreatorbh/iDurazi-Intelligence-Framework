---
id: 031
title: "Analytics Intelligence Engine (AIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/030_community_intelligence_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 031

```text
031_ANALYTICS_INTELLIGENCE_ENGINE.md
```

---

# Analytics Intelligence Engine (AIE)

Version 1.0

---

# Mission

The Analytics Intelligence Engine evaluates the effectiveness of documentary knowledge throughout its entire lifecycle.

Its responsibility is not measuring popularity.

Its responsibility is measuring documentary impact.

The framework values knowledge over attention.

---

# Philosophy

A documentary with one million views may contribute less knowledge than a documentary viewed by one thousand people.

Popularity is a metric.

Knowledge impact is a mission.

---

# Core Principle

Never optimize for views.

Optimize for documentary value.

---

# Inputs

The engine consumes

- Publishing History
- Community Intelligence
- Knowledge Graph
- Story Database
- Archive Database
- Research Database
- Lexicon Database
- Content Portfolio

---

# Outputs

```text
Knowledge Analytics Dashboard

↓

Knowledge Growth Report

↓

Community Impact Report

↓

Research Impact Report

↓

Content Performance Report

↓

Institutional Memory Report
```

---

# Analytics Categories

The engine measures

Knowledge

Stories

Research

Community

Archive

Lexicon

Education

Production

Institution

---

# Knowledge Metrics

Measure

New Knowledge Objects

Verified Facts

Historical Claims

Research Questions

Resolved Questions

Relationship Growth

Knowledge Density

Knowledge Reuse

---

# Story Metrics

Measure

Stories Discovered

Stories Published

Stories Expanded

Stories Reused

Story Lifespan

Story Network Growth

---

# Archive Metrics

Measure

New Archive Items

Restored Items

Verified Items

Identified Faces

Identified Places

New Documents

Archive Reuse

---

# Lexicon Metrics

وهنا نضيف قسمًا كاملاً للمفردات التراثية.

Measure

New Traditional Words

Words Verified

Alternative Pronunciations

Alternative Names

Usage Frequency

Words at Risk

Recovered Expressions

Community Contributions

Lexicon Growth

---

# Community Metrics

Measure

Knowledge Contributions

Corrections

Archive Identifications

Research Leads

Traditional Vocabulary

Future Guests

New Stories

New Documents

---

# Research Metrics

Measure

Research Tasks Created

Completed

Pending

High Priority

Knowledge Gain

Research Efficiency

---

# Educational Metrics

Measure

Educational Assets

School Content

Historical Lessons

Explainers

Lexicon Lessons

Knowledge Cards

Museum Assets

---

# Production Metrics

Measure

Episodes

Reels

Carousels

Quote Cards

Archive Cards

Maps

Timeline Graphics

---

# Institutional Metrics

Measure

Institutional Memory Growth

Knowledge Asset Growth

Entity Growth

Relationship Growth

Archive Growth

Historical Coverage

Village Coverage

---

# Documentary Value Score

Every interview receives

```yaml
Knowledge Density:

Historical Value:

Research Value:

Archive Value:

Educational Value:

Community Value:

Lexicon Value:

Institutional Value:

Evergreen Value:
```

---

# Knowledge Reuse

Measure

How many times was this knowledge reused?

Across

Episodes

Books

Museum

School

Website

Research

Social Media

---

# Community Knowledge Gain

Instead of

Comments

Measure

Verified Knowledge Obtained

Historical Corrections

New Interviews

New Archive

New Words

New Photos

---

# Knowledge Loss Detection

The engine continuously searches for

Topics disappearing

Occupations disappearing

Traditional words disappearing

Elders not yet interviewed

Missing decades

Missing families

Missing neighborhoods

Missing photographs

---

# Living Dashboard

Example

```text
Knowledge Objects

18,245

↑ 5%

Stories

2,814

↑ 12%

Traditional Words

1,127

↑ 3%

Archive Photos

9,440

↑ 8%

Research Tasks

214

↓

Completed

76%
```

---

# Documentary Health Score

The framework evaluates

Knowledge Completeness

Archive Completeness

Timeline Completeness

Community Participation

Verification Coverage

Visual Coverage

Educational Coverage

Lexicon Coverage

---

# Deliverables

```text
Knowledge Dashboard

↓

Research Dashboard

↓

Community Dashboard

↓

Archive Dashboard

↓

Lexicon Dashboard

↓

Institutional Report
```

---

# Engine Boundaries

The Analytics Intelligence Engine does NOT

- optimize algorithms
- recommend hashtags
- measure advertising performance
- replace editorial judgment

It evaluates the long-term health and growth of the documentary knowledge ecosystem.

---

# Architecture Decision 057

## Knowledge Impact Index (KII)

أعتقد أن هذه ستكون من أهم مؤشرات المشروع.

بدلاً من KPI التقليدية، يعتمد IIF مؤشرًا جديدًا:

**Knowledge Impact Index (KII)**

ويجمع بين:

- المعرفة الجديدة المضافة.
- نسبة التحقق.
- مساهمة المجتمع.
- قيمة الأرشيف.
- عدد القصص الجديدة.
- عدد المفردات التراثية.
- فرص البحث التي أُغلقت.
- معدل إعادة الاستخدام.

وبذلك يمكن مقارنة المقابلات بناءً على **قيمتها المعرفية** وليس على شعبيتها.

---

# Architecture Decision 058

## Heritage Preservation Index (HPI)

وهذه إضافة أراها مناسبة جدًا لمشروع iDurazi.

يقيس النظام سنويًا:

- عدد المهن التقليدية الموثقة.
- عدد المفردات المنقذة من الاندثار.
- عدد الأماكن التاريخية الموثقة.
- عدد الشخصيات التي تم توثيقها قبل رحيلها.
- عدد الصور التي تم إنقاذها.
- عدد الوثائق التي تم رقمنتها.
- عدد القصص الشفهية المحفوظة.

وبذلك يصبح لدى iDurazi **مؤشر حقيقي لقياس أثره في حفظ التراث**، وليس فقط في إنتاج المحتوى.

---

# Architecture Decision 059 (أعتبره من أهم قرارات المشروع)

## Documentary Intelligence Dashboard

لا أريد Dashboard تعرض أرقامًا فقط.

بل أريد لوحة قيادة تجيب على أسئلة مثل:

- ما أكثر موضوع يحتاج إلى توثيق هذا العام؟
- أي جيل لم نغطِّه بشكل كافٍ؟
- أي حي في الدراز ما زال يفتقر إلى المقابلات؟
- ما أكثر المفردات التراثية المهددة بالاندثار؟
- من هم كبار السن الذين ينبغي مقابلتهم بأولوية؟
- ما أكثر القصص التي أعادت إنتاج معرفة جديدة؟
- ما نوع المنشورات الذي يجمع أكبر قدر من المعلومات الموثوقة من المجتمع؟

أي أن الـ Dashboard تصبح **أداة لاتخاذ القرار**، وليست مجرد شاشة إحصاءات.

---

## ✦ ملاحظة استراتيجية

بعد هذه الوثيقة، لم يعد IIF مجرد إطار لإنتاج المحتوى، بل أصبح **نظامًا لإدارة المعرفة التراثية**.

وأرى أن الخطوة التالية المنطقية هي:

> **032_FEEDBACK_INTELLIGENCE_ENGINE.md**

لكن ليس Feedback بمعنى "أعجبني/لم يعجبني"، بل كحلقة تعلم مؤسسية:

- ماذا تعلم النظام من كل مقابلة؟
- ما الذي فشل؟
- ما الذي نجح؟
- كيف تتحسن أسئلة المذيع؟
- كيف تتحسن خطة التصوير؟
- كيف تتحسن خطة البحث؟
- كيف تتحسن المحركات نفسها؟

وهذا سيجعل IIF **يتطور مع كل مشروع جديد**، وهو ما يتوافق مع هدفك منذ البداية: بناء إطار لا يتحسن بالصدفة، بل يتعلم باستمرار.

## Prompt:
7/8/2026, 5:14:57 PM

التالي

## Response:
7/8/2026, 5:15:04 PM

ممتاز.

وأعتقد أننا وصلنا إلى آخر محرك في دورة التعلم.

في الحقيقة...

جميع الأنظمة تتلقى Feedback.

لكنها لا تتعلم منه بشكل منظم.

أما IIF فيجب أن يكون **Self-Improving Framework**.

وهذا يقودنا إلى أحد أهم المحركات في المشروع.

---

