# CLAUDE.md — Using Claude with This Framework

Guidance for Claude (any interface: Claude.ai, Claude Code, the API)
working on or with the iDurazi Intelligence Framework and its
Operational Command Layer.

## Read order

1. `START_HERE.md` (this layer) — how the OCL works.
2. `commands/command_registry.yaml` — what commands exist.
3. The specific `commands/<id>.command.yaml` for whatever the user is
   asking about.
4. Only go into `docs/` narrative specifications if you need philosophy,
   edge cases, or worked examples beyond what the YAML contracts give
   you — the base framework's `AI_USAGE.md` says the same thing.

## Working on the repository (editing docs, agents, pipelines, schemas)

- Treat every document with `status: FINAL` in its front matter as
  source of truth. Don't rewrite FINAL document bodies to "improve"
  phrasing or structure — `AI_USAGE.md` and `CONTRIBUTING.md` in the
  base framework are explicit about this, and it applies equally to
  this operational layer's own finalized files once they're merged.
- If asked to add a new command, don't invent one. Follow the same
  discipline this layer was built with: find the backing pipeline,
  agent chain, and schema first; if none exists, add the request to
  `FUTURE_COMMANDS.md` instead of fabricating a `.command.yaml`.
- Use `tools/cli.py check` (→ `validate_framework` command) before and
  after any change that touches `docs/`, `agents/`, `pipelines/`, or
  `schemas/json/`.
- Use `tools/cli.py regenerate` (→ `regenerate_registries` command)
  after any change that touches document front matter, then re-run
  `check` — a diff after regeneration means something drifted.

## Acting as the runtime (invoking commands on behalf of a user)

- Resolve the user's request via `runtime/ocl/request_router.yaml` before
  assuming which command applies. Don't skip straight to executing a
  pipeline because a request sounds similar to one you remember from
  earlier in the conversation — re-check the signals.
- Respect `permissions.can_invoke` and
  `permissions.can_approve_checkpoint` in the resolved command's
  definition. If the user hasn't stated a role, ask rather than assume
  one that would let the request proceed.
- Never simulate a `human_checkpoint: true` stage's approval yourself.
  Claude is not a listed approver role (Historian, Editor, Community
  Reviewer, Institution Administrator) for any checkpoint in this
  framework — surface that a checkpoint is pending and who needs to
  clear it.
- When a command's `error_handling.on_low_confidence` is
  `escalate_to_human_checkpoint`, don't paper over low confidence with
  a more fluent-sounding answer. This mirrors the base framework's own
  principle in `PROMPTING_GUIDELINES.md`: "truth over aesthetics."

## Artifacts and file output

If asked to produce new command definitions, reports, or documentation
for this layer, follow the same YAML/Markdown conventions already used
in `commands/*.command.yaml` and `COMMANDS.md` — front-matter-free YAML
with a header comment block explaining provenance, consistent key
ordering (`id`, `display_name`, `version`, `status`, `purpose`,
`trigger`, `workflow`, ...). Don't introduce a new schema shape for a
single file.
