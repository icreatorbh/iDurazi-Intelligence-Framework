# runtime/

The operational core of the IIF operating system: engine registry, global
configuration, and pipeline state model. This is the "control plane" that
ties `agents/`, `prompts/`, `pipelines/`, and `schemas/` together at
execution time. The design rationale for every engine listed here lives
in `docs/runtime/` (300-series) and `docs/architecture/300_iif_operating_system.md`.

| File | Purpose |
|---|---|
| [`runtime.config.yaml`](runtime.config.yaml) | Global settings: registries, memory model, event bus topics, orchestration defaults, validation policy. |
| [`engine_registry.json`](engine_registry.json) | The 13 system-level engines/protocols/standards (301–325 series, excluding the 10 individually-registered agents in `agents/`). |
| [`STATE_MODEL.md`](STATE_MODEL.md) | Document lifecycle states and pipeline/agent execution states. |

## How the layers fit together

```mermaid
flowchart TB
    subgraph SRC["Source of truth"]
        DOCS["docs/ — 103 finalized specification documents"]
    end

    subgraph META["metadata/"]
        REG["registry.json — front matter index"]
    end

    subgraph OPLAYER["Operational runtime layer (this build)"]
        AGENTS["agents/ — 10 agent contracts"]
        PROMPTS["prompts/ — prompt implementations"]
        SCHEMAS["schemas/json/ — JSON Schemas"]
        PIPELINES["pipelines/ — 5 workflow definitions"]
        RUNTIME["runtime/ — engine registry + config"]
    end

    subgraph GOV["Governance & quality"]
        GOVERNANCE["governance/ — policies"]
        QUALITY["quality/ — gates + reports"]
        OPERATIONS["operations/ — runbooks"]
    end

    DOCS -->|front matter| META
    META -->|drives| AGENTS
    DOCS -->|specifies| AGENTS
    DOCS -->|specifies| SCHEMAS
    AGENTS --> PROMPTS
    AGENTS --> PIPELINES
    SCHEMAS -.validates.-> AGENTS
    SCHEMAS -.validates.-> PIPELINES
    RUNTIME -->|orchestrates| PIPELINES
    PIPELINES -->|invokes| AGENTS
    GOVERNANCE -.governs.-> AGENTS
    QUALITY -.checks.-> OPLAYER
    OPERATIONS -.runbooks for.-> OPLAYER
```

## Runtime engines (system-level, not agent-level)

| ID | Code | Engine | Layer | Source |
|---|---|---|---|---|
| 301 | RTE | IIF Runtime Engine | core | [doc](../docs/runtime/301_runtime_engine.md) |
| 302 | WFE | IIF Workflow Engine | core | [doc](../docs/runtime/302_workflow_engine.md) |
| 303 | AGE | IIF Agent Engine | core | [doc](../docs/runtime/303_agent_engine.md) |
| 304 | CAT | IIF Agent Catalog | registry | [doc](../docs/runtime/304_agent_catalog.md) |
| 305 | ASS | Agent Specification Standard | standard | [doc](../docs/runtime/305_agent_specification_standard.md) |
| 311 | VFE | IIF Verification Engine | core | [doc](../docs/runtime/311_verification_engine.md) |
| 317 | RIE | IIF Research Intelligence Engine | core | [doc](../docs/runtime/317_research_intelligence_engine.md) |
| 318 | KRE | IIF Knowledge Reuse Engine | core | [doc](../docs/runtime/318_knowledge_reuse_engine.md) |
| 319 | POS | IIF Prompt Operating System | core | [doc](../docs/runtime/319_prompt_operating_system.md) |
| 320 | MOS | IIF Memory Operating System | core | [doc](../docs/runtime/320_memory_operating_system.md) |
| 323 | ACP | IIF Agent Communication Protocol | protocol | [doc](../docs/runtime/323_agent_communication_protocol.md) |
| 324 | EBA | IIF Event Bus Architecture | protocol | [doc](../docs/runtime/324_event_bus_architecture.md) |
| 325 | ROE | IIF Runtime Orchestration Engine | core | [doc](../docs/runtime/325_runtime_orchestration_engine.md) |

`engine_registry.json` is this table in machine-readable form; `agents/registry.json`
covers the 10 individually-specified agents separately, since agents and
engines have different contract shapes (an agent has a single mission and
inputs/outputs; an engine is infrastructure the agents run on).

## What this layer deliberately does not do

This is a **specification-grade scaffold**, not a running service. There is
no process listening on the event bus topics in `runtime.config.yaml`, and
no code that actually calls the Anthropic (or any) API using
`prompts/*.prompt.md`. That implementation is the natural next step once a
target runtime (a script, a service, an orchestration framework) is
chosen — this layer defines the contracts and configuration that
implementation would consume, so building it is wiring, not design.
