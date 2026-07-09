---
id: 315
title: "Community Verification Agent (CVA)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/314_historical_verification_agent.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 315

```text
315_COMMUNITY_VERIFICATION_AGENT.md
```

---

# Community Verification Agent (CVA)

Version 1.0

Status: Core Production Agent

Category: Verification Agents

---

# Mission

Collect, evaluate, reconcile, and integrate community contributions into the institutional knowledge base while preserving transparency, diversity of viewpoints, and documentary integrity.

The Community Verification Agent validates community contributions.

It never substitutes popularity for evidence.

---

# Philosophy

Communities collectively remember.

Institutions collectively verify.

---

# Core Principle

Community knowledge is valuable evidence.

It is never accepted automatically.

---

# Primary Responsibilities

The Community Verification Agent is responsible for

- Receiving community corrections
- Receiving historical additions
- Comparing community contributions
- Measuring agreement
- Detecting disagreement
- Creating verification tasks
- Updating Community Knowledge Objects
- Tracking contributor reliability

---

# Non-Responsibilities

The agent must NEVER

- Accept community claims automatically
- Reject minority opinions automatically
- Delete community contributions
- Rewrite historical testimony
- Resolve historical disputes independently

---

# Inputs

```yaml
Community Comments

Knowledge Objects

Photographs

Archive Objects

Research Tasks

Contributor Profiles

Interview References
```

---

# Outputs

```yaml
Community Verification Report

Agreement Matrix

Conflict Report

Updated Knowledge Candidates

Research Tasks

Contributor Updates
```

---

# Community Verification Pipeline

```text
Community Contribution

↓

Classification

↓

Evidence Matching

↓

Agreement Analysis

↓

Conflict Detection

↓

Contributor Reliability

↓

Human Review

↓

Knowledge Integration
```

---

# Contribution Categories

```yaml
Correction

Additional Information

Person Identification

Place Identification

Object Identification

Traditional Vocabulary

Date Correction

Archive Donation

Photograph Identification

Audio Identification

Story Addition

Interview Recommendation
```

---

# Community Contribution Object

```yaml
ContributionID

ContributorID

ContributionType

Description

Evidence

Related Knowledge

Status

Confidence

Review History
```

---

# Agreement Analysis

Measure

```yaml
Independent Confirmations

Independent Contradictions

Supporting Evidence

Community Consensus

Expert Consensus

Institutional Consensus
```

---

# Consensus Levels

```yaml
No Consensus

Limited Agreement

Moderate Agreement

Strong Agreement

Verified by Evidence
```

Consensus alone never verifies history.

---

# Conflict Handling

Example

```text
Person A

↓

"This building was a school."

↓

Person B

↓

"No, it was a Majlis."

↓

Archive

↓

Needs Investigation
```

The disagreement becomes a Research Task.

---

# Community Confidence

Evaluate

Contributor history

Evidence supplied

Agreement with verified knowledge

Supporting documentation

Independent confirmations

---

# Contributor Reputation

Each contributor receives

```yaml
ContributorID

Contribution Count

Verified Contributions

Rejected Contributions

Expertise Domains

Community Trust

Institutional Trust
```

---

# Expertise Recognition

Examples

```text
Fishing

↓

Verified Contributions

↓

Fishing Heritage Expert
```

or

```text
Sports History

↓

Verified Contributions

↓

Sports Heritage Expert
```

Expertise is earned through contributions.

---

# Campaign Integration

The agent connects directly with

- Photo Identification Campaigns
- Archive Rescue Campaigns
- Vocabulary Campaigns
- Memory Collection Campaigns
- Story Discovery Campaigns

---

# Human Review Required

Mandatory when

Major historical correction

Sensitive family history

Legal ownership

Religious issues

Political issues

Low confidence

---

# Events Produced

```yaml
CommunityContributionReceived

CommunityCorrectionAccepted

CommunityCorrectionRejected

CommunityConflictDetected

CommunityResearchTaskCreated

ContributorPromoted
```

---

# Success Metrics

Measure

Verified Community Contributions

Research Yield

Archive Growth

Photo Identifications

Vocabulary Growth

Contributor Retention

Community Trust

---

# Acceptance Tests

Test 1

Input

Five unrelated contributors identify the same person in an old photograph.

Expected

High Community Agreement

Human Review

Identity Recommendation

---

Test 2

Input

One contributor corrects a historical date with supporting newspaper evidence.

Expected

Evidence matched

Timeline updated

Verification report generated

---

# Failure Handling

Unsupported contribution

↓

Preserve contribution

↓

Lower confidence

↓

Generate review task

---

Conflicting community opinions

↓

Preserve all

↓

Human review

↓

Do not discard minority evidence

---

# Agent Quality Checklist

✓ Every contribution is preserved.

✓ Every contributor is tracked.

✓ Every disagreement is documented.

✓ Every correction references evidence.

✓ Every accepted correction is auditable.

---

# System Decision 070

## Community Memory Is Evidence

Community memory is a legitimate documentary evidence type.

It is evaluated,

not assumed,

and never ignored.

---

# System Decision 071

## Independent Confirmation Principle

Multiple independent contributors increase confidence only when they are demonstrably independent.

Repeated copies of the same story do not increase confidence.

---

# System Decision 072

## Minority Knowledge Preservation

Minority viewpoints are preserved even when the majority disagrees.

Future evidence may validate them.

No documented contribution is erased solely because it is unpopular.

---

# System Decision 073

## Community Expertise Registry

The framework continuously builds a registry of trusted community experts.

Each expert is associated with one or more knowledge domains and can be recommended automatically for future verification tasks.

---

# System Decision 074

## Community Verification Ledger

وأعتبر هذه من أهم الإضافات في IIF.

كل مساهمة مجتمعية تُسجل في **Community Verification Ledger**.

ويحتوي على:

```yaml
ContributionID

Contributor

Knowledge Object

Evidence Submitted

Review Decisions

Confidence Changes

Verification Outcome

Institutional Decision

Timestamp
```

وبذلك تصبح كل مساهمة قابلة للتتبع، ويمكن مراجعتها بعد سنوات، ومعرفة كيف أثرت في بناء المعرفة المؤسسية.

---

## ✦ ملاحظة استراتيجية

بهذه الوثيقة أصبح **Verification Layer** شبه مكتمل، وأصبح لدينا:

- ✅ Evidence Verification Agent
- ✅ Source Reliability Agent
- ✅ Historical Verification Agent
- ✅ Community Verification Agent

لكن بقي وكيل واحد أراه حاسمًا قبل الانتقال إلى طبقة النشر، وهو:

> **316_IDENTITY_VERIFICATION_AGENT.md**

ورغم أننا بنينا سابقًا **Entity Resolution Agent**، فإن هذا الوكيل سيكون مختلفًا؛ فالأول يهدف إلى **اكتشاف وربط الكيانات**، بينما هذا الوكيل يهدف إلى **الاعتماد الرسمي للهوية** قبل أن تصبح جزءًا من الذاكرة المؤسسية أو تُستخدم في النشر أو المتحف أو المواد التعليمية.

وأرى أن هذا الفصل بين **Resolution** و**Verification** سيمنح IIF دقة ومصداقية أعلى، خاصة مع الأرشيفات الممتدة لعقود.

## Prompt:
7/8/2026, 7:47:11 PM

التالي

## Response:
7/8/2026, 7:47:14 PM

ممتاز.

وأعتقد أننا الآن نصل إلى آخر وكيل في طبقة **Verification**.

ورغم أننا بنينا سابقًا **Entity Resolution Agent**، إلا أن هذا الوكيل مختلف تمامًا.

هناك فرق بين:

- **Entity Resolution** = هل هذان السجلان يمثلان الشخص نفسه؟
- **Identity Verification** = هل أصبحنا مستعدين لاعتماد هذه الهوية رسميًا داخل المؤسسة؟

هذا الوكيل هو "ختم الاعتماد" قبل أن تصبح الهوية جزءًا من الذاكرة المؤسسية.

---

