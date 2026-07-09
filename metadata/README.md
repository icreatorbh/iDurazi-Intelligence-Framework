# metadata/

The metadata registry: a single machine-readable index of every finalized
document's front matter, used by the rest of the runtime layer instead of
re-parsing markdown.

| File | What it is |
|---|---|
| [`registry.json`](registry.json) | Generated. One entry per document in `docs/`: `id`, `title`, `category`, `status`, `version`, `owner`, `last_updated`, `depends_on`, `related`, `path`. |
| [`COVERAGE_REPORT.md`](COVERAGE_REPORT.md) | Generated. Front-matter completeness by category and status, and any documents missing required fields. |
| [`build_registry.py`](build_registry.py) | The generator. Read-only against `docs/` — never edits document content. |

## Regenerating

```bash
python3 metadata/build_registry.py
```

Run this after adding/editing any document in `docs/`. `docs/reference/*`
(dependency graph, learning paths, topic index) are hand-maintained
navigation views for humans; `metadata/registry.json` is the machine view
that `agents/`, `pipelines/`, and `quality/` consume programmatically —
keep both in sync, but they are not the same artifact and neither replaces
the other.

## Why this exists

Every other runtime component (agent contracts, pipelines, quality gates)
needs to answer questions like "what does this document depend on" or "is
this document FINAL" without shelling out to grep across 103 markdown
files. `registry.json` is that lookup table, rebuilt deterministically from
the source of truth rather than hand-maintained, so it can never drift.
