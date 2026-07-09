# iDurazi Intelligence Framework (IIF)

A modular, model-agnostic documentary intelligence operating system for
turning interviews, oral history, and archival material into structured,
verifiable, reusable knowledge — and, from there, into published output
(articles, timelines, graphics, video lower-thirds, quote cards, and more).

This repository is the **operational framework** built around the project's
103 finalized design documents. The documents themselves are unedited
source-of-truth; this repo adds the structure, navigation, metadata, and
operational scaffolding needed to run it as a real, maintainable project.

## Start here

| I want to... | Go to |
|---|---|
| Understand what IIF is and how it fits together | [FRAMEWORK_OVERVIEW.md](FRAMEWORK_OVERVIEW.md) |
| See the system architecture | [ARCHITECTURE.md](ARCHITECTURE.md) |
| Get the docs running locally / set up a workspace | [INSTALLATION.md](INSTALLATION.md) |
| Do a 10-minute orientation | [QUICK_START.md](QUICK_START.md) |
| Browse every document by module | [docs/INDEX.md](docs/INDEX.md) |
| Follow a reading path for my role | [docs/reference/LEARNING_PATHS.md](docs/reference/LEARNING_PATHS.md) |
| See how documents depend on each other | [docs/reference/DEPENDENCY_GRAPH.md](docs/reference/DEPENDENCY_GRAPH.md) |
| Contribute a document or change | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Understand the operational runtime layer (agents, prompts, pipelines) | [runtime/README.md](runtime/README.md) |
| See registered AI agent contracts | [agents/README.md](agents/README.md) |
| Run a workflow end to end | [pipelines/README.md](pipelines/README.md) |
| See the production-readiness certification | [FINAL_QA_SUMMARY.md](FINAL_QA_SUMMARY.md) |
| Invoke the framework via natural-language commands | [START_HERE.md](START_HERE.md) and [COMMANDS.md](COMMANDS.md) |

## Repository layout

```
idurazi-framework-v1.2.0/
├── README.md                  you are here
├── LICENSE
├── CHANGELOG.md
├── ROADMAP.md
├── VERSIONING.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── GOVERNANCE.md
├── INSTALLATION.md
├── QUICK_START.md
├── ARCHITECTURE.md
├── FRAMEWORK_OVERVIEW.md
├── DOCUMENT_LIFECYCLE.md
├── QUALITY_STANDARD.md
├── AI_USAGE.md
├── PROMPTING_GUIDELINES.md
├── MEMORY_MODEL.md
├── QA_REPORT.md
├── RUNTIME_QA_REPORT.md        QA report for the operational runtime layer (v1.1.0)
├── RELEASE_NOTES.md
├── FRAMEWORK_CERTIFICATION.md   9-phase production certification (v1.1.1) — see FINAL_QA_SUMMARY.md
├── FINAL_QA_SUMMARY.md          one-page index into all certification reports
├── IMPROVEMENT_RECOMMENDATIONS.md
├── COMMANDS.md                  full command documentation (v1.2.0 Operational Command Layer)
├── START_HERE.md                 OCL bootstrap doc for any AI system/operator (v1.2.0)
├── FUTURE_COMMANDS.md            evaluated-and-rejected commands, with reasons (v1.2.0)
├── CLAUDE.md, CHATGPT.md, CURSOR.md, OPENCODE.md, CLINE.md, ROO.md   AI-tool integration notes (v1.2.0)
├── docs/
│   ├── INDEX.md               master index of all 103 documents
│   ├── core/                  charter, constitution, data model
│   ├── architecture/          system + subsystem architecture
│   ├── engines/                29 intelligence engines
│   ├── schemas/                object / data / API / prompt specs
│   ├── operations/             workflows, orchestration, QA, governance
│   ├── methodology/             documentary methodology (200-series)
│   ├── runtime/                 IIF OS runtime, agents, protocols (300-series)
│   ├── appendix/                institutional methodology pack
│   └── reference/               indexes, dependency graph, learning paths
├── runtime/                     operational control plane: engine registry, global config, state model, ocl/ (request router + trigger registry, v1.2.0)
├── agents/                      10 operational agent contracts (*.agent.yaml), derived from docs/runtime/306-316
├── commands/                     7 command definitions (*.command.yaml) + command_registry.yaml — the Operational Command Layer (v1.2.0)
├── prompts/                     runnable prompt implementations per agent, plus prompts/system/ base prompt
├── pipelines/                   5 workflow definitions (*.pipeline.yaml), derived from docs/operations/102
├── schemas/                     executable JSON Schemas (Draft-07), derived from docs/schemas/034-043
├── operations/                  runbooks: onboarding, releases, incidents, pipeline execution, document promotion
├── governance/                  decision rights matrix + policies, operationalizing docs/operations/106
├── metadata/                    registry.json — machine-readable front-matter index of all 103 documents
├── quality/                     quality gates, link/orphan checker, reports, review checklists
├── examples/                    one worked example: transcript → KnowledgeObject → Entity → provenance record
├── tools/                       tools/cli.py — single entry point over the maintenance scripts below
├── templates/                  reusable document/research/prompt templates
├── scripts/                    repo maintenance scripts (index/QA generation)
└── assets/                     diagrams and static assets
```

## Provenance

All content under `docs/` originates from the project's finalized document
set (`idurazi-final-docs/`, 103 documents, numbered 000–400). No document
body was rewritten, shortened, or translated during this reorganization —
only front matter was added, and files were moved into module folders.
See [docs/reference/DEPENDENCY_INDEX.md](docs/reference/DEPENDENCY_INDEX.md)
for full provenance and cross-reference detail, and
`QA_REPORT.md` for a verification pass over this restructuring.

## Status

This is **v1** of the operational framework: structure, navigation, and
metadata are complete for all 103 existing documents. Documents referenced
but never finalized in the source (gaps 044–100, 112–199, 220–299, 326–398,
401) are intentionally **not** invented here — see
[ROADMAP.md](ROADMAP.md) for how those gaps are tracked.

## Runtime layer (v1.1)

Built on top of v1 without modifying its document content: `runtime/`,
`agents/`, `prompts/`, `pipelines/`, `schemas/`, `operations/`,
`governance/`, `metadata/`, `quality/`, `examples/`, and `tools/` turn the
finalized specifications into a loadable operational scaffold — agent
contracts, prompt implementations, pipeline definitions, and JSON
Schemas, all traceable back to the `docs/` documents that specify them.
See [`runtime/README.md`](runtime/README.md) for the architecture
diagram and [`RUNTIME_QA_REPORT.md`](RUNTIME_QA_REPORT.md) for the
validation pass over this layer. This scaffold defines contracts and
configuration; it does not include a running service that calls an LLM
API — see "What this layer deliberately does not do" in
`runtime/README.md`.

## Certification (v1.1.1)

This repository has been through a 9-phase production-readiness audit
covering repository integrity, metadata, navigation, dependencies,
knowledge integrity, the runtime layer, AI-tool readiness, and
scalability. **Result: PASS WITH RECOMMENDATIONS, 94/100** — no
blocking issues found. See [`FINAL_QA_SUMMARY.md`](FINAL_QA_SUMMARY.md)
for the one-page result, or [`FRAMEWORK_CERTIFICATION.md`](FRAMEWORK_CERTIFICATION.md)
for the full scored breakdown and the nine underlying phase reports.

## Operational Command Layer (v1.2.0)

Built on top of v1.1.1 without modifying any existing document, agent,
pipeline, or schema: `commands/` and `runtime/ocl/` turn the runtime
layer's pipelines into 7 named, invocable commands — a public interface
between a natural-language request and the existing runtime. Every
command traces to a pipeline, agent chain, and schema that already
existed; nothing was invented at the architecture level. See
[`START_HERE.md`](START_HERE.md) for how to use it,
[`COMMANDS.md`](COMMANDS.md) for the full command reference, and
[`FUTURE_COMMANDS.md`](FUTURE_COMMANDS.md) for capabilities considered
and explicitly not implemented yet. See `RELEASE_NOTES.md` for the full
v1.2.0 release notes and migration path from v1.1.1.
#   i D u r a z i - I n t e l l i g e n c e - F r a m e w o r k  
 