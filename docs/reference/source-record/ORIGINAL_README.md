# iDurazi Intelligence Framework (IIF) — Final Document Set

## Project
iDurazi Intelligence Framework (IIF) — a modular, model-agnostic documentary
intelligence operating system for transforming interviews, oral history, and
archival material into structured, verifiable, reusable knowledge.

## Source file used
`complete-conversation.md` (the full exported design conversation). This file
is the only authoritative source. It was read in full and never modified.

## Generation rules applied
- Only **finalized** documents were extracted: sections the source itself
  introduced as `# الوثيقة NNN` ("Document NNN"), each with an explicit
  target filename declared in an adjacent code block.
- Intermediate drafts, repeated attempts, planning chatter, "what we'll do
  next" narration, incomplete outlines, and abandoned/superseded creative
  directions (the earlier brand-identity exploration that precedes the IIF
  numbering scheme) were **not** extracted as standalone documents.
- Where a document number's heading appeared more than once (a short
  announcement followed by the real content), only the final occurrence —
  the one immediately followed by the actual title/content — was treated as
  canonical. See `VERIFICATION.md` for the one case where this applied
  (Document 008).
- No content was summarized, rewritten, shortened, translated, or polished.
  Headings, subheadings, Arabic/English text, code blocks, lists, and
  separators are preserved exactly as they appear in the source.
- Filenames use lowercase English slugs derived from the filename the source
  itself declared for each document (or from its title where no filename was
  declared), zero-padded to the document's original number.

## Output structure
```
idurazi-final-docs/
  README.md
  INDEX.md
  SUMMARY.md
  VERIFICATION.md
  MISSING_OR_UNFINALIZED.md
  docs/
    000_project_charter.md
    001_system_constitution.md
    ...
    400_institutional_methodology_pack.md
```

## Warning
**Only finalized documents were extracted.** Numbers with no corresponding
file (044–100, 112–199, 220–299, 326–398, 401, and any other gap) were
never written as finalized documents in the source conversation — they were
either superseded by a different numbering track, explicitly skipped by the
author, or referenced only as future intentions. See
`MISSING_OR_UNFINALIZED.md` for the evidence behind every gap.
