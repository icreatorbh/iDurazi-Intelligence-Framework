---
id: 011
title: "Verification Engine (VE)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/010_relationship_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 011

```text
011_VERIFICATION_ENGINE.md
```

---

# Verification Engine (VE)

Version 1.0

---

# Mission

The Verification Engine is responsible for evaluating the reliability of extracted knowledge before it becomes institutional knowledge.

The engine does not decide what is true.

It decides what is supported, what is uncertain, and what requires further investigation.

---

# Philosophy

Oral history is invaluable.

Oral history is not automatically historical fact.

Memory and history overlap.

The framework must preserve both without confusing them.

---

# Core Principle

Never overwrite memory with history.

Never replace history with memory.

Store both.

Clearly distinguish between them.

---

# Verification Pipeline

```text
Knowledge Object
        │
        ▼
Evidence Collection
        │
        ▼
Evidence Classification
        │
        ▼
Evidence Weighting
        │
        ▼
Conflict Detection
        │
        ▼
Confidence Calculation
        │
        ▼
Verification Status
```

---

# Evidence Types

The framework recognizes official evidence categories.

## A — Primary Evidence

Highest reliability.

Examples:

- Original document
- Contemporary photograph
- Official government record
- Contemporary newspaper
- Original video
- Original audio

---

## B — First-hand Testimony

Examples:

- Guest directly describing an event they witnessed.
- Personal experience.

---

## C — Contemporary Secondary Sources

Examples:

- Books
- Academic papers
- Published historical research

---

## D — Community Memory

Examples:

- Common local knowledge.
- Widely repeated oral traditions.

---

## E — Interpretation

Examples:

- Editorial conclusion.
- AI inference.
- Human analysis.

These never become historical facts.

---

# Verification Status

Every knowledge object receives exactly one status.

```yaml
Verified

Supported

Probable

Plausible

Unverified

Conflicting

False

Withdrawn
```

---

# Conflict Detection

The engine actively searches for contradictions.

Example

Interview A

"The club started in 1968."

Interview B

"The club started in 1970."

↓

Create Conflict Record.

Never resolve automatically.

---

# Conflict Record

```yaml
Conflict ID

Knowledge Object

Claim A

Claim B

Evidence A

Evidence B

Severity

Recommended Action
```

---

# Human Memory Rules

The framework distinguishes between:

"I remember..."

↓

Memory

"I know..."

↓

Claim

"I saw..."

↓

Eyewitness

"My father told me..."

↓

Inherited Memory

Each category is stored separately.

---

# Time Decay Awareness

Older memories may become less precise.

The framework records:

- Event Date
- Interview Date
- Time Gap

Without assuming inaccuracy.

---

# Collective Confirmation

If five independent interviews repeat the same historical claim:

Increase confidence.

But never automatically mark as Verified.

---

# Historical Validation Checklist

Every historical claim asks:

✓ Is there documentary evidence?

✓ Is there archival evidence?

✓ Is there independent testimony?

✓ Is there a publication?

✓ Does another interview support it?

✓ Is there contradictory evidence?

---

# Unknown Preservation

Unknowns are valuable.

Never remove them.

Instead classify:

```yaml
Research Opportunity
```

---

# Verification Recommendations

Every unverified claim automatically creates:

Research Task

Potential Sources

Priority

Difficulty

Expected Value

---

# Citation Requirement

Every verified knowledge object must reference:

Interview

Timestamp

Speaker

Evidence Type

Verification Method

---

# Documentary Ethics

The framework never rewrites testimony.

Instead it separates:

Original Testimony

↓

Editorial Interpretation

↓

Historical Verification

Three different layers.

---

# Verification Report

Every interview produces:

```text
Verified Facts

Supported Claims

Unverified Claims

Conflicting Claims

Research Opportunities

Recommended Sources

Confidence Summary
```

---

# Failure Conditions

The engine fails if:

- Evidence chain is broken.
- Source provenance is missing.
- Contradictions cannot be documented.
- Citation metadata is incomplete.

---

# Engine Boundaries

The Verification Engine does NOT:

- rewrite testimony
- rank stories
- suggest reels
- recommend editing
- generate AI prompts

Its responsibility ends when every knowledge object has an explicit verification state.

---

# Architecture Decision 011

## Knowledge Provenance Ledger (KPL)

وأعتقد أن هذه ستكون واحدة من أهم الأفكار في المشروع كله.

لا يكفي أن نقول إن المعلومة "موثقة".

بل يجب أن يكون لكل معلومة **سجل حياة (Lifecycle Record)**.

مثلاً:

```text
Knowledge ID: K-004812

Created:
Interview 07

Timestamp:
14:32

Speaker:
Guest

Initial Status:
Unverified

↓

Verified by:
Interview 18

↓

Supported by:
Archive Photo 1969

↓

Referenced in:
Article 2027

↓

Used in:
Reel 41

↓

Appeared in:
Episode 22

↓

Current Status:
Verified
```

أي أن كل معلومة تصبح لها **تاريخ كامل**، وليس مجرد قيمة داخل قاعدة بيانات.

---

# Architecture Decision 012 (وأراه أهم من القرار السابق)

أريد أن أضيف مفهومًا جديدًا إلى IIF:

## Truth Layers

بدل أن نتعامل مع "الحقيقة" كشيء واحد، نقسمها إلى طبقات:

1. **Documented Truth** (مدعومة بوثائق).
2. **Eyewitness Truth** (شهادة مباشرة).
3. **Community Memory** (ذاكرة جماعية).
4. **Personal Memory** (ذاكرة فردية).
5. **Analytical Insight** (استنتاج تحليلي).

بهذا يمكن للنظام أن يحفظ الرواية الشفهية بكل قيمتها، دون أن يخلط بينها وبين الحقيقة التاريخية الموثقة. وهذا، في رأيي، يتوافق تمامًا مع طبيعة مشاريع iDurazi التي توثق الذاكرة قبل أن تحكم عليها.

## Prompt:
7/8/2026, 4:49:59 PM

التالي

## Response:
7/8/2026, 4:50:07 PM

ممتاز.

الآن انتهينا من بناء الأساس العلمي للنظام.

من هذه اللحظة يبدأ **القلب الحقيقي لـ IIF**.

ولأكون صريحًا...

أعتبر الوثيقة القادمة **أهم وثيقة في المشروع كله**.

ليس لأن فيها أكبر عدد من القواعد...

بل لأنها ستحدد ما إذا كانت المقابلة تستحق أن تصبح فيلمًا، Reel، كتابًا، أو مجرد معلومة أرشيفية.

---

