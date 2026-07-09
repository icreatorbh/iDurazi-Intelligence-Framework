# prompts/

Runnable prompt implementations for each registered agent, following
`templates/PROMPT_TEMPLATE.md` and the rules in
[`docs/schemas/043_prompt_protocol_specification.md`](../docs/schemas/043_prompt_protocol_specification.md)
and [`PROMPTING_GUIDELINES.md`](../PROMPTING_GUIDELINES.md).

| File | Agent |
|---|---|
| `306_kea.prompt.md` | Knowledge Extraction Agent |
| `307_era.prompt.md` | Entity Resolution Agent |
| `308_rea.prompt.md` | Relationship Extraction Agent |
| `309_tea.prompt.md` | Timeline Extraction Agent |
| `310_sda.prompt.md` | Story Discovery Agent |
| `312_eva.prompt.md` | Evidence Verification Agent |
| `313_sra.prompt.md` | Source Reliability Agent |
| `314_hva.prompt.md` | Historical Verification Agent |
| `315_cva.prompt.md` | Community Verification Agent |
| `316_iva.prompt.md` | Identity Verification Agent |

Each file has: the agent's input contract, the actual prompt text, the
output contract, and versioning notes — kept in one place so a prompt
change and its contract change are reviewed together.

`system/` holds the shared system-level rules injected before any agent
prompt (provenance discipline, escalation behavior, output-format
enforcement) — see `system/BASE_SYSTEM_PROMPT.md`.

## Conventions

- One agent, one prompt file. If an agent needs multiple prompts for
  different sub-tasks, split by suffix (`306_kea.extract.prompt.md`,
  `306_kea.reconcile.prompt.md`) rather than overloading one file.
- Prompts return JSON only, validated against `schemas/json/`. No prose
  wrapper, no markdown fences in the model's output.
- Every prompt file's `depends_on` front matter must include the agent
  contract it implements (`agents/*.agent.yaml`) and the source spec doc,
  so `metadata/build_registry.py` keeps the graph accurate.
