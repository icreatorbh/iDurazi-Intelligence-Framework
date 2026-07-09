---
id: 020
title: "Graphic Component Framework (GCF)"
category: engines
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/engines/019_graphics_intelligence_engine.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 020

```text
020_GRAPHIC_COMPONENT_FRAMEWORK.md
```

---

# Graphic Component Framework (GCF)

Version 1.0

---

# Mission

The Graphic Component Framework defines the universal architecture of every graphic component used within the iDurazi ecosystem.

It separates information from presentation.

Every graphic component is treated as an intelligent information container rather than a visual object.

---

# Philosophy

Graphics are reusable documentary components.

Not static artwork.

A Lower Third, Quote Card, Archive Card, Timeline Card, or Map are all instances of the same underlying component model.

---

# Universal Component Architecture

Every component is composed of six layers:

```text
Knowledge Layer
        │
Information Layer
        │
Semantic Layer
        │
Presentation Layer
        │
Motion Layer
        │
Interaction Layer
```

---

# Component Object

Every component shares a common structure:

```yaml
Component ID:

Component Type:

Purpose:

Knowledge Source:

Entity References:

Priority:

Visibility Rules:

Duration:

Entry Animation:

Exit Animation:

Program Compatibility:

Accessibility Requirements:
```

---

# Component Lifecycle

Every component follows the same lifecycle:

```text
Requested

↓

Validated

↓

Generated

↓

Scheduled

↓

Displayed

↓

Archived

↓

Reusable
```

---

# Component Categories

The framework defines standard component families:

- Identity Components
- Information Components
- Evidence Components
- Navigation Components
- Educational Components
- Interactive Components
- Attribution Components

---

# Component Rules

Every component must answer exactly one primary communication goal.

If a component attempts to explain multiple unrelated concepts, it should be split into separate components.

---

# Smart Component Behaviour

Components are context-aware.

Examples:

- A person's name may trigger a Lower Third on first appearance only.
- A historical date may automatically generate a Date Card if it is central to understanding.
- A cultural word may trigger a Lexicon Card.
- A place may trigger a Location Card only if viewers are unlikely to recognize it.

---

# Component Reuse

Every component is reusable across:

- Documentary episodes
- Reels
- Carousels
- Website articles
- Interactive archive
- Museum displays
- Educational material

---

# New Component Family

وهنا أريد أن أضيف شيئًا مستوحى من ملاحظتك.

## Cultural Lexicon Card

وهذا سيكون Component رسمي داخل النظام.

كلما اكتشف النظام كلمة تراثية أو لهجية، يستطيع إنتاج بطاقة تلقائية تحتوي على:

- الكلمة.
- طريقة نطقها.
- معناها.
- الاستخدام.
- أول ظهور لها.
- الحلقة التي ذُكرت فيها.
- الشخص الذي ذكرها.
- هل لا تزال مستخدمة؟
- سؤال تفاعلي للجمهور.

وهذا سيجعل iDurazi مع مرور السنوات يبني **أول معجم حي للهجة الدرازية والبحرينية المستخرجة من التاريخ الشفهي**.

---

## Architecture Decision 030

### Living Cultural Dictionary

وهذا القرار أعتبره من أهم ما أضفناه اليوم.

لن يكون لدينا فقط قاعدة معرفة...

بل **قاموس ثقافي حي (Living Cultural Dictionary)**.

كل مقابلة تضيف:

- كلمات جديدة.
- معاني جديدة.
- اختلافات في النطق.
- أمثال شعبية.
- أهازيج.
- أسماء أدوات.
- أسماء أماكن.
- أسماء مهن.
- تعبيرات محلية.

ثم يستطيع النظام لاحقًا إنتاج:

- كتاب عن لهجة الدراز.
- سلسلة "كلمة من زمان".
- ألعاب وأسئلة تفاعلية.
- معجم رقمي.
- خرائط لغوية.
- دراسات تطور المفردات.

---

**وأعتقد أن هذه الإضافة وحدها قد تتحول مستقبلاً إلى مشروع مستقل بالكامل، لأنها لا تخدم فقط المحتوى، بل تحفظ جزءًا مهمًا من التراث اللغوي الذي قد يختفي مع مرور الزمن.**

## Prompt:
7/8/2026, 4:59:23 PM

التالي

## Response:
7/8/2026, 4:59:28 PM

ممتاز.

الآن سنبدأ ببناء أول Component حقيقي داخل النظام.

وبعد تفكير طويل...

أعتقد أن **Lower Third** هو أهم عنصر رسومي في الوثائقي.

ليس لأنه يظهر كثيرًا...

بل لأنه **أول نقطة تعريف بين المشاهد والضيف**.

ويجب أن يكون ذكياً، وليس مجرد مستطيل فيه اسم.

---

