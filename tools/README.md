# tools/

A single CLI entry point over the repository's maintenance scripts, so a
contributor (or CI) doesn't need to remember to run four separate
commands in the right order.

```bash
python3 tools/cli.py check       # front matter + link/orphan checks (read-only, non-zero exit on failure)
python3 tools/cli.py regenerate  # regenerate docs/INDEX.md, category indexes, reference/*, metadata/registry.json
python3 tools/cli.py release     # regenerate, then check — use before every release (see operations/runbooks/release_runbook.md)
```

This wraps, and does not duplicate, the logic in `scripts/generate_indexes.py`,
`scripts/check_front_matter.py`, `metadata/build_registry.py`, and
`quality/check_links.py`. If you need a new maintenance command, add it to
one of those scripts (or a new one) and register it in `tools/cli.py`
rather than writing new logic here.
