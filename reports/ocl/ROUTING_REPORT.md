# Routing Report

## Method

`runtime/request_router.yaml` uses keyword/intent signal matching: each
route lists `signals` (phrases/keywords) that indicate intent toward one
command. No ML classifier or embedding-based matcher is defined anywhere
in the certified framework, so the router doesn't assume one — an
implementer can swap in a more sophisticated matcher, but the signal
lists are the authoritative behavior contract.

## Coverage

Automated cross-check (see Framework Readiness Report for the script)
confirms:

- Every one of the 7 registered commands has at least one router route.
- Every router route points to a real, registered command id.
- Every trigger in `runtime/trigger_registry.yaml` fires a real,
  registered command.
- Every registered command has a corresponding trigger registry entry.

## Worked examples (positive)

| Input | Resolves to | Why |
|---|---|---|
| "I want to interview a fisherman" | `new_interview` | matches signal "interview" |
| "I found old photographs" | `import_archive` | matches signal "old photographs" |
| "We just finished an interview with a local elder" | `new_interview` | matches signal "interview" |
| "What terms came up in this interview?" | `discover_lexicon` | matches signal "what terms came up" |
| "This story is ready to move forward" | `produce_story` | matches signal "story is ready" |
| "Someone submitted a correction to the archive" | `submit_community_knowledge` | matches signal "someone submitted" / "correction" |
| "Check the framework for errors" | `validate_framework` | matches signal "check the framework" |
| "Rebuild the indexes" | `regenerate_registries` | matches signal "rebuild the indexes" |

## Worked examples (deliberately unresolved)

The build brief's own Phase 5 example — "I need a Reel" → `create_reel`
— is a case the router must **not** resolve, because `create_reel` is
not a registered command (see `FUTURE_COMMANDS.md`). The router's
`produce_story` route includes the "reel" signal at the domain level
specifically to catch this case and return `unresolved` with a pointer
to `FUTURE_COMMANDS.md`, rather than silently substituting
`produce_story` — a `StoryPackage` is not the same artifact as a Reel,
and returning the wrong command silently would be worse than returning
nothing.

Five further unresolved examples are enumerated directly in
`runtime/request_router.yaml` → `unresolved_examples`, each with the
specific reason (missing agent contract, missing standalone-invocation
contract, etc.) — see the Command Coverage Report for the full mapping
back to `FUTURE_COMMANDS.md`.

## Ambiguity handling

`router_version.escalation_on_ambiguous_match: ask_clarifying_question`
— if a request matches signals from more than one command with similar
confidence, the router's documented behavior is to ask, not guess. No
concrete ambiguous example currently exists across the 7 registered
commands' signal lists (they were kept deliberately non-overlapping),
but the policy is in place for future command additions.

## Known limitation

Signal matching is substring/keyword-based as specified; it will not
generalize to paraphrases outside the listed signals without an
implementer adding a smarter matcher on top. This is called out in the
router file's header comment rather than silently assumed away.
