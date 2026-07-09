---
id: 002
title: "Data Model"
category: core
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/001_system_constitution.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 002

```text
002_DATA_MODEL.md
```

---

# الهدف

هذه الوثيقة لا تتحدث عن Claude أو ChatGPT.

بل تجيب عن سؤال واحد:

> **ما هي المعلومة داخل iDurazi؟**

قبل أن نستخرج أي شيء، يجب أن نحدد **أنواع الكيانات (Entities)**، وعلاقاتها، وما الذي يمكن أن ينتج عنها.

---

# 1. المبادئ الأساسية

## Rule 001

Everything is an Entity.

كل شيء يُذكر في المقابلة يجب أن يكون قابلاً للتحويل إلى كيان (Entity).

مثال:

- شخص
- مكان
- سنة
- قصة
- صورة
- حدث
- مهنة
- مثل شعبي
- لقب
- مؤسسة
- وثيقة
- سؤال
- اقتباس

---

## Rule 002

No orphan entities.

لا يجوز وجود كيان غير مرتبط.

مثلاً:

> "الدراز"

يجب أن يرتبط بـ:

- الأشخاص
- الأحداث
- السنوات
- الصور
- الوثائق
- الحلقات

---

# 2. أنواع الكيانات (Entity Types)

هذه ستكون القاموس الرسمي للنظام.

## Human

أي شخص.

مثال:

- الضيف
- المذيع
- لاعب
- معلم
- صياد
- مؤرخ

خصائصه:

```text
Name

Aliases

Birth

Death

Occupation

Organizations

Locations

Stories

Images

Videos

Documents

Quotes

Related People

Episodes

Confidence Score
```

---

## Place

أي مكان.

مثلاً:

- الدراز
- المنامة
- البحر
- البرحة
- المدرسة

خصائصه:

```text
Name

Coordinates (if known)

Alternative Names

Related People

Events

Photos

Maps

Drone Shots

Historical Importance
```

---

## Event

أي حدث.

مثلاً:

- بطولة
- وفاة
- افتتاح
- فيضان
- هجرة
- تأسيس

---

## Organization

مثلاً:

- نادي
- مدرسة
- مأتم
- جمعية
- وزارة

---

## Occupation

مثلاً:

- صياد
- معلم
- نجار
- حداد

---

## Object

أي شيء مادي.

مثلاً:

- شبكة
- قارب
- قارورة
- كتاب
- كاميرا
- كأس

---

## Document

أي وثيقة.

مثل:

- صورة
- شهادة
- عقد
- رسالة
- صحيفة

---

## Quote

أي اقتباس.

لكن ليس مجرد نص.

بل كيان.

خصائصه:

```text
Speaker

Timestamp

Emotion

Topic

Importance

Suitable Platforms

Image Candidate
```

---

## Story

وهذا أهم كيان في النظام.

القصة ليست فقرة.

القصة كائن مستقل.

مثلاً:

```text
Story

↓

Title

↓

Beginning

↓

Conflict

↓

Peak

↓

Ending

↓

People

↓

Locations

↓

Images

↓

Reels

↓

Posts

↓

Score
```

---

# 3. العلاقات (Relationships)

كل كيان يجب أن يرتبط بكيانات أخرى.

مثلاً:

```text
Person

↓

Lives In

↓

Place
```

---

```text
Person

↓

Worked At

↓

Organization
```

---

```text
Story

↓

Contains

↓

Quote
```

---

```text
Story

↓

Occurred At

↓

Place
```

---

```text
Story

↓

Occurred In

↓

Year
```

---

# 4. أنواع الأدلة (Evidence Types)

كل معلومة يجب أن يكون لها مصدر.

أنواع الأدلة:

- تصريح مباشر من الضيف.
- وثيقة معروضة.
- صورة أرشيفية.
- مرجع خارجي.
- معلومة تحتاج تحقق.
- استنتاج تحليلي.

ولا يجوز الخلط بينها.

---

# 5. درجات الثقة (Confidence Levels)

كل كيان يحصل على درجة ثقة.

مثلاً:

- **Confirmed** — مؤكد.
- **Likely** — مرجح.
- **Possible** — محتمل.
- **Unverified** — غير متحقق.
- **Conflicting** — متعارض.

وهذا مهم جدًا حتى لا تتحول قاعدة المعرفة إلى حقائق غير موثقة.

---

# 6. مبدأ مهم جدًا

**المقابلة ليست الناتج النهائي.**

بل هي **مصدر بيانات خام (Raw Knowledge Source)**.

والهدف من IIF هو تحويلها إلى:

```text
Interview

↓

Entities

↓

Relationships

↓

Knowledge Graph

↓

Stories

↓

Assets

↓

Production

↓

Publishing

↓

Archive

↓

Long-Term Memory
```

---

# 7. ما الذي ينتج عن كل كيان؟

هنا تبدأ قوة النظام.

مثال:

| الكيان | يمكن إنتاجه |
|--------|-------------|
| Person | بطاقة شخصية، Reel، سيرة مختصرة، صورة AI، صفحة أرشيف |
| Place | خريطة، B-roll، Drone، منشور تاريخي، Carousel |
| Event | Timeline، وثائقي قصير، إنفوجرافيك، Reel |
| Quote | Quote Card، Story، Reel، Short |
| Story | حلقة، مقال، Reel، إعادة تمثيل، Podcast |
| Object | صورة توضيحية، شرح، AI Reconstruction |
| Document | ترميم، تحليل، مقارنة، منشور أرشيفي |

---

## قرار معماري جديد (Architecture Decision 001)

أقترح أن نضيف وثيقة اسمها:

```text
003_ENTITY_CATALOG.md
```

هذه الوثيقة ستكون **الفهرس الرسمي لجميع أنواع الكيانات** التي يعرفها النظام.

بدل أن تكون الأنواع مبعثرة داخل الوحدات المختلفة، سيكون لدينا "قاموس مركزي" يمكن لأي Engine الرجوع إليه.

**لماذا أراه مهمًا؟**

لأن مستقبلًا قد تضيف أنواعًا جديدة مثل:
- أغنية شعبية.
- قصيدة.
- مصطلح لهجي.
- عادة اجتماعية.
- وصفة تقليدية.
- مباراة.
- فريق.

بدل تعديل كل الوحدات، ستضيف النوع الجديد مرة واحدة في **Entity Catalog**، وجميع المحركات ستعرفه تلقائيًا. وهذا يجعل IIF أقرب إلى منصة قابلة للتوسع، وليس مجرد مجموعة ملفات Markdown.

## Prompt:
7/8/2026, 4:35:28 PM

التالي

## Response:
7/8/2026, 4:35:33 PM

ممتاز.

الآن نصل إلى الوثيقة التي أعتبرها **القلب الحقيقي للنظام**.

الوثائق السابقة عرّفت "ما هو النظام؟" و"ما هي البيانات؟"

أما هذه الوثيقة فتجيب عن السؤال:

> **كيف يفكر النظام؟**

---

