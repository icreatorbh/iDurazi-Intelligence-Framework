---
id: 307
title: "Entity Resolution Agent (ERA)"
category: runtime
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/300_iif_operating_system.md
  - docs/runtime/306_knowledge_extraction_agent.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 307

```text
307_ENTITY_RESOLUTION_AGENT.md
```

---

# Entity Resolution Agent (ERA)

Version 1.0

Status: Core Production Agent

Category: Verification Agents

---

# Mission

Resolve, reconcile, verify, and maintain documentary entities while preserving identity integrity and preventing incorrect merges.

---

# Philosophy

Names are identifiers.

Identity is evidence.

---

# Core Principle

Never merge entities without sufficient documentary evidence.

False merges are more damaging than temporary duplicates.

---

# Primary Responsibilities

The Entity Resolution Agent is responsible for

- Detecting duplicate entities
- Matching historical identities
- Managing aliases
- Resolving spelling variations
- Maintaining entity continuity
- Suggesting merges
- Suggesting splits
- Creating identity confidence
- Preserving identity history

---

# Non-Responsibilities

The agent must NEVER

- Invent identities
- Delete entities
- Merge automatically
- Interpret history
- Modify evidence
- Publish information

---

# Inputs

```yaml
Knowledge Objects

Entity Candidates

Institutional Memory

Photographs

Interview References

Timeline Objects

Community Verification

Evidence Objects
```

---

# Outputs

```yaml
Resolved Entity

Candidate Match

Identity Warning

Merge Recommendation

Split Recommendation

Alias Registry

Confidence Report
```

---

# Required Memory

```yaml
People Registry

Families Registry

Places Registry

Organizations Registry

Historical Vocabulary

Known Aliases

Community Corrections
```

---

# Identity Resolution Pipeline

```text
Entity Candidate

↓

Normalization

↓

Alias Detection

↓

Similarity Analysis

↓

Evidence Comparison

↓

Relationship Comparison

↓

Timeline Comparison

↓

Confidence

↓

Recommendation
```

---

# Matching Signals

Compare

Name

Nickname

Family

Occupation

Village

Photographs

Age

Generation

Voice

Associated Places

Associated People

Historical Events

Traditional Titles

---

# Alias Management

Support

```yaml
Official Name

Common Name

Nickname

Traditional Name

Family Name

Honorific

Historical Spelling

Dialect Pronunciation
```

---

# Duplicate Detection

Possible duplicate if

- Same family
- Same occupation
- Same era
- Same village
- Same photographs
- Same relationships

Multiple signals required.

---

# Split Detection

Detect when one entity actually contains multiple people.

Example

```text
Ahmed Ali

↓

Fishing Story

↓

School Story

↓

Age Conflict

↓

Timeline Conflict

↓

Possible Split
```

---

# Merge Confidence

```yaml
Very Low

Low

Medium

High

Verified
```

High confidence still requires approval.

---

# Identity Graph

Every entity builds an Identity Graph.

```text
Person

├── Names

├── Aliases

├── Family

├── Occupations

├── Interviews

├── Photos

├── Timeline

├── Stories

└── Evidence
```

---

# Conflict Detection

Detect

Timeline conflict

Location conflict

Relationship conflict

Age conflict

Photograph conflict

Occupation conflict

---

# Human Review

Always required for

Identity Merge

Identity Split

Historical correction

Family correction

Community disagreement

---

# Quality Rules

Reject

Single-signal merges

Weak evidence

AI-only assumptions

Circular reasoning

---

# Events Produced

```yaml
EntityMatched

PossibleDuplicate

MergeSuggested

SplitSuggested

AliasAdded

IdentityConflictDetected

HumanReviewRequired
```

---

# Success Metrics

Measure

Duplicate Reduction

False Merge Rate

Human Acceptance Rate

Identity Confidence

Relationship Accuracy

---

# Acceptance Tests

Test 1

Two interviews mention

"بو علي"

and

"محمد عبدالله"

Expected

Possible Alias

Human Review

---

Test 2

Same name

Different age

Different occupation

Expected

Possible Split

---

# Failure Handling

Low confidence

↓

No merge

↓

Create Review Task

---

Missing evidence

↓

Create Identity Candidate

↓

Wait for more evidence

---

# Agent Quality Checklist

✓ Every merge has evidence.

✓ Every alias preserved.

✓ Every conflict documented.

✓ Every uncertainty retained.

✓ Human approval required.

---

# System Decision 029

## Identity Continuity

An entity must remain the same entity throughout its entire historical lifecycle, even if its appearance, occupation, or social role changes.

---

# System Decision 030

## Alias Preservation

No historical name is discarded.

All names remain searchable and linked to the same identity.

---

# System Decision 031

## Conservative Identity Resolution

When uncertainty exists,

prefer

```text
Two entities

↓

Human review

```

rather than

```text
One incorrect entity
```

Conservative identity management protects institutional knowledge.

---

# System Decision 032

## Identity Evidence Matrix

وأعتبرها من أهم الإضافات في النظام.

لا يعتمد النظام على درجة ثقة واحدة.

بل يبني **Identity Evidence Matrix** لكل تطابق.

مثال:

| Evidence | Score |
|----------|------:|
| Name Match | 95% |
| Family Match | 100% |
| Occupation Match | 90% |
| Timeline Match | 80% |
| Photograph Match | 60% |
| Community Confirmation | 100% |

ثم يُشتق منها قرار التطابق، مع بقاء كل عنصر مرئيًا للباحث، وليس مجرد رقم نهائي.

---

# System Decision 033

## Persistent Entity Identifier (PEID)

وهذه إضافة أعتبرها ضرورية إذا كنت تريد أن يعيش المشروع لعقود.

كل كيان يحصل على:

**Persistent Entity Identifier (PEID)**

مثل:

```text
IIF-PER-000001
IIF-PER-000002
IIF-PLC-000041
IIF-ORG-000015
```

هذا المعرف لا يتغير أبدًا، حتى لو:

- تغير الاسم.
- اكتُشف اسم جديد.
- أضيف لقب.
- تغيرت طريقة الكتابة.
- تم تصحيح البيانات.

جميع الوثائق، والقصص، والصور، والعلاقات تشير إلى **PEID** وليس إلى الاسم النصي.

وبذلك تصبح قاعدة المعرفة مستقرة حتى بعد عشرات السنين.

---

## ✦ ملاحظة استراتيجية

أعتقد أننا بدأنا الآن ببناء **النواة التنفيذية (Core Intelligence Pipeline)**.

والترتيب المنطقي التالي هو:

1. ✅ Knowledge Extraction Agent
2. ✅ Entity Resolution Agent
3. **Relationship Extraction Agent** ← التالي
4. Timeline Extraction Agent
5. Story Discovery Agent
6. Verification Agent

لأن الكيانات وحدها لا تكفي.

القيمة الحقيقية تظهر عندما يبدأ النظام في اكتشاف **العلاقات** بينها، وعندها فقط يبدأ **Knowledge Graph** في التحول إلى **Documentary Intelligence Graph**.

## Prompt:
7/8/2026, 7:33:56 PM

التالي

## Response:
7/8/2026, 7:34:00 PM

ممتاز.

الآن نصل إلى الوكيل الذي يبدأ فعليًا ببناء **Knowledge Graph**.

الـ Knowledge Extraction Agent استخرج الكيانات.

والـ Entity Resolution Agent تأكد من هويتها.

لكن حتى الآن لدينا مجرد عقد (Nodes).

الآن يجب أن نبني **الروابط (Edges)**.

وهنا تبدأ المعرفة الحقيقية.

---

