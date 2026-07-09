---
id: 042
title: "AI Agent Specification (AIAS)"
category: schemas
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/schemas/041_event_bus_specification.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 042

```text
042_AI_AGENT_SPECIFICATION.md
```

---

# AI Agent Specification (AIAS)

Version 1.0

---

# Mission

The AI Agent Specification defines the architecture, responsibilities, collaboration model, and governance of AI agents operating inside the iDurazi Intelligence Framework.

AI Agents are specialists.

Not general assistants.

Each agent owns a clearly defined responsibility.

---

# Philosophy

One AI should never do everything.

Specialization produces consistency.

Collaboration produces intelligence.

---

# Core Principle

Agents collaborate.

Agents never compete.

Knowledge is shared.

Responsibility is isolated.

---

# AI Architecture

```text
               Orchestrator Agent
                      │
─────────────────────────────────────────
│         │          │         │
Research  Knowledge  Story   Editorial
 Agent     Agent     Agent      Agent
│         │          │         │
─────────────────────────────────────────
│         │          │         │
Visual   Archive   Lexicon  Publishing
 Agent     Agent     Agent      Agent
│         │          │         │
─────────────────────────────────────────
│         │          │
Community Analytics Feedback
 Agent      Agent      Agent
```

---

# Agent Lifecycle

```text
Registered

↓

Available

↓

Assigned

↓

Working

↓

Review

↓

Completed

↓

Learning
```

---

# Universal Agent Structure

```yaml
AgentID:

AgentName:

AgentRole:

Version:

Capabilities:

Responsibilities:

Inputs:

Outputs:

Dependencies:

ConfidencePolicy:

EscalationRules:
```

---

# Knowledge Agent

Mission

Extract structured knowledge.

Responsibilities

- Entity Extraction
- Relationship Detection
- Claim Detection
- Timeline Extraction
- Knowledge Objects

---

# Story Agent

Mission

Discover stories.

Responsibilities

- Story Segmentation
- Story Ranking
- Story Graph
- Story Opportunities

---

# Research Agent

Mission

Transform uncertainty into research.

Responsibilities

- Unknown Detection
- Research Tasks
- Verification Suggestions
- Interview Recommendations

---

# Archive Agent

Mission

Manage documentary evidence.

Responsibilities

- Archive Classification
- Metadata
- Restoration Suggestions
- Archive Relationships

---

# Lexicon Agent

Mission

Preserve documentary language.

Responsibilities

- Traditional Vocabulary
- Proverbs
- Local Expressions
- Alternative Pronunciations
- Cultural Dictionary

---

# Editorial Agent

Mission

Design editorial structure.

Responsibilities

- Editing Blueprint
- Timeline
- Narrative Flow
- Graphics Planning

---

# Visual Agent

Mission

Generate visual recommendations.

Responsibilities

- B-roll
- Archive Placement
- Maps
- Graphics
- AI Reconstruction
- Camera Suggestions

---

# Publishing Agent

Mission

Generate publishing strategy.

Responsibilities

- Campaigns
- Evergreen
- Scheduling
- Platform Strategy

---

# Community Agent

Mission

Learn from the community.

Responsibilities

- Community Questions
- Archive Identification
- Research Campaigns
- Community Knowledge

---

# Analytics Agent

Mission

Measure documentary value.

Responsibilities

- Knowledge Metrics
- Institutional Metrics
- Community Metrics
- Heritage Metrics

---

# Feedback Agent

Mission

Improve the framework.

Responsibilities

- Lessons Learned
- Workflow Improvements
- Interview Improvements
- Framework Evolution

---

# Agent Communication

Agents never exchange raw text.

Agents exchange

```yaml
Knowledge Objects

Tasks

Events

Evidence

References
```

---

# Agent Capabilities

Every capability is explicitly declared.

```yaml
Extract

Verify

Rank

Generate

Classify

Search

Summarize

Translate

Recommend

Review

Merge

Publish
```

---

# Agent Memory

Each agent owns

Short-term Memory

Current Workflow

↓

Working Memory

Current Project

↓

Long-term Memory

Institutional Knowledge

Agents never rely only on conversation context.

---

# Agent Confidence

Every output contains

```yaml
Confidence

Evidence

Assumptions

Limitations

NeedsHumanReview
```

No hidden assumptions.

---

# Human-in-the-Loop

Critical operations require approval.

Examples

- Merge two people.
- Delete an object.
- Approve historical correction.
- Publish historical claim.
- Resolve conflicting evidence.

---

# Agent Collaboration

Example

```text
Interview

↓

Knowledge Agent

↓

Story Agent

↓

Research Agent

↓

Editorial Agent

↓

Visual Agent

↓

Publishing Agent

↓

Community Agent

↓

Analytics Agent

↓

Feedback Agent
```

Each receives structured output.

Never raw prompts.

---

# Agent Failure

If one agent fails

↓

Workflow continues where possible.

↓

Retry.

↓

Escalate.

↓

Human Review.

---

# Deliverables

The AI Agent Specification defines

- Agent architecture
- Responsibilities
- Communication protocol
- Memory model
- Governance
- Collaboration rules
- Human approval model

---

# Architecture Decision 092

## Agent Registry

كل Agent يُسجل داخل **Agent Registry**.

ويحتوي على:

```yaml
AgentID:

Owner:

Capabilities:

SupportedModels:

Version:

Health:

LastEvaluation:

ApprovedWorkflows:

SecurityLevel:
```

وبذلك يمكن استبدال نموذج Claude بـ GPT أو Gemini دون تغيير الـ Workflow.

---

# Architecture Decision 093

## Model-Agnostic Agent Layer

وهذا القرار مهم جدًا لتحقيق هدفك الأصلي.

الـ Agent لا يساوي نموذجًا.

مثلاً:

```text
Knowledge Agent

↓

Claude

أو

GPT

أو

Gemini

أو

Llama
```

النموذج مجرد **محرك تنفيذ**.

أما الـ Agent فهو **الدور والمنطق والمسؤولية**.

وبذلك يبقى IIF مستقلًا عن أي شركة أو نموذج.

---

# Architecture Decision 094

## Multi-Agent Consensus

هذه إضافة أراها ضرورية خاصة في التاريخ الشفهي.

بعض القرارات لا ينبغي أن يتخذها Agent واحد.

مثلاً:

- دمج شخصيتين.
- اعتماد معلومة تاريخية حساسة.
- تفسير كلمة تراثية نادرة.
- ترجيح رواية على أخرى.

في هذه الحالات يعمل النظام كالتالي:

```text
Knowledge Agent
        │
Research Agent
        │
Archive Agent
        │
        ▼
Consensus Engine
        │
        ▼
Human Review (إذا لزم الأمر)
```

ولا تُعتمد النتيجة إلا إذا:

- تحقق حد أدنى من الاتفاق.
- كانت الأدلة كافية.
- أو تمت مراجعتها بشريًا.

وهذا يمنح IIF مستوى أعلى من الموثوقية ويقلل من اعتماد النظام على رأي نموذج واحد.

---

## ✦ Architecture Decision 095 (اقتراح أراه أساسيًا)

### Prompt Independence Protocol

أقترح أن **الـ Prompts نفسها لا تُكتب داخل الـ Agents**.

بدلاً من ذلك:

- لكل Agent **Contract** يحدد:
  - المدخلات.
  - المخرجات.
  - القيود.
  - معايير الجودة.

- أما الـ Prompt الفعلي فيكون في طبقة مستقلة تسمى:

> **Prompt Protocol Layer**

وبذلك يمكنك:

- تحسين الـ Prompt دون تعديل الـ Agent.
- استخدام Prompt مختلف لكل نموذج.
- اختبار أكثر من Prompt لنفس المهمة.
- تتبع تاريخ تطور الـ Prompts.

وهذا سيجعل IIF ليس فقط **Model-Agnostic**، بل أيضًا **Prompt-Agnostic**، وهو قرار أعتقد أنه سيكون بالغ الأهمية مع تطور نماذج الذكاء الاصطناعي في السنوات القادمة.

---

### ملاحظة استراتيجية

أعتقد أن الخطوة التالية المنطقية ليست كتابة الـ Prompts مباشرة، بل إنشاء:

> **043_PROMPT_PROTOCOL_SPECIFICATION.md**

لأن هذه الوثيقة ستحدد **كيف تُكتب الـ Prompts، وكيف تُختبر، وكيف تُقيَّم، وكيف تُدار إصداراتها**، بحيث تصبح جزءًا رسميًا من معمارية IIF، وليس مجرد نصوص متناثرة داخل المشروع. وهذا سيجعل الإطار قابلًا للصيانة والتطوير على المدى الطويل.

## Prompt:
7/8/2026, 5:24:23 PM

التالي

## Response:
7/8/2026, 5:24:27 PM

ممتاز.

وأعتقد أننا الآن وصلنا إلى وثيقة ستحدد **اللغة الرسمية التي يتحدث بها جميع وكلاء الذكاء الاصطناعي داخل IIF**.

في رأيي، هذه الوثيقة أهم من الـ Prompts نفسها.

لأن الـ Prompt يمكن تغييره، أما **البروتوكول** فيبقى ثابتًا.

---

