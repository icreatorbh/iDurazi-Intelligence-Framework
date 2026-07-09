# Future Commands

Commands referenced in the build brief's examples, or implied by the
mission wording, but **not currently registered** because the certified
framework does not yet have a backing agent contract, workflow, or
schema for them. Per the build mandate — "If the repository cannot
support a command, do NOT create it. Instead document it as a future
command." — this file is that documentation.

Each entry below explains exactly what's missing, so a future build can
close the gap without re-deriving the analysis.

## create_reel

- **What it would do:** Generate a short-form video "reel" from a
  StoryPackage or KnowledgeObject.
- **What exists:** `docs/engines/019_graphics_intelligence_engine.md`,
  `docs/engines/020_graphic_component_framework.md`,
  `docs/engines/021_lower_third_engine.md` describe the relevant
  capabilities narratively.
- **What's missing:** No agent contract in `agents/*.agent.yaml` or
  entry in `agents/registry.json` implements any of these engines (see
  `agents/README.md` → "Scope note": only agents 306–316 have
  operational contracts). No pipeline stage produces a Reel-shaped
  output object, and no schema in `schemas/json/` defines one.
- **Closest existing command:** `produce_story`, which stops at
  `StoryPackage`.

## publish_episode

- **What it would do:** Publish a finished StoryPackage/episode to a
  distribution channel.
- **What exists:** `docs/engines/029_publishing_intelligence_engine.md`
  describes publishing intelligence narratively. The Approval Matrix
  (`governance/decision_rights_matrix.md`) already reserves "Publish
  story package" as Human ✅ + Committee ✅, so the governance shape is
  defined even though the mechanism isn't.
- **What's missing:** No agent contract, pipeline stage, or output
  schema for the act of publishing/distribution itself.
- **Closest existing command:** `produce_story`, which produces the
  `StoryPackage` that would eventually be published.

## archive_search

- **What it would do:** Search previously imported archive material or
  knowledge objects by query.
- **What exists:** `import_archive` ingests and extracts knowledge from
  archive material; `docs/runtime/318_knowledge_reuse_engine.md`
  describes knowledge reuse narratively.
- **What's missing:** No agent, pipeline, or schema defines a query/
  search operation over previously stored `KnowledgeObject[]`. The
  runtime's `institutional_memory` layer (`runtime/runtime.config.yaml`)
  is where this data would live, but no read/query interface is
  specified.

## verify_fact

- **What it would do:** Verify a single, standalone factual claim on
  demand.
- **What exists:** `EVA`, `SRA`, and `HVA` (Evidence, Source
  Reliability, and Historical Verification Agents) all exist and are
  ACTIVE.
- **What's missing:** In every pipeline that uses them
  (`pipelines/001...`, `pipelines/002...`), these three agents run only
  as internal stages, consuming pipeline-internal state — not as a
  standalone command with its own required-inputs contract. Exposing
  them as an independent command would mean inventing an input/output
  contract not present in `agents/312_eva.agent.yaml`,
  `agents/313_sra.agent.yaml`, or `agents/314_hva.agent.yaml`.

## build_timeline

- **What it would do:** Assemble or query a timeline for a person, place,
  or event independent of a specific interview.
- **What exists:** `TEA` (Timeline Extraction Agent) is ACTIVE and
  produces `TimelineEvent[]` as a stage of `new_interview`.
- **What's missing:** No standalone timeline-assembly or timeline-query
  command/agent exists outside that pipeline stage; `TEA`'s contract
  (`agents/309_tea.agent.yaml`) takes pipeline-internal inputs, not a
  free-standing "give me this person's timeline" request.

## generate_questions

- **What it would do:** Generate interview questions ahead of an
  interview.
- **What exists:** `docs/engines/007_interview_analysis_engine.md`
  describes interview analysis narratively.
- **What's missing:** No agent contract in `agents/registry.json`
  implements question generation. This falls in the same "described in
  `docs/runtime/304_agent_catalog.md`'s broader taxonomy but never given
  a dedicated 306–316-style specification" gap noted in
  `agents/README.md`.

## Closing this gap

Per `agents/README.md` → "Adding a new agent contract": each of the
above needs (1) a narrative specification in `docs/runtime/`, (2) a
registry entry and `.agent.yaml` contract, (3) a prompt template in
`prompts/`, and (4) a pipeline stage referencing it, before a command
here can be registered for it. `ROADMAP.md` in the base framework
already tracks extending agent coverage as follow-up work.
