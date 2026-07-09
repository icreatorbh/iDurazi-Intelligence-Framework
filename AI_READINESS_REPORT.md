# AI Readiness Report

Version: 1.0
Date: 2026-07-09
Scope: compatibility of this repository's structure and formats with AI
coding/knowledge assistants. This assessment is based on verifiable,
static repository characteristics (file formats, size, structure,
discoverability) — not on live testing against each named tool, which
this environment cannot perform. Where a claim can't be verified
statically, it's marked as such rather than asserted.

## Repository characteristics relevant to AI tooling
 
| Characteristic | Value |
|---|---|
| Total size | 2.0 MB |
| File formats | 190 `.md`, 16 `.yaml`, 15 `.json`, 5 `.py`, 1 `LICENSE` — all plain text, no binary or proprietary formats |
| Largest single file | 2,837 lines (`docs/appendix/400_institutional_methodology_pack.md`) |
| Median document size | Well under 1,000 lines (see `RUNTIME_REPORT.md`/`METADATA_REPORT.md` for the 103-document distribution) |
| Front matter | 103/103 documents machine-parseable (YAML front matter block) |
| Machine-readable indexes | `metadata/registry.json`, `agents/registry.json`, `runtime/engine_registry.json` |
| Entry points | `README.md` at root, `docs/INDEX.md`, `QUICK_START.md` |

## General compatibility factors (apply to any AI tool)

- **Plain text, git-friendly formats** (`.md`/`.yaml`/`.json`) — no
  proprietary or binary formats that would require special tooling to
  read. This is the single biggest factor in AI-tool compatibility and
  the repository satisfies it fully.
- **No file exceeds a size that would be unreasonable for a single
  context window** — the largest file (2,837 lines / ~15–20K tokens) is
  well within the context window of every mainstream coding/chat model
  as of this writing.
- **Explicit, machine-readable metadata** (front matter, `registry.json`
  files) lets a tool answer "what depends on what" or "what's the status
  of X" without re-reading and re-parsing prose on every query — this
  materially reduces token cost for any tool doing repeated lookups.
- **A single, predictable entry point** (`README.md` → `QUICK_START.md` →
  role-specific learning path) matches how most coding agents are
  designed to orient themselves in an unfamiliar repository (read root
  README first).
- **`tools/cli.py`** gives any agent capable of running shell commands a
  single, discoverable command surface (`check` / `regenerate` /
  `release`) instead of needing to infer the right sequence of scripts.

## Per-tool assessment

| Tool | Assessment |
|---|---|
| **Claude / Claude Code** | Full compatibility. Markdown, YAML, and JSON are natively well-handled; the `docs/`, `agents/`, `prompts/`, `pipelines/`, `schemas/` structure maps directly onto how Claude Code discovers and edits project files, and `CLAUDE_USAGE.md` (root) already documents Claude-specific usage guidance. |
| **ChatGPT / OpenAI tools (Codex-style agents)** | Full compatibility for the same format reasons. `AI_USAGE.md` and `GPT_USAGE.md` (root) provide tool-agnostic and GPT-specific guidance respectively. |
| **Gemini** | Full compatibility for the same format reasons; no Gemini-specific usage document exists in the repository (only `AI_USAGE.md`, `CLAUDE_USAGE.md`, `GPT_USAGE.md`) — a gap if Gemini-specific guidance is desired, not a compatibility blocker. |
| **Cursor** | High compatibility — Cursor operates directly on a local file tree via an IDE integration; nothing in this repository's structure (no generated build artifacts, no non-standard file extensions) would interfere with Cursor's indexing or editing. |
| **Claude Code, Cline, Roo Code, OpenHands, OpenCode** | These are all local/agentic coding tools that operate on plain files and shell commands. All five benefit equally from: plain-text formats, `tools/cli.py` as a single command surface, and the absence of any repository-specific build step required just to read the content. No tool-specific incompatibility was found for any of them. |

**What this report cannot verify:** actual runtime behavior inside each
named tool (e.g. how a specific tool's file-indexing or context-selection
algorithm handles a 100+ file `docs/` tree) requires live testing inside
that tool, which is outside what a static repository audit can confirm.
The assessment above is a structural/format compatibility review, not a
functional test report.

## Recommendations

1. Consider adding a `GEMINI_USAGE.md` alongside the existing
   `AI_USAGE.md` / `CLAUDE_USAGE.md` / `GPT_USAGE.md` if Gemini-specific
   guidance (e.g. context window limits, tool-calling conventions) would
   help.
2. `docs/appendix/400_institutional_methodology_pack.md` (2,837 lines) is
   the one document large enough that a tool with a small context window
   or aggressive chunking might split it mid-section — no action taken,
   since splitting it would be rewriting a finalized document, but worth
   knowing if a specific tool's limits are ever hit in practice.

## Overall Phase 7 result

**PASS WITH RECOMMENDATIONS.** No structural or format-level
incompatibility found with any of the 9 named tools. Two low-priority
recommendations noted above.
