# Quality Gates

The automated + manual gates a change must pass before merge or release,
operationalizing `docs/operations/105_quality_assurance_framework.md`.

## Automated gates

Run before every merge and every release (`operations/runbooks/release_runbook.md`):

| Gate | Command | Pass condition |
|---|---|---|
| Front matter completeness | `python3 scripts/check_front_matter.py` | All required fields present and valid on every `docs/<category>/*.md` |
| Index consistency | `python3 scripts/generate_indexes.py` (then `git diff` should be empty) | Generated indexes match manifest; no drift |
| Metadata registry freshness | `python3 metadata/build_registry.py` (then `git diff` should be empty) | `metadata/registry.json` matches current front matter |
| Link integrity | `python3 quality/check_links.py` | No broken relative links (excluding documented pre-existing exceptions, see below) |
| Orphan check | (same script) | Every document in `docs/<category>/` is referenced elsewhere in the repo |
| JSON Schema validity | `python3 -c "import json,glob; [json.load(open(f)) for f in glob.glob('schemas/json/*.json')]"` | Every schema file parses as valid JSON |
| Agent registry consistency | Manual spot check against `checklists/AGENT_CONTRACT_CHECKLIST.md` | Every `agents/*.agent.yaml` file is listed in `agents/registry.json` and vice versa |

## Manual gates

| Gate | Applies to | Reference |
|---|---|---|
| Documentary integrity review | New/changed `docs/` content | `docs/operations/105_quality_assurance_framework.md` |
| Contract review | New/changed `agents/*.agent.yaml` | `checklists/AGENT_CONTRACT_CHECKLIST.md` |
| Governance sign-off | Changes affecting `human_checkpoint` stages or the Approval Matrix | `governance/decision_rights_matrix.md` |

## Known, accepted exceptions

- `docs/appendix/400_institutional_methodology_pack.md` contains 3 stray
  `sandbox:/mnt/data/...` references left over from its original
  generation. These are not navigation links and don't affect the
  document's content; per the "do not rewrite finalized documents"
  constraint on this build, they are left as-is and tracked here rather
  than silently ignored. See `reports/LINK_CHECK_REPORT.md`.

## Regenerating reports

```bash
python3 quality/check_links.py
python3 metadata/build_registry.py
```

Both must be re-run (and their outputs committed) any time a document,
agent contract, prompt, pipeline, or schema changes.
