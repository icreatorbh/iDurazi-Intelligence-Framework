# CURSOR.md — Using Cursor with This Framework

Guidance for Cursor (or similar IDE-embedded AI) editing this
repository.

## Scope of edits

Cursor operates directly on the filesystem, so the risk here isn't
routing a user request — it's silently modifying files that shouldn't
change. Before editing anything:

- Check the file's front matter (`.md` files under `docs/`) or header
  comment (`.yaml` files) for a status/provenance note. Files marked
  `status: FINAL` in the base framework, and files under this layer's
  `commands/`, `runtime/`, `COMMANDS.md`, and `START_HERE.md` once
  merged, are not scratch space.
- Never regenerate `docs/**/INDEX.md` or `metadata/registry.json` by
  hand-editing them. Run `python3 tools/cli.py regenerate` (the
  `regenerate_registries` command) instead — hand edits will drift from
  source front matter and fail the `index_consistency` /
  `metadata_registry_freshness` gates in `quality/QUALITY_GATES.md`.
- Never hand-edit `agents/registry.json` or `metadata/registry.json`
  without also updating the corresponding source file — these are
  derived/paired artifacts, not independent sources of truth.

## Before committing

Run, in order:

```bash
python3 tools/cli.py regenerate   # regenerate_registries command
python3 tools/cli.py check        # validate_framework command
```

Both must pass (exit 0) before a change touching `docs/`, `agents/`,
`pipelines/`, `schemas/json/`, or this operational layer's own files is
ready to commit. If `check` fails after `regenerate`, something in the
edit is inconsistent with its own front matter — fix the source, don't
patch the generated output.

## Adding a new command

If asked to implement a new command (e.g. one listed in
`FUTURE_COMMANDS.md`), the correct order is:

1. Add or locate the narrative spec in `docs/runtime/` (per
   `agents/README.md` → "Adding a new agent contract").
2. Add the agent contract (`agents/<id>_<code>.agent.yaml`) and registry
   entry (`agents/registry.json`).
3. Add a prompt template in `prompts/`.
4. Add or extend a `pipelines/*.pipeline.yaml` stage referencing the new
   agent.
5. Only then add `commands/<id>.command.yaml` and a
   `commands/command_registry.yaml` entry, and update
   `runtime/ocl/request_router.yaml` and `runtime/ocl/trigger_registry.yaml`.
6. Move the entry out of `FUTURE_COMMANDS.md`.

Skipping to step 5 without 1–4 recreates exactly the "invented command"
problem this build was instructed to avoid.

## Code intelligence notes

`schemas/json/*.schema.json` are draft-07 JSON Schema; validate against
them with any standard validator (`ajv`, `jsonschema`, etc.) rather than
hand-checking field presence. `metadata/build_registry.py` and
`scripts/generate_indexes.py` are the only scripts that should write to
`metadata/registry.json` and `docs/**/INDEX.md` respectively.
