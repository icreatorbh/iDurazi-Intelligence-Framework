# CHATGPT.md — Using ChatGPT with This Framework

Guidance for ChatGPT (chat interface, custom GPT, or API-based agent)
working on or with the iDurazi Intelligence Framework and its
Operational Command Layer.

## Read order

1. `START_HERE.md` — the OCL bootstrap document; read this first.
2. `commands/command_registry.yaml` for the full command index.
3. The relevant `commands/<id>.command.yaml` file for the task at hand.

If working as a custom GPT with a fixed system prompt, that system
prompt should point here rather than re-describing the framework —
keep `START_HERE.md` as the single source of truth so this repository
and the GPT's configuration can't drift apart.

## Command resolution

Use `runtime/ocl/request_router.yaml` as a literal lookup table: match the
user's message against each route's `signals` list. Do not rely on
general knowledge of "what a documentary production system probably
supports" — only the seven commands in `commands/command_registry.yaml`
are real. If ChatGPT's own training makes a plausible-sounding command
name (e.g. "generate_questions") occur to it, check
`FUTURE_COMMANDS.md` before assuming it exists — several plausible
commands are explicitly listed there as *not* implemented.

## Function calling / tool definitions

If exposing these commands as OpenAI function-calling tools, define one
function per entry in `commands/command_registry.yaml`, with:
- the function name = the command `id`
- the function description = the command `description` field, verbatim
- parameters = the command's `required_inputs` (required) and
  `optional_inputs` (optional), typed as strings/objects per
  `docs/schemas/034_unified_object_specification.md` unless a more
  specific schema is listed under `schemas:`

Do not add parameters not listed in the command's `required_inputs` /
`optional_inputs` — this keeps the function signature honest with what
the underlying pipeline actually consumes.

## Human checkpoints

`human_checkpoint: true` stages cannot be satisfied by a model turn,
including a ChatGPT turn acting with high confidence. Surface the
pending checkpoint and the required approver role
(`permissions.can_approve_checkpoint`) back to the user; do not mark
the command "complete" until that approval is recorded.

## Repository editing

Same rules as any other tool: don't rewrite `status: FINAL` documents
in `docs/`, run `tools/cli.py check` after edits, and don't add a
command to `commands/command_registry.yaml` without a backing pipeline,
agent chain, and schema already present in the certified framework.
