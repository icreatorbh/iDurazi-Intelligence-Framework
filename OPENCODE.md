# OPENCODE.md — Using OpenCode with This Framework

Guidance for OpenCode (terminal-based coding agent) operating on this
repository.

## Non-interactive validation loop

OpenCode workflows are typically scripted/non-interactive, so prefer
exit codes over prose output when deciding whether to proceed:

```bash
python3 tools/cli.py check
echo "exit: $?"
```

`0` means all automated gates in `quality/QUALITY_GATES.md` passed
(front-matter completeness, link integrity). Non-zero means stop and
surface the failing gate rather than continuing to the next step in an
automated chain.

For any task that changes document front matter, agent contracts,
prompts, pipelines, or schemas, run the full sequence and check both
exit codes:

```bash
python3 tools/cli.py regenerate; echo "regenerate: $?"
python3 tools/cli.py check;      echo "check: $?"
```

## Command invocation shape

Every command in `commands/command_registry.yaml` has a stable,
scriptable shape:

```yaml
id: <command_id>
required_inputs: [...]
optional_inputs: [...]
output_type: [...]
```

When wiring these into an OpenCode task or script, treat
`required_inputs` as the minimum arguments a task file must supply
before the underlying pipeline (`workflow:` field) can run. Do not
invoke a pipeline stage directly (e.g. calling KEA without going
through a command) — the command layer exists specifically so that
input validation and permission checks in
`commands/<id>.command.yaml` aren't bypassed.

## Human checkpoints in automation

`human_checkpoint: true` stages are a hard stop for any unattended
OpenCode run — `runtime/runtime.config.yaml` sets
`on_checkpoint_timeout: hold_pipeline`, meaning there is no timeout path
that resolves to auto-approval. A fully unattended pipeline run through
`new_interview`, `import_archive`, `discover_lexicon`,
`produce_story`, or `submit_community_knowledge` will always pause and
require a separate, explicitly human-triggered approval step — design
automation around that pause, not against it.

## Idempotency

`regenerate_registries` and `validate_framework` are both safe to
re-run; re-running them with no source changes should produce no diff
and exit 0 respectively. If a re-run of `regenerate` produces a diff on
an unchanged source tree, that indicates a bug in the generation
scripts, not expected behavior.
