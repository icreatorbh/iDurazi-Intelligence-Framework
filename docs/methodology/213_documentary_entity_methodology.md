---
id: 213
title: "Documentary Entity Methodology (DEM)"
category: methodology
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/methodology/212_documentary_place_methodology.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 213

```text id="q9h2mp"
213_DOCUMENTARY_ENTITY_METHODOLOGY.md
```

---

# Documentary Entity Methodology (DEM)

Version 1.0

---

# Mission

The Documentary Entity Methodology defines how people, organizations, families, objects, and historical entities are identified, represented, connected, verified, and maintained within the iDurazi Intelligence Framework.

---

# Philosophy

History is a network of entities.

Stories connect entities.

Evidence proves entities.

---

# Core Principle

Never create knowledge without understanding who or what it belongs to.

---

# Entity Lifecycle

```text id="6n7w8m"
Mention

↓

Candidate Entity

↓

Identification

↓

Verification

↓

Connection

↓

Knowledge Integration

↓

Continuous Update
```

---

# Entity Types

```yaml id="2e8c0d"
Person

Family

Organization

Club

School

Mosque

Business

Boat

Vehicle

Building

Tool

Object

Event

Location

Collective Group
```

---

# Entity Object

Every entity contains:

```yaml id="x7m4qa"
EntityID

Name

Alternative Names

Type

Description

Dates

Locations

Relationships

Evidence

Confidence

Status
```

---

# Person Entity

A person record may include:

```yaml id="d8w0r2"
Full Name

Known Names

Nickname

Family

Birth Information

Occupation

Skills

Associated Places

Associated Events

Photographs

Interviews

Sources
```

---

# Identity Verification

A person is verified using:

```yaml id="0p3s2e"
Name

Family

Age

Location

Occupation

Relationships

Photographs

Voice

Historical Context
```

No single attribute is enough.

---

# Name Variation Management

The system preserves:

Official Name

Common Name

Nickname

Traditional Name

Spelling Variations

Pronunciation Variations

Historical References

Example:

```text id="8r7k3d"
محمد عبدالله

Known as:

بو علي

Mentioned as:

محمد ولد عبدالله
```

All remain connected.

---

# Identity Conflict Handling

When two possible identities exist:

Never merge immediately.

Create:

```yaml id="h8y2kn"
Possible Match

Confidence

Supporting Evidence

Missing Evidence

Review Status
```

---

# Entity Relationships

Entities connect through relationships.

Examples:

```text id="j8a6v2"
Person

↓

Worked At

↓

Organization

Person

↓

Owned

↓

Boat

Person

↓

Appeared In

↓

Photograph

Person

↓

Witnessed

↓

Event
```

---

# Relationship Types

```yaml id="7m2vqp"
Family

Professional

Social

Ownership

Participation

Location

Historical

Educational

Creative

Community
```

---

# Family Networks

Families are represented carefully.

The system may record:

- Family names.
- Known branches.
- Historical relationships.
- Community roles.

Avoid assumptions about genealogy without evidence.

---

# Organization Entities

Examples:

Clubs

Schools

Associations

Religious institutions

Businesses

Each contains:

```yaml id="n4q1pz"
Founded

Locations

Members

Leadership

Events

Publications

Archives
```

---

# Object Entities

Objects can have identities.

Examples:

- Boat.
- Vehicle.
- Tool.
- Machine.
- Building.

Tracked through:

```yaml id="w0c9ls"
Origin

Owner

Usage

Changes

Photographs

Stories
```

---

# Entity Merge Policy

Merging requires:

Evidence

↓

Comparison

↓

Review

↓

Approval

↓

Audit Record

Never automatic for important entities.

---

# Entity Split Policy

If one entity was incorrectly combined:

Create separation.

Preserve history.

Never erase previous assumptions.

---

# Entity Confidence

Each entity has:

```yaml id="q2s5la"
Identity Confidence

Relationship Confidence

Timeline Confidence

Evidence Coverage
```

---

# Entity Evolution

Entities change.

People:

Age

Occupation

Location

Appearance

Role

Organizations:

Leadership

Name

Purpose

Location

---

# AI Entity Assistance

AI may:

- Detect possible duplicates.
- Suggest relationships.
- Extract names.
- Link mentions.
- Find references.

AI cannot finalize identity merges.

---

# Deliverables

Every entity produces:

Entity Profile

Evidence Links

Relationship Graph

Timeline

Related Stories

Research Opportunities

---

# Methodology Decision 064

## Identity Before Story

قبل بناء أي قصة، يجب أن نعرف:

من هو الشخص؟

ما علاقته بالأحداث؟

ما الدليل؟

القصة القوية تبدأ من هوية واضحة.

---

# Methodology Decision 065

## Entity Memory

وأعتبر هذه من الأفكار المهمة جدًا.

الشخص ليس مجرد سجل بيانات.

بل لديه **ذاكرة مرتبطة به**:

```text id="w5d1na"
Person

├── Stories Told
├── Photos
├── Places
├── Objects
├── Vocabulary Used
├── Events Witnessed
├── People Mentioned
├── Corrections Provided
└── Future Research
```

أي أن كل شخص يصبح بوابة إلى شبكة معرفة.

---

# Methodology Decision 066

## Entity Confidence Evolution

الثقة في الكيان تتغير مع الزمن.

مثلاً:

```text id="4g6w7k"
Unknown Person

↓

Possible Name

Confidence 40%

↓

Family Confirmation

Confidence 75%

↓

Second Interview

Confidence 95%

↓

Verified Entity
```

ولا يتم استبدال التاريخ السابق، بل يُحفظ تطور المعرفة.

---

# Methodology Decision 067

## Entity Discovery Engine

وهذه إضافة قوية جدًا.

بعد تحليل المقابلات والصور، لا ينتظر النظام أن يطلب المستخدم البحث.

بل يقترح:

```text id="p8j1wf"
Unknown Person in Photo

↓

Possible Identification Campaign

Repeated Mention of Same Person

↓

Interview Recommendation

Important Historical Role

↓

Archive Search
```

أي أن النظام يصبح قادرًا على اكتشاف الشخصيات التاريخية المخفية داخل الأرشيف.

---

# Methodology Decision 068

## Community Identity Validation

وهذه مناسبة جدًا لمشروع iDurazi.

بعض الهويات لا يمكن التحقق منها من وثيقة رسمية فقط.

لذلك يدعم النظام:

- التعرف المجتمعي.
- تأكيد عدة أشخاص مستقلين.
- جمع الروايات.
- تسجيل درجة الاتفاق.

مثلاً:

صورة فريق قديم:

```text
AI Suggestion:
Person A

↓

Community:
5 أشخاص أكدوا الهوية

↓

Confidence:
92%
```

مع بقاء سجل الأدلة.

---

## ✦ ملاحظة استراتيجية

بعد هذه الوثيقة أصبح لدينا:

- الدليل.
- الصورة.
- المكان.
- الزمن.
- الأشخاص.

الخطوة الطبيعية التالية هي الانتقال من "من هم؟" إلى:

> **كيف ترتبط القصص ببعضها؟**

لذلك أقترح الوثيقة التالية:

# 214_DOCUMENTARY_STORY_GRAPH_METHODOLOGY.md

وستشرح كيف يحول IIF الأحداث والذكريات والأشخاص والأماكن إلى **شبكة قصصية**، وكيف يكتشف القصص المخفية التي لم تُروَ بعد، وكيف يقترح موضوعات حلقات، وأفكار بوستات، وسلاسل وثائقية من المعرفة المتراكمة.

## Prompt:
7/8/2026, 6:13:37 PM

التالي

## Response:
7/8/2026, 6:13:46 PM

ممتاز.

وصلنا الآن إلى الوثيقة التي ستبدأ بتحويل IIF من **نظام حفظ المعرفة** إلى **نظام اكتشاف القصص**.

حتى الآن بنينا:

- الأشخاص.
- الأماكن.
- الأدلة.
- الصور.
- الأحداث.
- الخطوط الزمنية.

لكن الجمهور لا يتفاعل مع قواعد البيانات.

الجمهور يتفاعل مع **القصص**.

والتحدي الحقيقي هو:

> كيف يكتشف النظام القصص الموجودة داخل آلاف الساعات من المقابلات والوثائق؟

---

