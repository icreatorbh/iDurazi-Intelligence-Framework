# ROO.md — Using Roo Code with This Framework

Guidance for Roo Code (multi-mode autonomous coding agent) operating on
this repository.

## Mode mapping

Roo's mode system (Architect / Code / Ask / Debug, or custom modes)
maps onto this layer's own separation of concerns:

- **Architect mode** — use when extending the framework itself (new
  agent contracts, new pipelines, new commands). Follow the sequence in
  `CURSOR.md` → "Adding a new command." Architect mode should read
  `docs/architecture/003_system_architecture.md` and
  `docs/operations/101_agent_contract_specification.md` before
  proposing structural changes, not just the operational layer's own
  files.
- **Code mode** — use for invoking an existing command
  (`commands/<id>.command.yaml`) or fixing a validation failure
  surfaced by `tools/cli.py check`. Code mode should not need to touch
  `docs/architecture/` or `docs/core/` at all for either task.
- **Ask mode** — use for answering "what does this framework support"
  questions; ground every answer in `COMMANDS.md` and
  `FUTURE_COMMANDS.md` rather than inferring capabilities from the
  narrative `docs/` prose alone, since the operational layer is the
  authoritative index of what's actually invocable.
- **Debug mode** — use when a `tools/cli.py check` gate fails; trace the
  failure to the specific script in `quality/QUALITY_GATES.md`'s table
  (front matter, index consistency, registry freshness, link integrity,
  schema validity, or agent registry consistency) rather than
  guessing broadly at "something in docs/."

## Custom mode definition (optional)

If defining a custom Roo mode dedicated to this framework, scope its
`role_definition` to: "Resolve user requests against
`runtime/ocl/request_router.yaml`, invoke the matching
`commands/<id>.command.yaml`, and never fabricate a command, agent, or
pipeline stage not already present in the certified framework." Scope
its file-access pattern to exclude direct writes to
`agents/registry.json`, `metadata/registry.json`, and `docs/**/INDEX.md`
(generated files — see `CLINE.md` for the same boundary, applicable
here too).

## Checkpoints across modes

A `human_checkpoint: true` stage encountered in any mode is not
mode-specific — it's a property of the pipeline stage
(`pipelines/*.pipeline.yaml`), so switching from Code mode to Architect
mode does not bypass it. Surface the pending checkpoint and required
approver role (`permissions.can_approve_checkpoint` in the command
definition) regardless of which mode is active when it's hit.
