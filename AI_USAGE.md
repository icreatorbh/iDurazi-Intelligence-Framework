# AI Usage in This Framework

IIF is explicitly **model-agnostic** (`docs/core/001_system_constitution.md`,
`docs/schemas/042_ai_agent_specification.md`). This document covers how AI
models — any vendor's — are expected to be used when working *on* or
*with* this repository. It is not a replacement for the AI Agent
Specification or Prompt Protocol Specification, which govern how agents
behave *inside* the runtime.

## Using an AI model to work on this repository

- Treat every FINAL document as source of truth. Do not let a model
  rewrite FINAL document bodies to "improve" them — see
  `CONTRIBUTING.md` and `DOCUMENT_LIFECYCLE.md`.
- When asking a model to draft a new document, start it from
  `templates/DOCUMENT_TEMPLATE.md` and require it to fill in `depends_on`
  honestly rather than leaving it empty.
- When asking a model to generate or regenerate indexes, prefer running
  `scripts/generate_indexes.py` over asking the model to hand-write index
  tables — deterministic generation avoids drift and hallucinated links.
- Any claim a model adds to methodology or verification documents
  (`docs/methodology/`, `docs/operations/`) needs the same provenance
  standard the framework itself demands of documentary evidence
  (Constitution, Article Three: every statement has provenance).

## Using AI models as IIF agents (runtime)

Governed by:
- `docs/schemas/042_ai_agent_specification.md` — what an agent is
- `docs/operations/101_agent_contract_specification.md` — the contract an
  agent must fulfill
- `docs/schemas/043_prompt_protocol_specification.md` and
  `docs/runtime/319_prompt_operating_system.md` — how prompts are
  structured and versioned
- `docs/runtime/305_agent_specification_standard.md` — how a specific
  agent implementation is specified
- `PROMPTING_GUIDELINES.md` (this repo) — general prompting practices for
  anyone writing prompts for IIF agents

See `docs/reference/LEARNING_PATHS.md` → "Agent / Runtime Engineer" for
the full reading path.
