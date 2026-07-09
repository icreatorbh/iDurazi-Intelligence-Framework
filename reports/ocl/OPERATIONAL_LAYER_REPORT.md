# Operational Layer Report

## What was built

The Operational Command Layer (OCL) for `idurazi-framework-certified-v1`
— a public interface layer that lets a user or client issue natural
requests and have them routed into the certified framework's existing
runtime, without modifying, redesigning, or regenerating anything in the
base framework.

## What was NOT touched

Per the build mandate, nothing in the base framework was modified:

- No file under `idurazi-framework-certified-v1/docs/`, `agents/`,
  `pipelines/`, `schemas/`, `runtime/`, `governance/`, `quality/`,
  `metadata/`, `templates/`, `prompts/`, `examples/`, or `operations/`
  was edited.
- No new agent, pipeline, or schema was created inside the base
  framework — every command in this layer wraps an existing one.

All output lives in the new, separate `idurazi-operational-layer-v1/`
package (this deliverable).

## What was built, by phase

| Phase | Deliverable | Status |
|---|---|---|
| 1 | Repository analysis (agents, pipelines, schemas, governance, tooling) | Complete |
| 2 | Command discovery from real capabilities only | Complete — 7 commands (5 documentary + 2 maintenance) |
| 3 | `commands/command_registry.yaml` | Complete |
| 4 | Per-command `commands/<id>.command.yaml` (×7) | Complete |
| 5 | `runtime/request_router.yaml` | Complete |
| 6 | `runtime/trigger_registry.yaml` | Complete |
| 7 | `COMMANDS.md` | Complete |
| 8 | `START_HERE.md` | Complete |
| 9 | `CLAUDE.md`, `CHATGPT.md`, `CURSOR.md`, `OPENCODE.md`, `CLINE.md`, `ROO.md` | Complete |
| 10 | Validation (this report + 3 others) | Complete |

## Commands registered

Five documentary-production commands, each mapped 1:1 to one of the
five pipelines already defined in `pipelines/*.pipeline.yaml`:

1. `new_interview` → WTL-001 (Complete Interview Intelligence)
2. `import_archive` → WTL-002 (Archive Intelligence)
3. `discover_lexicon` → WTL-003 (Lexicon Discovery)
4. `produce_story` → WTL-004 (Story Production)
5. `submit_community_knowledge` → WTL-005 (Community Knowledge Collection)

Two maintenance commands, wrapping the existing `tools/cli.py` entry
points:

6. `validate_framework` → `tools/cli.py check`
7. `regenerate_registries` → `tools/cli.py regenerate`

## Commands explicitly NOT registered

Six commands suggested by the build brief's own examples were evaluated
and found to have no backing implementation in the certified framework:
`create_reel`, `publish_episode`, `archive_search`, `verify_fact`,
`build_timeline`, `generate_questions`. Each is documented in
`FUTURE_COMMANDS.md` with the specific gap (missing agent contract,
missing schema, or missing standalone-invocation contract) that would
need to be closed before it could be registered.

## Design decisions worth noting

- **One command per pipeline, not per stage.** Pipeline stages (e.g.
  `knowledge_extraction`, `evidence_verification`) are not exposed as
  independent commands, because their agents' contracts
  (`agents/*.agent.yaml`) define pipeline-internal inputs, not
  standalone request contracts. This is also why `verify_fact` and
  `build_timeline` were rejected rather than registered against
  individual stages.
- **Governance fields are copied, not reinterpreted.** Every command's
  `governance` and `permissions` block quotes
  `governance/decision_rights_matrix.md` directly rather than
  paraphrasing it, so the two can't drift silently.
- **Maintenance commands included.** `validate_framework` and
  `regenerate_registries` aren't documentary-production commands, but
  Phase 1/2 instructions call for deriving commands from every real,
  existing user operation, and `tools/cli.py` is exactly that.
