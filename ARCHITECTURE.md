# Architecture

This document summarizes the architecture described across
`docs/architecture/` (003, 033, 300, 399) and `docs/core/`. It does not add
new technical claims — it is a navigational summary. For authoritative
detail, read the linked source documents.

## System diagram

```mermaid
graph TB
    subgraph Core["Core (docs/core)"]
        C000[000 Project Charter]
        C001[001 System Constitution]
        C002[002 Data Model]
    end

    subgraph Arch["Architecture (docs/architecture)"]
        A003[003 System Architecture]
        A033[033 Documentary OS Architecture]
        A300[300 IIF Operating System]
        A399[399 Execution Blueprint]
    end

    subgraph Engines["Engines (docs/engines, 29 docs)"]
        E["Interview → Extraction → Relationship →<br/>Verification → Story → Editorial → Publishing"]
    end

    subgraph Schemas["Schemas (docs/schemas, 12 docs)"]
        S["Unified Object / Entity / Relationship /<br/>Event / DB / API / Prompt Protocol"]
    end

    subgraph Runtime["Runtime (docs/runtime, 20 docs)"]
        R["Runtime Engine, Workflow Engine, Agent Engine,<br/>Agent Catalog, 10 named Agents, Event Bus, ACP"]
    end

    subgraph Ops["Operations (docs/operations, 11 docs)"]
        O["Orchestration, QA, Governance,<br/>Config, Bootstrap"]
    end

    Core --> Arch
    Arch --> Engines
    Arch --> Runtime
    Schemas --> Engines
    Schemas --> Runtime
    Engines --> Ops
    Runtime --> Ops
    Ops --> Out[Published Output]
```

## Layer responsibilities

- **Core** — the constitution and data model everything else must obey.
  Read first, always. See `docs/core/001_system_constitution.md`.
- **Architecture** — how the pieces below fit together, at two levels:
  the documentary operating system concept (033) and the concrete IIF
  runtime (300), tied together by the overall system architecture (003)
  and execution blueprint (399).
- **Engines** — 29 single-purpose intelligence capabilities. Each is
  independently specified (`docs/engines/`) and consumes/produces objects
  defined in `docs/schemas/`.
- **Schemas** — the contracts. Unified Object Specification, Entity,
  Relationship, Knowledge Object, Event, Database, API, Event Bus, AI
  Agent, and Prompt Protocol specifications, plus the ontology and JSON
  Schema library.
- **Runtime** — the actual IIF operating system: runtime engine, workflow
  engine, agent engine, agent catalog, and 10 concrete agents
  (knowledge extraction, entity resolution, relationship extraction,
  timeline extraction, story discovery, evidence/source/historical/
  community/identity verification), communicating over an event bus via
  the Agent Communication Protocol.
- **Operations** — how it's actually run: orchestration, QA framework,
  governance framework, file/config standards, bootstrap and agent
  development guides.

## Full dependency graph

See [docs/reference/DEPENDENCY_GRAPH.md](docs/reference/DEPENDENCY_GRAPH.md)
for a per-module Mermaid graph generated from each document's declared
`depends_on` front matter, and
[docs/reference/DEPENDENCY_INDEX.md](docs/reference/DEPENDENCY_INDEX.md)
for the full forward/reverse dependency listing.
