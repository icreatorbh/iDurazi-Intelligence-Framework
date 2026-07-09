# Prompting Guidelines

Practical guidance for anyone writing prompts for IIF agents. The
normative specification is
`docs/schemas/043_prompt_protocol_specification.md` and
`docs/runtime/319_prompt_operating_system.md` — this document is a
practitioner's companion to those, not a replacement.

## Principles carried over from the Constitution

- **Truth over aesthetics** — a prompt must not push an agent toward a
  more polished-sounding answer at the expense of accuracy.
- **The interview is evidence** — prompts for extraction/verification
  agents must preserve, not paraphrase away, the distinction between what
  a source said and what the agent infers.
- **Every statement has provenance** — any prompt that asks an agent to
  produce a claim should also require it to attach a source reference.

## Practical checklist for a new agent prompt

1. State the agent's single responsibility (map to one entry in
   `docs/runtime/304_agent_catalog.md`).
2. Specify the exact input/output object shapes from
   `docs/schemas/034_unified_object_specification.md` and the relevant
   entity/relationship/event specs.
3. Specify verification requirements per
   `docs/runtime/311_verification_engine.md` if the agent's output feeds
   downstream claims.
4. Version the prompt per the Prompt Protocol Specification (043) — do not
   silently edit a prompt already in production; version it.
5. Define failure/uncertainty behavior explicitly — an agent should say it
   doesn't know rather than fabricate, consistent with the Constitution.

## Where prompts live

Use `templates/PROMPT_TEMPLATE.md` for new prompt documents, and file them
under `docs/runtime/` alongside the agent they belong to, cross-referenced
via `related:` in front matter.
