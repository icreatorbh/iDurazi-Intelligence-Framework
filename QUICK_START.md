# Quick Start (10 minutes)

1. **Read the constitution.**
   [`docs/core/001_system_constitution.md`](docs/core/001_system_constitution.md)
   — five minutes. Everything else in this framework must be consistent
   with it.

2. **Look at the module map.**
   [`FRAMEWORK_OVERVIEW.md`](FRAMEWORK_OVERVIEW.md) — what each of the 8
   modules (`core`, `architecture`, `engines`, `schemas`, `operations`,
   `methodology`, `runtime`, `appendix`) is responsible for.

3. **Pick your reading path.**
   [`docs/reference/LEARNING_PATHS.md`](docs/reference/LEARNING_PATHS.md)
   has role-specific paths: Interviewer, Verification Lead, Agent/Runtime
   Engineer, Editorial Lead, Graphics Designer, Governance Lead.

4. **Skim the architecture diagram.**
   [`ARCHITECTURE.md`](ARCHITECTURE.md) — one diagram, one page.

5. **Know where to add something new.**
   [`CONTRIBUTING.md`](CONTRIBUTING.md) +
   [`templates/`](templates/) — every new document starts from a template
   and gets front matter via `scripts/generate_indexes.py`.

6. **See the operational layer, if you need to run something, not just
   read it.** [`runtime/README.md`](runtime/README.md) — agent contracts
   (`agents/`), prompts (`prompts/`), pipelines (`pipelines/`), and
   schemas (`schemas/`) built on top of the documents above.

That's it — you now know the shape of the framework and where to go next
for depth.
