# Framework Overview

## What IIF is

The iDurazi Intelligence Framework (IIF) is a documentary intelligence
operating system. It takes raw material from documentary production —
interviews, oral history, archival photographs, timelines, research — and
runs it through a pipeline of specialized **engines** and **agents** that
extract knowledge, verify it, connect it into a knowledge graph, and turn it
into publishable output.

It is **model-agnostic**: the framework defines contracts (schemas, agent
specifications, prompt protocols) that any capable AI model can implement,
rather than being built around one vendor's model.

## The two halves

The framework has two layers that show up throughout the document set:

1. **Documentary Operating System (DOSA)** — the conceptual/methodological
   layer: what a documentary intelligence system *should* do, grounded in
   real documentary practice (interviewing, listening, verification,
   archival methodology). This is `docs/methodology/` plus the early
   `docs/core/` and `docs/architecture/` documents.
2. **IIF Runtime** — the concrete operating system that implements DOSA:
   the runtime engine, workflow engine, agent engine, the agent catalog,
   and the individual agents (extraction, resolution, verification,
   discovery). This is `docs/runtime/`, numbered in the 300 series.

Between them sit the **engines** (`docs/engines/`, 29 documents) — each one
a specific intelligence capability (interview analysis, knowledge
extraction, verification, story intelligence, graphics, publishing,
analytics, and so on) — and the **schemas** (`docs/schemas/`) that every
engine and agent must speak.

## How a document (evidence) flows through the system

```mermaid
flowchart LR
    A[Interview / Archive Material] --> B[Ingestion Engine 008]
    B --> C[Interview Analysis Engine 007]
    C --> D[Knowledge Extraction Engine 009]
    D --> E[Relationship Engine 010]
    E --> F[Verification Engine 011]
    F --> G[Story Intelligence Engine 012]
    G --> H[Editorial / Editing Engines 014 016]
    H --> I[Graphics Engines 019-025]
    I --> J[Publishing Intelligence Engine 029]
    F -.verifies.-> D
    F -.verifies.-> E
```

This is the conceptual pipeline described across the 000–032 documents; the
300-series runtime documents describe how the same pipeline is actually
executed by agents, orchestrated over an event bus, and governed by
contracts.

## Module map

| Module | Docs | Answers |
|---|---|---|
| `core/` | 3 | What are we building and why? What must never be violated? |
| `architecture/` | 4 | How does the whole system fit together? |
| `engines/` | 29 | What specific intelligence capability does each engine provide? |
| `schemas/` | 12 | What is the exact shape of data moving between engines/agents? |
| `operations/` | 11 | How is this actually run — workflows, orchestration, QA, governance? |
| `methodology/` | 20 | What is the underlying documentary practice being encoded? |
| `runtime/` | 20 | How is the runtime, and each agent, implemented? |
| `appendix/` | 1 | Institutional reference material. |

See [docs/INDEX.md](docs/INDEX.md) for the full per-document breakdown and
[ARCHITECTURE.md](ARCHITECTURE.md) for the system diagram.

## Known gaps

Five ranges of document numbers were referenced in the original design
conversation but never finalized as standalone documents (044–100, 112–199,
220–299, 326–398, 401). Per the project's own rules, nothing was invented
to fill these gaps. They are tracked in [ROADMAP.md](ROADMAP.md) and
`docs/appendix/` retains the original evidence trail
(`MISSING_OR_UNFINALIZED.md`, preserved unmodified — see
[docs/reference/DEPENDENCY_INDEX.md](docs/reference/DEPENDENCY_INDEX.md)).
