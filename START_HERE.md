# Start Here — Operational Command Layer

This document teaches any AI system (or human operator) how to use the
iDurazi Intelligence Framework (IIF) through its Operational Command
Layer (OCL). As of v1.2.0, the OCL ships inside this repository
(`idurazi-framework-v1.2.0/`) as an additive top-level layer —
`commands/` and `runtime/ocl/` — rather than as a separate package.

If you haven't read anything else in this repository, read this file
end to end before invoking a command.

## 1. What this layer is, and isn't

The OCL is the **public interface** between a user's natural-language
request and the framework's existing runtime. It does not contain any
new intelligence, agents, or workflows. Every command it exposes is a
named wrapper around something that already exists:

- a pipeline in `pipelines/*.pipeline.yaml`, or
- a maintenance operation in `tools/cli.py`.

If a request can't be mapped to one of the commands in
[`COMMANDS.md`](COMMANDS.md), the correct behavior is to say so and
point to [`FUTURE_COMMANDS.md`](FUTURE_COMMANDS.md) — not to improvise a
workflow that doesn't exist in the certified framework.

## 2. How to initialize

1. Load `runtime/runtime.config.yaml` from the base framework. This
   declares the agent registry, pipeline directory, schema directory,
   and event bus topics the OCL routes into.
2. Load `commands/command_registry.yaml` (this layer). This is the
   index of every command available.
3. Load `runtime/ocl/trigger_registry.yaml` (this layer). This tells you
   which triggers map to which commands.
4. Load `runtime/ocl/request_router.yaml` (this layer) if you need to
   resolve free-text natural language into a command — skip this step
   if the caller already names a command directly.

No other bootstrap step is required. There is no server process to
start; this is a specification layer that an implementer's runtime
process loads at startup, matching the pattern already established by
`runtime/runtime.config.yaml` in the base framework.

## 3. How commands work

Every command follows the same shape (see
`commands/<id>.command.yaml`):

```
trigger  →  workflow (pipeline stages)  →  agent chain  →  outputs
                                         ↓
                                  human checkpoints
                                  (where governance requires them)
```

A command definition tells you:
- what triggers it (`trigger.event`, plus natural-language examples)
- which pipeline file it runs and in what stage order (`workflow`)
- which agents run, in order (`agent_chain`)
- what inputs it requires vs. accepts optionally (`inputs`)
- what it produces, and against which schema (`outputs`)
- how to handle validation failures (`error_handling`)
- who is allowed to invoke it and who must approve its checkpoints
  (`governance`, `permissions`)

## 4. How routing works

1. Receive a natural-language request.
2. Check it against `runtime/ocl/request_router.yaml` → `routes[].signals`.
3. If exactly one command matches with reasonable confidence, resolve
   to that command.
4. If multiple commands match ambiguously, ask a clarifying question —
   do not guess (`router_version` policy: `escalation_on_ambiguous_match: ask_clarifying_question`).
5. If nothing matches, return `unresolved`. Check
   `runtime/ocl/request_router.yaml` → `unresolved_examples` and
   `FUTURE_COMMANDS.md` before telling the user the capability doesn't
   exist yet, in case it's a known, documented gap rather than a
   surprise.

## 5. How agents are selected

You do not select agents directly. A command's `agent_chain` in its
`.command.yaml` file is fixed, derived from the corresponding
pipeline's `stages[].agent` values in `pipelines/*.pipeline.yaml`. The
OCL does not re-order, skip, or substitute agents — that would mean
redesigning the framework, which this layer is explicitly forbidden
from doing.

Each agent's own contract (`agents/<id>.agent.yaml`) governs its
inputs, outputs, constraints, and failure policy independent of the
OCL. If you need agent-level detail beyond what a command definition
gives you, read the agent contract directly, and its source
specification in `docs/runtime/` if you need philosophy or edge cases.

## 6. How workflows execute

1. A command resolves (via routing or direct invocation).
2. Check `permissions.can_invoke` in the command definition — refuse if
   the caller's role isn't listed.
3. Validate that all `inputs.required` are present. If not, do not
   invoke the pipeline — ask for what's missing.
4. Run the pipeline's stages in order, exactly as declared in
   `workflow.stages`. Each stage's output must validate against its
   schema (`schemas/json/*.schema.json`) before the next stage runs —
   this mirrors `runtime.config.yaml` → `validation.enforce_schema_conformance`.
5. When a stage has `human_checkpoint: true`, stop and wait for
   approval from someone listed in that command's
   `permissions.can_approve_checkpoint`. Never auto-approve, even on
   timeout — a timed-out checkpoint holds the pipeline
   (`runtime.config.yaml` → `orchestration.on_checkpoint_timeout: hold_pipeline`).
6. On completion, return the declared `outputs`.
7. On any schema violation, missing dependency, or low-confidence
   output, follow that command's `error_handling` block rather than
   proceeding silently.

## 7. Where to go next

- Full command list and examples: [`COMMANDS.md`](COMMANDS.md)
- Commands considered but not yet implementable: [`FUTURE_COMMANDS.md`](FUTURE_COMMANDS.md)
- Governance and approval rules: `governance/decision_rights_matrix.md`
- Underlying framework architecture: `docs/architecture/003_system_architecture.md`
- If you are a specific AI coding/chat tool, check whether a dedicated
  integration note exists for you: `CLAUDE.md`, `CHATGPT.md`,
  `CURSOR.md`, `OPENCODE.md`, `CLINE.md`, `ROO.md`.
