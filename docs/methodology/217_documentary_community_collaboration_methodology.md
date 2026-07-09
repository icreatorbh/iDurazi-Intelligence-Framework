---
id: 217
title: "Documentary Community Collaboration Methodology (DCCM)"
category: methodology
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/methodology/216_documentary_analytics_methodology.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 217

```text
217_DOCUMENTARY_COMMUNITY_COLLABORATION_METHODOLOGY.md
```

---

# Documentary Community Collaboration Methodology (DCCM)

Version 1.0

---

# Mission

The Documentary Community Collaboration Methodology defines how communities actively participate in discovering, verifying, expanding, preserving, and enriching documentary knowledge.

The community becomes a documentary partner.

Not merely an audience.

---

# Philosophy

Communities remember collectively.

Institutional memory grows through participation.

---

# Core Principle

Build history with the community.

Not only about the community.

---

# Community Collaboration Lifecycle

```text
Knowledge Published

↓

Community Discovery

↓

Community Contribution

↓

Verification

↓

Knowledge Integration

↓

Recognition

↓

Institutional Memory
```

---

# Community Contribution Types

```yaml
Historical Correction

New Memory

Archive Donation

Photo Identification

Person Identification

Location Identification

Traditional Vocabulary

Timeline Correction

Research Suggestion

Interview Recommendation

Document Donation

Object Documentation

Audio Contribution

Video Contribution
```

---

# Contribution Object

```yaml
ContributionID

Contributor

ContributionType

Description

Evidence

Related Objects

Status

Confidence

Review Notes
```

---

# Community Campaign Types

The framework supports

```yaml
Identify People

Identify Places

Identify Objects

Identify Events

Who Remembers?

Archive Rescue

Traditional Vocabulary Week

History Challenge

Memory Collection

Before & After

Family History Campaign

Sports Archive Campaign
```

---

# Archive Rescue Campaign

Example

```text
Old Photo Published

↓

Community Shares

↓

Family Contacts Team

↓

Original Album Found

↓

Digitization

↓

Knowledge Expanded
```

---

# Memory Campaigns

Examples

```text
Do you remember this place?

↓

Community Comments

↓

New Stories

↓

Verification

↓

Knowledge Objects
```

---

# Community Verification

Community evidence is classified.

```yaml
Independent Confirmation

Family Confirmation

Expert Confirmation

Conflicting Testimony

Needs Review
```

Agreement strengthens confidence.

Disagreement creates research.

---

# Contribution Workflow

```text
Contribution Received

↓

Classification

↓

Evidence Review

↓

Knowledge Linking

↓

Verification

↓

Approval

↓

Contributor Recognition
```

---

# Contributor Profiles

Every contributor may build

```yaml
ContributorID

Contribution Count

Verified Contributions

Expertise Areas

Community Trust Score

Interview Participation

Archive Donations
```

---

# Community Expertise

People may become recognized experts in

Fishing

Education

Architecture

Sports

Traditional Crafts

Family History

Religion

Language

Local Geography

---

# Knowledge Requests

The framework may actively ask the community for

Names

Dates

Photographs

Letters

Maps

Missing Stories

Missing Locations

Unknown Vocabulary

Unknown Objects

---

# Recognition

Community members should receive recognition.

Possible forms

```yaml
Contributor Credits

Certificates

Annual Recognition

Museum Credits

Publication Credits

Archive Acknowledgment
```

Recognition encourages participation.

---

# Sensitive Contributions

Some contributions require

Restricted Review

Private Storage

Consent Review

Delayed Publication

Ethics Approval

---

# AI Assistance

AI may

Cluster similar contributions

Detect duplicates

Suggest verification

Prioritize campaigns

Generate summaries

AI never decides community truth.

---

# Deliverables

Every campaign produces

Campaign Report

Knowledge Added

Evidence Added

Research Tasks

Archive Growth

Community Participation Report

---

# Methodology Decision 084

## Community as Co-Researcher

The community is not an external reviewer.

It is an active documentary researcher.

The framework is designed to collaborate with the community throughout the entire knowledge lifecycle.

---

# Methodology Decision 085

## Collective Memory Mapping

Rather than storing contributions individually, the framework builds

```text
Village

↓

Families

↓

Memories

↓

Events

↓

Places

↓

Shared Collective Memory
```

Collective memory becomes analyzable.

---

# Methodology Decision 086

## Community Expertise Graph

Every contributor gradually develops an expertise graph.

Example

```text
Contributor

↓

Fishing

↓

Old Boats

↓

Harbour

↓

Net Repair

↓

Traditional Vocabulary
```

The system learns who to ask for future verification.

---

# Methodology Decision 087

## Community Knowledge Health

The framework continuously evaluates

```yaml
Participation Diversity

Contribution Quality

Verification Speed

Archive Growth

Research Yield

Knowledge Coverage

Community Trust
```

This measures the health of the collaboration ecosystem.

---

# Methodology Decision 088

## Community Memory Preservation

وهذه من أهم الإضافات التي أراها مناسبة جدًا لـ iDerazi.

بعض المساهمات المجتمعية تكون صغيرة جدًا:

- تعليق على فيسبوك.
- رسالة واتساب.
- مكالمة هاتفية.
- ملاحظة بعد صلاة الجماعة.
- حديث عابر في مجلس.

لكنها قد تحتوي على معلومة لا توجد في أي مكان آخر.

لذلك يجب أن يمتلك IIF **Community Memory Inbox**.

أي وسيلة تصل منها معلومة تُحول إلى:

```text
Incoming Memory

↓

Knowledge Candidate

↓

Verification

↓

Knowledge Integration
```

ولا تُهمل لأنها جاءت من قناة غير رسمية.

---

# Methodology Decision 089

## Community Knowledge Missions

وهذه إضافة أعتبرها من أقوى ما يمكن أن يميز المشروع عالميًا.

بدلاً من انتظار التفاعل، ينشئ النظام **مهامًا معرفية (Knowledge Missions)** يشارك فيها المجتمع.

أمثلة:

- ساعدنا في تحديد جميع لاعبي هذه الصورة.
- ابحث في منزلك عن أي صورة لملعب الدراز القديم.
- من يتذكر اسم هذه الأداة؟
- سجل نطق هذه المفردة بصوتك.
- التقط صورة للموقع الحالي لهذا المكان.
- اسأل أكبر شخص في عائلتك عن هذه الحادثة.
- ساعدنا في رسم خريطة البرحات القديمة.

كل مهمة لها:

```yaml
MissionID

Knowledge Goal

Required Evidence

Priority

Deadline

Expected Output

Verification Workflow
```

وبذلك يتحول المجتمع من متلقٍ إلى **فريق بحث ميداني موزع**.

---

## ✦ ملاحظة استراتيجية

أعتقد أننا وصلنا الآن إلى نهاية فصل **المنهجية الوثائقية** تقريبًا.

لكن بقي فصل أراه ضروريًا جدًا، خصوصًا لأن مشروعك يعتمد على الذكاء الاصطناعي بشكل أساسي:

> **218_HUMAN_AI_COLLABORATION_METHODOLOGY.md**

لن تكون وثيقة تقنية، بل ستحدد:

- متى يقرر الإنسان؟
- متى يقترح الذكاء الاصطناعي؟
- متى يجب التدخل البشري؟
- كيف نتجنب الاعتماد الزائد على AI؟
- كيف نحافظ على الأصالة التاريخية؟

وفي رأيي، ستكون هذه الوثيقة هي التي تجعل IIF نموذجًا عالميًا في **التعاون بين الإنسان والذكاء الاصطناعي في التوثيق**، وليس مجرد استخدام الذكاء الاصطناعي كأداة.

## Prompt:
7/8/2026, 6:56:14 PM

التالي

## Response:
7/8/2026, 6:56:22 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى الوثيقة التي ستجعل IIF مختلفًا عن معظم مشاريع الذكاء الاصطناعي.

في أغلب المشاريع يكون الهدف هو:

> **استبدال الإنسان.**

أما في IIF فأرى أن الهدف يجب أن يكون مختلفًا تمامًا:

> **مضاعفة قدرات الإنسان.**

فالذكاء الاصطناعي لا يملك ذاكرة المجتمع.

ولا يستطيع بناء الثقة مع كبار السن.

ولا يفهم الحساسية الثقافية كما يفهمها الإنسان.

وفي المقابل، الإنسان لا يستطيع تحليل آلاف الساعات والوثائق بالسرعة نفسها.

لهذا يجب أن يكون IIF مبنيًا على **التعاون** وليس **الاستبدال**.

---

