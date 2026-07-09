---
id: 030
title: "Community Intelligence Engine (CoIE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/029_publishing_intelligence_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 030

```text
030_COMMUNITY_INTELLIGENCE_ENGINE.md
```

---

# Community Intelligence Engine (CoIE)

Version 1.0

---

# Mission

The Community Intelligence Engine transforms community participation into documentary knowledge.

Its responsibility is not increasing engagement.

Its responsibility is expanding institutional knowledge through community collaboration.

The audience is treated as contributors.

Not consumers.

---

# Philosophy

Every village remembers something different.

No single interview contains the complete history.

The community collectively holds the missing pieces.

---

# Core Principle

Never ask

> "How many comments did this post receive?"

Ask

> "How much knowledge did this conversation generate?"

---

# Inputs

The engine consumes

- Published Content
- Community Comments
- Direct Messages
- Survey Results
- Research Campaigns
- Archive Identification Requests
- Knowledge Graph

---

# Outputs

```text
Community Knowledge Report

↓

New Knowledge Candidates

↓

Research Tasks

↓

Entity Updates

↓

Archive Updates

↓

Verification Queue

↓

Community Contribution Report
```

---

# Community Contribution Types

Every contribution belongs to one category.

## Identification

Unknown Person

Unknown Place

Unknown Date

Unknown Object

---

## Correction

Wrong Name

Wrong Date

Wrong Relationship

Wrong Timeline

---

## Expansion

Additional Story

Additional Photograph

Additional Video

Additional Document

Additional Memory

---

## Cultural Knowledge

Traditional Word

Dialect

Proverb

Poem

Traditional Song

Traditional Occupation

Traditional Food

Traditional Tool

Traditional Custom

---

## Research Lead

Potential Interview

Archive Owner

Historian

Witness

Family Contact

Museum

Government Record

---

# Community Contribution Object

```yaml
Contribution ID:

Contributor:

Platform:

Content Source:

Contribution Type:

Knowledge Candidate:

Confidence:

Requires Verification:

Related Story:

Related Entities:

Research Value:

Historical Importance:
```

---

# Knowledge Validation

No community contribution becomes fact automatically.

Every contribution passes through

```text
Received

↓

Classified

↓

Compared

↓

Verified

↓

Integrated

↓

Knowledge Graph Updated
```

---

# Community Reputation

The engine tracks

Historical Accuracy

Contribution Frequency

Verified Contributions

Special Expertise

Areas of Knowledge

Without ranking people publicly.

Only for internal confidence weighting.

---

# Community Discovery

Automatically detect

Village Experts

Family Historians

Collectors

Photographers

Former Players

Teachers

Fishermen

Craftsmen

Researchers

Potential Guests

---

# Oral History Expansion

Every valuable contributor may become

Future Interview Candidate

---

# Lexicon Expansion

وهنا نضيف ما اتفقنا عليه.

إذا كتب أحد في التعليقات

- كلمة قديمة
- معنى مختلف
- نطقًا مختلفًا
- اسمًا قديمًا
- مثلًا شعبيًا

يقوم النظام بإنشاء

```text
Lexicon Candidate
```

ثم يربطه بـ

- المنطقة.
- العمر (إن عُرف).
- الحلقة.
- الشخص.
- القصة.

---

# Community Challenges

Generate campaigns such as

- ساعدنا في التعرف على الأشخاص.
- من يتذكر هذا المكان؟
- ماذا كنتم تسمون هذه الأداة؟
- هل لديكم صور؟
- من يعرف تاريخ هذا الحدث؟
- من يملك وثيقة؟

---

# Knowledge Conflict

If two contributors disagree

Generate

```text
Conflict Investigation
```

Never choose automatically.

---

# Memory Confidence

The engine distinguishes

Eyewitness

↓

Family Memory

↓

Community Memory

↓

Assumption

↓

Opinion

Each receives different verification weight.

---

# Community Timeline

Example

```text
Post Published

↓

New Comment

↓

Unknown Person Identified

↓

Archive Updated

↓

Story Expanded

↓

Research Verified

↓

Knowledge Base Updated
```

---

# Deliverables

```text
Community Knowledge Report

↓

Contribution Database

↓

Research Leads

↓

Archive Corrections

↓

Lexicon Updates

↓

Future Guest Candidates

↓

Verification Queue
```

---

# Engine Boundaries

The Community Intelligence Engine does NOT

- reply automatically
- moderate comments
- publish posts
- verify historical facts independently

It transforms community participation into structured documentary knowledge.

---

# Architecture Decision 054

## Community Knowledge Network

المجتمع ليس مجموعة متابعين.

بل شبكة خبراء موزعة.

قد يكون:

- أحد كبار السن خبيرًا في الصيد.
- شخص آخر خبيرًا بتاريخ المدارس.
- آخر يحتفظ بصور قديمة.
- آخر يعرف الأنساب.
- آخر يعرف المفردات القديمة.

لذلك يبني النظام **Knowledge Network** للمجتمع، بحيث يعرف داخليًا من يُرجح أن يمتلك نوعًا معينًا من المعرفة، دون تحويل ذلك إلى تصنيف علني.

---

# Architecture Decision 055

## Community Memory Preservation

وهذه من الأفكار التي أعتقد أنها ستكون من أقوى أجزاء المشروع.

ليس كل تعليق يهدف إلى تصحيح معلومة.

بعض التعليقات هي **ذاكرة جديدة بالكامل**.

مثلاً:

> "أتذكر أن والدي كان يعمل معه."

> "لدينا صورة لهذا اليوم."

> "كانت أمي تسميها باسم آخر."

هذه لا يجب أن تبقى داخل التعليقات.

بل تتحول إلى:

- Knowledge Candidate.
- Story Candidate.
- Lexicon Candidate.
- Archive Lead.
- Future Interview.
- Research Task.

أي أن التعليقات تصبح **امتدادًا للمقابلة**.

---

# Architecture Decision 056 (أعتبرها من أهم قرارات المشروع حتى الآن)

## Community Memory Graph

لا نربط المجتمع بالمحتوى فقط.

بل نربطه **بالمعرفة نفسها**.

مثلاً:

```text
Traditional Word
        │
        ├── Mentioned by Guest A
        ├── Confirmed by Elder B
        ├── Alternative Name by Community C
        ├── Archive Photo from Family D
        └── Related Story from Interview E
```

وبذلك تصبح كل معلومة في IIF لها **شبكة مساهمات مجتمعية** يمكن تتبعها بالكامل، مع الحفاظ على تاريخها، والتحقق منها، وربطها بالقصص والأرشيف والمقابلات.

---

## ✦ ملاحظة استراتيجية

أعتقد أننا بعد هذا المحرك أصبح لدينا دورة معرفية مكتملة:

- المقابلة.
- الاستخراج.
- التحقق.
- الإنتاج.
- النشر.
- مساهمة المجتمع.
- العودة إلى قاعدة المعرفة.

والخطوة التالية المنطقية هي:

> **031_ANALYTICS_INTELLIGENCE_ENGINE.md**

لكن ليس لتحليل المشاهدات فقط، بل لتحليل:

- قيمة المعرفة.
- جودة القصص.
- نمو الأرشيف.
- نمو القاموس التراثي.
- نمو شبكة العلاقات.
- مساهمة المجتمع.
- تأثير كل مقابلة على الذاكرة المؤسسية.

أي أن النجاح في IIF لن يُقاس بعدد المشاهدات فقط، بل **بمقدار المعرفة الجديدة التي أضافها كل مشروع إلى ذاكرة iDurazi**.

## Prompt:
7/8/2026, 5:14:05 PM

التالي

## Response:
7/8/2026, 5:14:10 PM

ممتاز.

والآن سنبني Engine أعتقد أنه سيكون من أكثر الأجزاء اختلافًا عن أي نظام Analytics تقليدي.

لأننا **لن نقيس نجاح المحتوى**...

بل سنقيس **نجاح المعرفة**.

وهذا فرق جوهري.

---

