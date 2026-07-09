# Memory Model

Summarizes how "memory" works across the framework and points to the
authoritative documents. This file does not define new behavior.

## Two distinct meanings of "memory" in this project

1. **Documentary memory** — the human subject-matter meaning: how oral
   history and personal memory are elicited, extracted, and handled as
   evidence. Authoritative source:
   `docs/methodology/202_memory_extraction_techniques.md`, alongside
   `docs/methodology/201_oral_history_interview_methodology.md`.

2. **System memory** — the runtime's persistent knowledge/state layer.
   Authoritative source:
   `docs/runtime/320_memory_operating_system.md` (Memory Operating
   System, MOS), which governs how the IIF runtime retains and reuses
   knowledge across sessions/agents, distinct from
   `docs/runtime/318_knowledge_reuse_engine.md` (reuse of finalized
   knowledge objects) and `docs/engines/028_knowledge_asset_management_engine.md`
   (asset-level management).

## Relationship

The system memory layer (320) exists to *store what documentary memory
extraction (202) produces*, once it has passed through knowledge
extraction (009) and verification (011). It is not a generic cache — same
provenance requirements apply as everywhere else in the framework.

See `docs/reference/DEPENDENCY_GRAPH.md` → Runtime module for how 320
relates to the rest of the runtime.
