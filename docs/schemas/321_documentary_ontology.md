---
id: 321
title: "IIF Documentary Ontology"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/043_prompt_protocol_specification.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 321

```text
321_DOCUMENTARY_ONTOLOGY.md
```

---

# IIF Documentary Ontology

Version 1.0

Status: Core Data Model

Category: Knowledge Architecture

---

# Mission

The Documentary Ontology defines the universal conceptual model used throughout the iDurazi Intelligence Framework.

Every AI agent, workflow, database, API, and Knowledge Graph must use this ontology as the authoritative vocabulary.

---

# Philosophy

Shared vocabulary creates shared intelligence.

---

# Core Principle

Every documentary concept must have one official definition.

---

# Ontology Layers

```text
Reality

↓

Evidence

↓

Knowledge

↓

Relationships

↓

Intelligence

↓

Institutional Memory
```

---

# Top-Level Classes

```yaml
Evidence

KnowledgeObject

Entity

Relationship

Story

Timeline

Vocabulary

ResearchTask

Publication

MediaObject

Workflow

Agent

Prompt

Decision

Verification

CommunityContribution
```

---

# Entity Classes

```yaml
Person

Family

Place

Building

Organization

Occupation

Boat

Object

Document

Photograph

Audio

Video

Event

Vocabulary

Institution
```

---

# Relationship Classes

```yaml
ParentOf

ChildOf

MarriedTo

WorkedAt

StudiedAt

LivedIn

Owned

Built

Founded

Interviewed

AppearsIn

MentionedIn

LocatedAt

OccurredAt

Before

After

During

RelatedTo
```

---

# Knowledge Classes

```yaml
Fact

Memory

Claim

Observation

Tradition

Hypothesis

Question

Finding

Recommendation

Correction
```

---

# Evidence Classes

```yaml
Primary

Secondary

Official

Oral

Visual

Physical

Community

Expert

Archive
```

---

# Story Classes

```yaml
Personal Story

Community Story

Place Story

Occupation Story

Historical Story

Sports Story

Religious Story

Educational Story

Family Story
```

---

# Timeline Classes

```yaml
Exact Date

Approximate Date

Relative Date

Historical Period

Generation

Season

Duration

Recurring Event
```

---

# Verification Classes

```yaml
Verified

Partially Verified

Unverified

Conflicting

Superseded

Institutionally Verified
```

---

# Community Classes

```yaml
Contribution

Campaign

Expert

Volunteer

Correction

Archive Donation

Photo Identification

Memory Submission
```

---

# Media Classes

```yaml
Interview

Photograph

Document

Video

Audio

Map

Letter

Certificate

Newspaper

Book
```

---

# Knowledge Object Model

Every Knowledge Object inherits

```yaml
ID

Type

Status

Evidence

Confidence

Relationships

Timeline

Version

Owner

Permissions

History
```

---

# Semantic Relationships

Everything connects.

Example

```text
Person

↓

Worked At

↓

Organization

↓

Located In

↓

Place

↓

Appears In

↓

Photograph

↓

Referenced By

↓

Interview
```

---

# Inheritance Rules

```text
Entity

↓

Person

↓

Fisherman

↓

Pearl Diver
```

Every specialized object inherits the base structure.

---

# Constraints

Example

```yaml
Every Story

Must reference

↓

Evidence

Timeline

At least one Entity
```

---

# Naming Convention

```yaml
PER

PLC

ORG

EVT

DOC

IMG

AUD

VID

VOC

REL

STR

RSK
```

---

# Global IDs

Example

```text
PER-000001

PLC-000021

REL-004511

STR-000145
```

---

# Ontology Governance

Changes require

Methodology Review

↓

Architecture Review

↓

Migration Plan

↓

Approval

↓

Version Release

---

# Versioning

```text
Ontology v1.0

↓

Ontology v1.1

↓

Ontology v2.0
```

Every object records the ontology version it conforms to.

---

# Deliverables

Ontology produces

- Shared vocabulary
- Entity hierarchy
- Relationship definitions
- Validation rules
- Knowledge constraints
- Graph schema
- API compatibility

---

# System Decision 101

## Ontology Before Database

No database schema may be designed before the ontology is approved.

The database implements the ontology.

It does not define it.

---

# System Decision 102

## Semantic Consistency

The same concept must never have multiple institutional meanings.

One concept.

One definition.

One identifier.

---

# System Decision 103

## Ontology Independence

The ontology is independent of

- Database technology
- AI model
- Programming language
- Graph engine
- API implementation

It is the conceptual contract of the institution.

---

# System Decision 104

## Ontology Evolution

Ontology evolution is additive whenever possible.

Breaking changes require migration strategies and full compatibility documentation.

---

# System Decision 105

## Documentary Concept Registry (DCR)

وأعتبرها من أهم الإضافات في المشروع كله.

جميع المفاهيم الرسمية تحفظ داخل:

**Documentary Concept Registry (DCR)**

ويحتوي على:

```yaml
ConceptID

Official Definition

Related Concepts

Ontology Version

Examples

Counterexamples

Usage Rules

Deprecated Terms

Replacement Terms
```

وبذلك، إذا تغيّر تعريف مفهوم مثل:

- Story
- Evidence
- Community Knowledge
- Verification

فإن جميع الوكلاء، والبرومبتات، والـ Workflows يمكنهم معرفة التغيير تلقائيًا، لأنهم يعتمدون على **المفهوم الرسمي** وليس على نصوص متفرقة.

---

## ✦ ملاحظة استراتيجية

أعتقد أننا الآن دخلنا مرحلة جديدة تمامًا.

حتى الآن كنا نبني **السلوك** (Behavior).

أما الآن فنبني **اللغة** (Language) التي سيتحدث بها النظام.

وفي رأيي، فإن الترتيب المنطقي القادم هو:

1. ✅ Documentary Ontology
2. **322_JSON_SCHEMA_LIBRARY.md**
3. **323_GRAPH_SCHEMA.md**
4. **324_DATABASE_MODEL.md**
5. **325_API_SPECIFICATION.md**

وعند اكتمال هذه الطبقات، سيكون لدينا **نموذج بيانات مؤسسي كامل** يمكن لأي فريق برمجي استخدامه لبناء النظام، بغض النظر عن لغة البرمجة أو قاعدة البيانات أو نموذج الذكاء الاصطناعي المستخدم. وهذا سيكون الخطوة الحقيقية الأخيرة قبل الانتقال إلى التنفيذ البرمجي الفعلي.

## Prompt:
7/8/2026, 8:07:37 PM

التالي

## Response:
7/8/2026, 8:07:42 PM

ممتاز.

الآن نبدأ أول طبقة تنفيذية فعلية.

حتى الآن حددنا المفاهيم (Ontology).

لكن لا يمكن لأي Agent أو Workflow أو API أن يعمل حتى تصبح هذه المفاهيم **Schemas** قابلة للتنفيذ.

ولهذا أعتبر هذه الوثيقة من أهم الوثائق البرمجية في المشروع.

---

