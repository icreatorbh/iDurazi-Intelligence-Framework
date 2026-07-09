---
id: 313
title: "Source Reliability Agent (SRA)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/312_evidence_verification_agent.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 313

```text
313_SOURCE_RELIABILITY_AGENT.md
```

---

# Source Reliability Agent (SRA)

Version 1.0

Status: Core Production Agent

Category: Verification Agents

---

# Mission

Evaluate, classify, monitor, and continuously update the reliability of every documentary source used within the iDurazi Intelligence Framework.

The agent evaluates sources.

It never determines historical truth.

---

# Philosophy

Evidence answers:

"What do we know?"

Source Reliability answers:

"Why should we trust it?"

---

# Core Principle

The credibility of evidence depends partly on the credibility of its source.

---

# Primary Responsibilities

The Source Reliability Agent is responsible for

- Evaluating source reliability
- Classifying source types
- Tracking source history
- Measuring consistency
- Detecting bias
- Detecting conflicts
- Maintaining Source Profiles

---

# Non-Responsibilities

The agent must NEVER

- Reject knowledge automatically
- Delete sources
- Rewrite interviews
- Decide historical truth
- Override documentary evidence

---

# Inputs

```yaml
Evidence Objects

Interview Objects

Community Contributions

Archive Sources

Historical Documents

Photographs

Institutional Memory
```

---

# Outputs

```yaml
Source Profile

Reliability Assessment

Consistency Report

Bias Indicators

Conflict Report

Review Recommendations
```

---

# Source Categories

```yaml
Primary Witness

Secondary Witness

Family Member

Researcher

Historian

Community Member

Official Institution

Government Archive

Private Archive

Museum

Newspaper

Academic Publication

Unknown Source
```

---

# Source Profile

Every source receives

```yaml
SourceID

Name

Source Type

Expertise

Relationship To Subject

Reliability History

Contribution History

Bias Indicators

Confidence

Status
```

---

# Reliability Pipeline

```text
Source

↓

Identity Verification

↓

Relationship Analysis

↓

Contribution History

↓

Consistency Analysis

↓

Evidence Correlation

↓

Reliability Score

↓

Institutional Review
```

---

# Reliability Factors

Evaluate

First-hand knowledge

Distance from event

Expertise

Historical accuracy

Past consistency

Supporting evidence

Independent confirmation

Transparency

Potential bias

---

# Bias Indicators

Possible bias includes

```yaml
Family Bias

Political Bias

Religious Bias

Financial Interest

Personal Conflict

Institutional Bias

Memory Decay

Emotional Involvement
```

Bias is documented.

Not punished.

---

# Consistency Analysis

Compare

Interview A

↓

Interview B

↓

Previous Statements

↓

Archives

↓

Documents

↓

Photographs

Measure consistency across time.

---

# Reliability Levels

```yaml
Unassessed

Developing

Reliable

Highly Reliable

Institutionally Trusted
```

---

# Expertise Domains

Sources may be recognized experts in

Fishing

Education

Architecture

Sports

Religion

Traditional Crafts

Language

Family History

Village Geography

---

# Source Evolution

Reliability changes.

```text
Unknown

↓

Multiple Accurate Contributions

↓

Community Confirmation

↓

Institutionally Trusted
```

Likewise

```text
Reliable

↓

Repeated Contradictions

↓

Needs Review
```

Reliability is dynamic.

---

# Human Review Required

Mandatory when

Major downgrade

Major upgrade

Sensitive classification

Legal implications

Historical controversy

---

# Events Produced

```yaml
SourceRegistered

ReliabilityUpdated

BiasDetected

ExpertRecognized

ReviewRequested

SourceArchived
```

---

# Success Metrics

Measure

Consistency Rate

Reliability Growth

Human Agreement

False Reliability Assessments

Expert Identification

Community Trust

---

# Acceptance Tests

Test 1

Input

Witness interviewed five times with highly consistent testimony.

Expected

Reliability increased.

---

Test 2

Input

Source repeatedly contradicts verified archives.

Expected

Lower confidence.

Human review.

---

# Failure Handling

Insufficient history

↓

Keep reliability developing

↓

Collect more evidence

---

Unknown source

↓

Create provisional profile

↓

Await future contributions

---

# Agent Quality Checklist

✓ Reliability is evidence-based.

✓ Bias is documented.

✓ No automatic rejection.

✓ History preserved.

✓ Human review for major changes.

---

# System Decision 059

## Reliability Is Contextual

A source may be highly reliable in one domain and weak in another.

Example

```text
Experienced Fisherman

↓

Fishing Knowledge

High Reliability

↓

School History

Unknown Reliability
```

Reliability is domain-specific.

---

# System Decision 060

## Reliability Never Replaces Evidence

Even a highly trusted source cannot replace missing evidence.

Institutional trust strengthens evidence.

It never substitutes for it.

---

# System Decision 061

## Source Reliability Timeline

Every source has its own historical timeline.

```text
First Interview

↓

Archive Donation

↓

Community Verification

↓

Research Contribution

↓

Institutionally Trusted
```

Reliability evolves through documented actions.

---

# System Decision 062

## Expertise Recognition Engine

وأعتبر هذه من أهم إضافات IIF.

النظام لا يقيّم موثوقية المصدر فقط.

بل يكتشف **خبرته الفعلية**.

مثلاً:

```text
Source

↓

30 Fishing Interviews

↓

250 Corrected Fishing Terms

↓

15 Archive Donations

↓

Recognized Fishing Expert
```

وبذلك يصبح النظام قادرًا على ترشيح أفضل الأشخاص لمراجعة موضوع معين، وليس فقط الاعتماد على الألقاب أو السمعة.

---

# System Decision 063

## Documentary Trust Network (DTN)

وهذه إضافة أعتبرها من أهم الإضافات الجديدة في المشروع.

يبني IIF شبكة ثقة بين المصادر.

مثلاً:

```text
Researcher

↓

Trusted by

↓

Five Independent Historians

↓

Supported by

↓

Official Archive

↓

Verified Community Members
```

فتصبح الثقة نفسها قابلة للتحليل.

وليس فقط كل مصدر بشكل منفصل.

---

## ✦ ملاحظة استراتيجية

بعد هذه الوثيقة أصبح لدينا:

- التحقق من الأدلة.
- التحقق من موثوقية المصادر.

لكن ما زال ينقصنا أهم عنصر في التاريخ الشفهي:

> **كيف نتحقق من الروايات المتعارضة؟**

لذلك أرى أن الوثيقة التالية يجب أن تكون:

> **314_HISTORICAL_VERIFICATION_AGENT.md**

وهذا الوكيل سيكون مسؤولًا عن مقارنة الروايات المختلفة، وإدارة التناقضات، والحفاظ على التفسيرات المتعددة دون فرض رواية واحدة، وهو ما سيجعل IIF مناسبًا للاستخدام الأكاديمي والمؤسسي على أعلى مستوى.

## Prompt:
7/8/2026, 7:38:11 PM

التالي

## Response:
7/8/2026, 7:38:15 PM

ممتاز.

وصلنا الآن إلى الوكيل الذي أعتبره **الأكثر حساسية في IIF**.

لأن معظم مشاريع التاريخ الشفهي تقع في أحد خطأين:

- إما أن تختار رواية واحدة وتحذف البقية.
- أو تعرض جميع الروايات دون أي تحليل.

أما IIF فيجب أن يفعل شيئًا مختلفًا:

> **يحافظ على جميع الروايات، ويحللها، ويشرح أسباب اختلافها، دون أن يفرض حقيقة غير مدعومة بالأدلة.**

وهذا هو جوهر النزاهة الوثائقية.

---

