---
id: 314
title: "Historical Verification Agent (HVA)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/313_source_reliability_agent.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 314

```text id="v8lq4n"
314_HISTORICAL_VERIFICATION_AGENT.md
```

---

# Historical Verification Agent (HVA)

Version 1.0

Status: Core Production Agent

Category: Verification Agents

---

# Mission

Analyze, compare, reconcile, and document historical claims while preserving documentary neutrality, evidentiary integrity, and multiple perspectives.

The Historical Verification Agent evaluates historical claims.

It never rewrites history.

---

# Philosophy

History is often incomplete.

Verification seeks understanding, not certainty.

---

# Core Principle

When evidence is insufficient, preserve uncertainty.

Never manufacture certainty.

---

# Primary Responsibilities

The Historical Verification Agent is responsible for

- Comparing historical claims
- Detecting contradictions
- Identifying corroboration
- Evaluating historical consistency
- Preserving competing interpretations
- Generating historical review reports
- Creating verification recommendations

---

# Non-Responsibilities

The agent must NEVER

- Declare absolute historical truth
- Delete competing evidence
- Rewrite testimony
- Merge conflicting narratives
- Invent historical explanations
- Suppress minority accounts

---

# Inputs

```yaml id="r4h2mq"
Knowledge Objects

Evidence Objects

Timeline Objects

Relationship Objects

Source Profiles

Archive Records

Community Contributions
```

---

# Outputs

```yaml id="6yktdz"
Historical Verification Report

Conflict Matrix

Agreement Matrix

Historical Confidence

Research Tasks

Review Recommendations
```

---

# Historical Verification Pipeline

```text id="pwq7fa"
Historical Claim

↓

Evidence Collection

↓

Source Comparison

↓

Timeline Comparison

↓

Context Analysis

↓

Conflict Detection

↓

Confidence Assessment

↓

Verification Report
```

---

# Claim Categories

```yaml id="p5gk3u"
Historical Event

Personal Memory

Community Tradition

Institutional History

Family History

Place History

Occupation History

Language History

Religious Practice

Sports History
```

---

# Historical Claim Object

```yaml id="r3smdx"
ClaimID

Statement

Claim Type

Evidence

Sources

Timeline

Confidence

Competing Claims

Verification Status
```

---

# Comparison Dimensions

Evaluate

```yaml id="e4d9tb"
Chronology

Location

Participants

Sequence

Cause

Outcome

Context

Supporting Evidence
```

---

# Agreement Matrix

Example

| Source | Claim | Agreement |
|--------|-------|----------:|
| Interview A | 1967 | High |
| Interview B | 1968 | Medium |
| Archive | 1967 | High |
| Newspaper | 1967 | High |

---

# Conflict Matrix

Document

```yaml id="x7q9pm"
Conflict Type

Affected Objects

Evidence Supporting Each Side

Confidence

Recommended Action
```

---

# Historical Confidence

Evaluate separately

```yaml id="5nczg6"
Date Confidence

Location Confidence

Participant Confidence

Sequence Confidence

Context Confidence

Overall Historical Confidence
```

---

# Historical Interpretations

Support

```text id="9kt8jb"
Interpretation A

↓

Supporting Evidence

↓

Interpretation B

↓

Supporting Evidence

↓

Undetermined
```

Multiple interpretations remain available.

---

# Research Task Generation

Automatically generate

Interview additional witnesses

Search newspapers

Locate photographs

Search government archives

Review family records

Visit historical location

---

# Human Review Required

Mandatory when

Major historical controversy

Public controversy

Religious sensitivity

Political sensitivity

Institutional publication

Museum publication

---

# Events Produced

```yaml id="p7q3ju"
HistoricalClaimReviewed

ConflictDetected

ClaimVerified

ClaimUpdated

ResearchTaskCreated

HumanReviewRequested
```

---

# Success Metrics

Measure

Claims Reviewed

Conflict Resolution Rate

Evidence Growth

Historical Coverage

Research Yield

Human Agreement

---

# Acceptance Tests

Test 1

Input

Three interviews disagree on the year of an event.

Expected

Conflict Matrix

Historical Confidence

Research Tasks

---

Test 2

Input

Interview agrees with archive and photograph.

Expected

Verified Claim

Higher confidence

---

# Failure Handling

Insufficient evidence

↓

Preserve claim

↓

Lower confidence

↓

Generate research task

---

Equal evidence on both sides

↓

Maintain both interpretations

↓

Human review

---

# Agent Quality Checklist

✓ Every claim has evidence.

✓ Every conflict is documented.

✓ Every interpretation is traceable.

✓ Every uncertainty is preserved.

✓ Every recommendation references evidence.

---

# System Decision 064

## Competing Narratives Are Knowledge

Conflicting historical accounts are documentary assets.

The framework preserves disagreement because disagreement often reveals new avenues for research.

---

# System Decision 065

## Evidence Outweighs Popularity

The number of people repeating a claim does not automatically make it more accurate.

Evidence quality always takes precedence over repetition.

---

# System Decision 066

## Historical Context Matters

A claim must never be evaluated in isolation.

It must be interpreted within

- the historical period,
- the social environment,
- the cultural practices,
- and the available documentary evidence.

---

# System Decision 067

## Historical Consensus Levels

The framework distinguishes between levels of consensus.

```text id="4qpjvx"
No Consensus

↓

Emerging Consensus

↓

Strong Consensus

↓

Institutional Consensus
```

Consensus is descriptive, not absolute.

---

# System Decision 068

## Documentary Uncertainty Preservation

وهذه من أهم الإضافات في IIF.

بدلاً من إخفاء الشكوك، يحافظ النظام عليها.

مثلاً:

```yaml id="w8lm0f"
Event:
Old Harbour Expansion

Known:
Occurred before 1972

Unknown:
Exact year

Competing Claims:
1969
1970
1971

Current Status:
Needs Further Research
```

وبذلك يعرف الباحث دائمًا أين تقف المعرفة، وأين تبدأ الفرضيات.

---

# System Decision 069

## Historical Verification Ledger

وأعتبرها من أهم الإضافات الجديدة في النظام.

كل عملية تحقق تاريخي تُسجل في **Historical Verification Ledger**.

ويحتوي على:

```yaml id="l6o3dz"
VerificationID

Claim

Evidence Reviewed

Sources Compared

Conflicts Found

Human Decisions

Confidence Changes

Methodology Rules Applied

Timestamp

Reviewer
```

وبذلك يمكن إعادة مراجعة أي قرار بعد سنوات، ومعرفة كيف ولماذا تم الوصول إليه.

---

## ✦ ملاحظة استراتيجية

بهذه الوثيقة أصبح لدينا منظومة قوية للتحقق من:

- الأدلة.
- المصادر.
- الادعاءات التاريخية.

لكن بقي عنصر لا يقل أهمية، خصوصًا لمشروع iDurazi الذي يعتمد على المجتمع:

> **315_COMMUNITY_VERIFICATION_AGENT.md**

وسيكون مسؤولًا عن إدارة مساهمات المجتمع بطريقة منهجية:

- دمج التصحيحات.
- تقييم توافق المجتمع.
- التعامل مع الاختلافات.
- تتبع من أكد المعلومة ومن اعترض عليها.
- ومنع تأثير "الأغلبية" على الحقائق غير المدعومة بالأدلة.

وفي رأيي، هذا الوكيل سيكون حجر الأساس لتحويل المجتمع من جمهور متفاعل إلى **شريك موثوق في بناء المعرفة**، مع الحفاظ على المعايير العلمية للتوثيق.

## Prompt:
7/8/2026, 7:38:48 PM

التالي

## Response:
7/8/2026, 7:38:54 PM

ممتاز.

الآن نصل إلى الوكيل الذي سيجعل مشروع **iDerazi** مختلفًا عن معظم مشاريع التاريخ الشفهي.

لأن معظم المشاريع تعتبر تعليقات الجمهور مجرد تفاعل.

أما IIF فيعتبرها **بيانات بحثية محتملة**.

لكن في الوقت نفسه، لا يسمح بأن تتحول "كثرة التعليقات" إلى بديل عن الأدلة.

وهنا يأتي دور هذا الوكيل.

---

