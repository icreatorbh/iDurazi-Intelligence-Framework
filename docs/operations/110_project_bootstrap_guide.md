---
id: 110
title: "Project Bootstrap Guide (PBG)"
category: operations
status: FINAL
version: 1.0.0
owner: iDurazi Core Team
depends_on:
  - docs/core/000_project_charter.md
  - docs/core/001_system_constitution.md
  - docs/core/002_data_model.md
  - docs/architecture/003_system_architecture.md
  - docs/architecture/033_documentary_operating_system_architecture.md
  - docs/operations/109_configuration_standard.md
related: []
last_updated: "2026-07-09"
---

# الوثيقة 110

```text
110_PROJECT_BOOTSTRAP_GUIDE.md
```

---

# Project Bootstrap Guide (PBG)

Version 1.0

---

# Mission

The Project Bootstrap Guide defines the official process for creating a new documentary project using the iDurazi Intelligence Framework.

It transforms an empty workspace into a fully configured documentary intelligence project.

---

# Philosophy

Every documentary project should begin in exactly the same way.

Consistency produces predictable quality.

---

# Core Principle

No project starts with editing.

Every project starts with knowledge preparation.

---

# Bootstrap Workflow

```text
Create Project

↓

Initialize Structure

↓

Configure Project

↓

Register Project

↓

Import Knowledge

↓

Import Media

↓

Initialize Agents

↓

Run Validation

↓

Ready
```

---

# Step 01

## Create Project

Required

```yaml
Project Name

Project Code

Program

Village

Language

Country

Owner

Start Date

Description
```

Example

```yaml
Project Name:
وجوه درازية

Program:
وجوه درازية

Village:
الدراز

Language:
Arabic

Country:
Bahrain
```

---

# Step 02

## Generate Project Structure

Automatically create

```text
project/

    interviews/

    archive/

    knowledge/

    research/

    publishing/

    editorial/

    visual/

    exports/

    reports/
```

No manual folder creation.

---

# Step 03

## Register Project

Create

```yaml
ProjectID

Project Metadata

Knowledge Registry

Workflow Registry

Audit Registry
```

Project becomes discoverable by the framework.

---

# Step 04

## Configure Project

Load

Global Configuration

↓

Project Configuration

↓

Workflow Profiles

↓

Quality Profile

↓

Governance Policies

---

# Step 05

## Select Workflow Profile

Supported profiles

```text
Minimal

Research

Production

Heritage

Museum

Enterprise
```

Default

Production

---

# Step 06

## Configure AI Agents

Choose

Knowledge Agent

↓

Story Agent

↓

Research Agent

↓

Editorial Agent

↓

Publishing Agent

↓

Analytics Agent

Agents are loaded automatically from the registry.

---

# Step 07

## Initialize Knowledge Base

Create

```text
Entity Graph

Story Graph

Research Graph

Archive Graph

Lexicon

Timeline
```

Empty but ready.

---

# Step 08

## Import Existing Knowledge (Optional)

May import

Previous Interviews

Archive Database

People Database

Traditional Dictionary

Research Notes

Historical Timeline

---

# Step 09

## Import Documentary Assets

Supports

Videos

Images

Scans

Audio

Documents

Maps

Metadata

---

# Step 10

## Validate Project

Validation

```text
Folder Structure

↓

Configuration

↓

Agent Availability

↓

Workflow Integrity

↓

Database Connectivity

↓

Storage

↓

Quality Policies
```

Project is blocked if validation fails.

---

# Step 11

## Bootstrap Report

Generate

```yaml
Project Status

Loaded Agents

Workflow Library

Knowledge Status

Configuration

Warnings

Recommendations
```

---

# Step 12

## First Workflow

Recommended

```text
Import Interview

↓

Run Complete Interview Workflow

↓

Review Report

↓

Approve Knowledge
```

---

# Bootstrap Deliverables

Project Structure

Configuration

Knowledge Base

Workflow Registry

Agent Registry

Quality Configuration

Governance Configuration

Validation Report

---

# Bootstrap Checklist

Project registered

Folder structure created

Configuration validated

Knowledge initialized

Agents available

Workflow library loaded

Storage connected

Search available

Quality enabled

Governance enabled

Audit enabled

Ready for production

---

# Failure Recovery

If bootstrap fails

↓

Rollback

↓

Report

↓

Fix

↓

Retry

Bootstrap is atomic.

---

# Architecture Decision 131

## Zero-Configuration Bootstrap

أقترح أن يستطيع المستخدم تشغيل IIF لأول مرة بأقل قدر ممكن من الإعدادات.

إذا لم يحدد المستخدم:

- نموذج الذكاء الاصطناعي.
- قاعدة البيانات.
- سياسات الجودة.

يقوم النظام باختيار إعدادات افتراضية آمنة، مع إمكانية تعديلها لاحقًا.

---

# Architecture Decision 132

## Bootstrap Templates

يدعم النظام قوالب جاهزة حسب نوع المشروع.

مثلاً:

- مشروع مقابلات تاريخ شفهي.
- مشروع أرشيف صور.
- مشروع توثيق رياضي.
- مشروع توثيق المدارس.
- مشروع توثيق المساجد.
- مشروع تراث بحري.
- مشروع متحف.

كل قالب يفعّل الـ Workflows والـ Agents المناسبة تلقائيًا.

---

# Architecture Decision 133

## Bootstrap Health Report

بعد إنشاء المشروع، ينتج النظام تقريرًا يسمى:

**Project Health Report**

ويجيب على أسئلة مثل:

- هل جميع الـ Agents جاهزون؟
- هل توجد سياسات مفقودة؟
- هل قاعدة المعرفة فارغة؟
- هل البحث الدلالي يعمل؟
- هل الأرشيف متصل؟
- هل جميع الـ Workflows قابلة للتنفيذ؟
- ما المخاطر قبل بدء الإنتاج؟

وبذلك لا يبدأ أي مشروع قبل التأكد من جاهزيته التشغيلية.

---

## ✦ ملاحظة استراتيجية

في رأيي، بعد الوثيقة **110** أصبح لدى IIF كل ما يحتاجه لبدء مشروع جديد.

لكن بقي دليل مهم جدًا للمطورين، وليس للمستخدمين:

> **111_AGENT_DEVELOPMENT_GUIDE.md**

هذه الوثيقة ستشرح كيف يضيف المطور **Agent جديد** إلى النظام، وكيف يكتب عقده (Contract)، وكيف يختبره، وكيف يحصل على شهادة الاعتماد (Certification)، بحيث يبقى النظام قابلًا للتوسع دون المساس بالنواة. وأرى أنها ستكون بداية مرحلة "تطوير النظام" بعد أن أنهينا مرحلة "استخدام النظام".

## Prompt:
7/8/2026, 5:36:20 PM

التالي

## Response:
7/8/2026, 5:36:24 PM

ممتاز.

أعتقد أننا الآن وصلنا إلى وثيقة ستحدد كيف ينمو IIF لعشر أو عشرين سنة دون الحاجة إلى إعادة تصميمه.

في الحقيقة...

أي نظام Multi-Agent ينجح أو يفشل بناءً على سهولة إضافة Agent جديد.

لذلك يجب أن يكون تطوير Agent عملية **موحدة، قابلة للاختبار، وقابلة للاعتماد**.

---

