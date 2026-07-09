# Runbook: Document Promotion (DRAFT → REVIEW → FINAL)

Use when moving a document through the lifecycle defined in
`DOCUMENT_LIFECYCLE.md` and `runtime/STATE_MODEL.md` (§1).

## DRAFT → REVIEW

1. Confirm front matter is complete: `id`, `title`, `category`, `status`,
   `version`, `owner`, `depends_on`, `related`, `last_updated`.
2. Run `python3 scripts/check_front_matter.py` — must pass.
3. Confirm every `depends_on` target exists on disk and is itself
   `REVIEW` or `FINAL` (a document should not depend on an unreviewed
   draft).
4. Set `status: REVIEW` and open a PR per `CONTRIBUTING.md`.

## REVIEW → FINAL

1. At least one maintainer review, checked against
   `docs/core/001_system_constitution.md` for consistency
   (`GOVERNANCE.md`, "Decision-making").
2. If the document specifies a new agent, prompt, pipeline, or schema,
   confirm the corresponding operational artifact exists or is planned
   (`operations/runbooks/onboarding_new_agent.md`).
3. Set `status: FINAL`, run:
   ```bash
   python3 scripts/generate_indexes.py
   python3 metadata/build_registry.py
   ```
4. Add an entry to `CHANGELOG.md`.

## REVIEW → DRAFT (changes requested)

Reset `status: DRAFT`, leave reviewer comments referenced in the PR, and
do not merge until re-submitted.

## FINAL → DEPRECATED

Only for documents superseded by a newer specification. Set
`status: DEPRECATED`, add a note at the top of the document pointing to
its replacement, and check whether any `agents/*.agent.yaml` or
`pipelines/*.pipeline.yaml` still reference it — update those references
before deprecating.
