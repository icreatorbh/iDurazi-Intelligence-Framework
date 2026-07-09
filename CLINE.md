# CLINE.md — Using Cline with This Framework

Guidance for Cline (autonomous VS Code coding agent) operating on this
repository.

## Plan before executing

Cline's plan/act split maps naturally onto this layer's own structure:
use the **plan** phase to resolve which command applies
(`runtime/ocl/request_router.yaml` → `commands/<id>.command.yaml`) and read
its `inputs.required` list, then use the **act** phase only to gather
those inputs and, if editing the repository itself, make the change.
Don't let the act phase reach for a pipeline or agent that wasn't
identified during planning — every command's `agent_chain` is fixed by
its backing pipeline file, not something to improvise mid-task.

## File permission boundaries

Cline will ask before editing files outside an approved set — configure
that approval boundary along these lines:

- **Safe to propose edits to directly:** new files under `commands/`,
  `runtime/`, this layer's own reports, or new documents started from
  `templates/DOCUMENT_TEMPLATE.md` with `status: DRAFT`.
- **Requires explicit human confirmation even if Cline is "sure":**
  anything with `status: FINAL` front matter, `agents/registry.json`,
  `metadata/registry.json`, `docs/**/INDEX.md` (all three are generated
  or governed — see `GOVERNANCE.md` and `quality/QUALITY_GATES.md`).
- **Never auto-edit:** files that back a `human_checkpoint: true` stage's
  approval record — Cline is not a listed approver role in
  `governance/decision_rights_matrix.md` for any checkpoint in this
  framework.

## Terminal commands Cline will run

```bash
python3 tools/cli.py check        # validate_framework
python3 tools/cli.py regenerate   # regenerate_registries
python3 tools/cli.py release      # regenerate, then check — for release prep
```

Run `check` before proposing a diff as finished, not just after. A
change that passes `check` before editing but fails after is a real
regression Cline introduced, not pre-existing repository debt.

## Escalation

If a user's request in the Cline chat doesn't map to any command in
`commands/command_registry.yaml`, check `FUTURE_COMMANDS.md` before
writing new agent/pipeline code to satisfy it. Building a new agent
contract on request is a legitimate multi-file task (see the "Adding a
new command" sequence in `CURSOR.md`) — but it's a different task from
invoking an existing command, and Cline should tell the user which one
it's doing.
