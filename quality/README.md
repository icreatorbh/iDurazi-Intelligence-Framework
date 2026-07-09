# quality/

Automated checks, gates, and reports for both the document layer
(`docs/`) and the new operational layer (`agents/`, `prompts/`,
`pipelines/`, `schemas/`).

| File | Purpose |
|---|---|
| [`QUALITY_GATES.md`](QUALITY_GATES.md) | Every automated and manual gate a change must pass, and how to run it. |
| [`check_links.py`](check_links.py) | Generates the two reports below. Read-only; exits non-zero on failure for CI use. |
| [`reports/LINK_CHECK_REPORT.md`](reports/LINK_CHECK_REPORT.md) | Generated. Every relative link across `.md`/`.yaml`/`.json` files and whether it resolves. |
| [`reports/ORPHAN_CHECK_REPORT.md`](reports/ORPHAN_CHECK_REPORT.md) | Generated. Every `docs/` document and whether it's referenced elsewhere in the repo. |
| [`checklists/AGENT_CONTRACT_CHECKLIST.md`](checklists/AGENT_CONTRACT_CHECKLIST.md) | Manual review checklist for agent contract changes. |

## Running the checks

```bash
python3 scripts/check_front_matter.py
python3 quality/check_links.py
python3 metadata/build_registry.py
```

## Current status (as of this build)

- Front matter: **103/103 valid** (`scripts/check_front_matter.py`)
- Orphans: **0/103** (`quality/reports/ORPHAN_CHECK_REPORT.md`)
- Broken links: **3**, all pre-existing stray artifact references inside
  one finalized document (`docs/appendix/400_institutional_methodology_pack.md`),
  left unedited per the "do not rewrite finalized documents" constraint
  — see `QUALITY_GATES.md` → "Known, accepted exceptions" and
  `reports/LINK_CHECK_REPORT.md`.
- **Fixed during this build:** `scripts/generate_indexes.py` generated
  root-relative links (`docs/core/x.md`) inside files that already live
  in `docs/` (`docs/INDEX.md`, `docs/reference/TOPIC_INDEX.md`,
  `docs/reference/LEARNING_PATHS.md`), which resolved incorrectly on
  GitHub. This was a generator bug, not a document content issue — fixed
  in the generator and all three files regenerated. See `CHANGELOG.md`.
