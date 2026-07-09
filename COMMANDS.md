# Commands

Every command the Operational Command Layer (OCL) exposes, in plain
language. Each section links back to the machine-readable definition in
`commands/<id>.command.yaml` and the underlying pipeline it runs.

Commands not listed here have no working implementation yet — see
[`FUTURE_COMMANDS.md`](FUTURE_COMMANDS.md).

---

## new_interview

**Purpose:** Take a raw interview from import through to verified,
reusable knowledge and candidate stories.

**Inputs:**
- *Required:* Transcript, Interview Metadata
- *Optional:* Archive References, a partial Timeline if one is already known

**Outputs:** KnowledgeObject[], Entity[], Relationship[], TimelineEvent[], StoryCandidate[], VerificationRecord[]

**Workflow:** `pipelines/001_complete_interview_intelligence.pipeline.yaml` (WTL-001) — import → transcription → speaker detection → knowledge extraction (KEA) → entity extraction (ERA) → relationship extraction (REA) → timeline extraction (TEA) → story detection (SDA) → evidence verification (EVA) → source reliability (SRA) → **historical verification (HVA) — human checkpoint** → identity verification (IVA).

**Examples:**
- "I want to interview a fisherman"
- "We just finished an interview with a local elder"
- "I have a recorded conversation to process"

---

## import_archive

**Purpose:** Turn archival material — documents, photographs, records —
into verified knowledge objects.

**Inputs:**
- *Required:* Archive Material (a document, photograph, or record reference)
- *Optional:* Provenance metadata (donor, acquisition source/date)

**Outputs:** KnowledgeObject[], EvidenceAssessment[], VerificationRecord[]

**Workflow:** `pipelines/002_archive_intelligence.pipeline.yaml` (WTL-002) — import → knowledge extraction (KEA) → entity extraction (ERA) → evidence verification (EVA) → source reliability (SRA) → **historical verification (HVA) — human checkpoint**.

**Examples:**
- "I found old photographs"
- "We have a box of letters to digitize"
- "Here are scanned records from the county archive"

---

## discover_lexicon

**Purpose:** Surface recurring terms and community vocabulary from
already-extracted knowledge, for the documentary lexicon.

**Inputs:**
- *Required:* an existing KnowledgeObject (produced by `new_interview` or `import_archive`)

**Outputs:** LexiconEntry[]

**Workflow:** `pipelines/003_lexicon_discovery.pipeline.yaml` (WTL-003) — term detection (KEA, reusing prior extraction output) → **community confirmation (CVA) — human checkpoint**.

**Examples:**
- "What terms came up in this interview?"
- "Build the lexicon from this knowledge object"

**Note:** This command does not accept a raw transcript or archive file — run `new_interview` or `import_archive` first.

---

## produce_story

**Purpose:** Move an approved story candidate through editorial review
and final verification to a publication-ready package.

**Inputs:**
- *Required:* an existing, approved StoryCandidate

**Outputs:** StoryPackage

**Workflow:** `pipelines/004_story_production.pipeline.yaml` (WTL-004) — story selection (SDA) → **editorial review — human checkpoint (no dedicated agent yet)** → **final verification (HVA) — human checkpoint**.

**Examples:**
- "This story is ready to move forward"
- "Start production on the fisherman story"

**Note:** Stops at `StoryPackage`. Reel/clip generation and episode publishing are not implemented — see `FUTURE_COMMANDS.md`. Publishing itself additionally requires committee approval per the governance Approval Matrix, beyond what this command performs.

---

## submit_community_knowledge

**Purpose:** Intake knowledge, corrections, or identity confirmations
submitted by the community.

**Inputs:**
- *Required:* a Community Submission (free text or a structured claim/correction)
- *Optional:* a referenced KnowledgeObject or Entity ID, if the submission corrects existing knowledge

**Outputs:** CommunityVerificationRecord[], IdentityVerificationRecord[]

**Workflow:** `pipelines/005_community_knowledge_collection.pipeline.yaml` (WTL-005) — submission intake → community verification (CVA) → identity verification (IVA) → **integration decision — human checkpoint**.

**Examples:**
- "Someone submitted a correction to the archive"
- "A community member wants to confirm who's in this photo"

---

## validate_framework

**Purpose:** Run the repository's read-only validation gates (front
matter completeness, link integrity) without changing anything.

**Inputs:** none

**Outputs:** a ValidationReport (pass/fail per gate)

**Workflow:** `tools/cli.py check` — wraps `scripts/check_front_matter.py` and `quality/check_links.py`.

**Examples:**
- "Check the framework for errors"
- "Run the quality gates"

---

## regenerate_registries

**Purpose:** Regenerate derived files (per-category indexes, the
metadata registry) from current source front matter.

**Inputs:** none

**Outputs:** updated `docs/**/INDEX.md` files, updated `metadata/registry.json`

**Workflow:** `tools/cli.py regenerate` — wraps `scripts/generate_indexes.py` and `metadata/build_registry.py`.

**Examples:**
- "Rebuild the indexes"
- "Regenerate the metadata registry"

---

## How these relate to each other

```
new_interview ──┬──> KnowledgeObject[] ──> discover_lexicon ──> LexiconEntry[]
                └──> StoryCandidate ──> produce_story ──> StoryPackage

import_archive ──> KnowledgeObject[] ──> discover_lexicon (same as above)

submit_community_knowledge ──> CommunityVerificationRecord[], IdentityVerificationRecord[]
   (independent intake path — not fed by the other commands)

validate_framework / regenerate_registries
   (repository maintenance — independent of the documentary pipelines)
```

Every human-checkpoint stage listed above is a hard stop: per
`runtime/runtime.config.yaml`, a checkpoint that times out (default 72
hours) holds the pipeline — it is never auto-approved.
