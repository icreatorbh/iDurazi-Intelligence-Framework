# Installation

This repository is currently a **documentation-first framework**: there is
no packaged runtime yet (see [ROADMAP.md](ROADMAP.md)). "Installing" it
today means setting up a working documentation/knowledge-base environment.

## 1. Clone

```bash
git clone <repo-url> idurazi-framework
cd idurazi-framework
```

## 2. Read in the right order

Don't start at document 000 and read linearly — use a path suited to your
role:

```bash
cat docs/reference/LEARNING_PATHS.md
```

## 3. (Optional) Regenerate indexes after edits

If you add, move, or edit a document, regenerate the derived indexes rather
than hand-editing them:

```bash
python3 scripts/generate_indexes.py
```

This rebuilds `docs/INDEX.md`, every `docs/<module>/INDEX.md`,
`docs/reference/TOPIC_INDEX.md`, `docs/reference/DEPENDENCY_INDEX.md`, and
`docs/reference/DEPENDENCY_GRAPH.md` from the manifest in
`scripts/manifest.json`.

## 4. (Optional) Validate front matter

```bash
python3 scripts/check_front_matter.py
```

Checks every document under `docs/` has valid YAML front matter with the
required fields (`id`, `title`, `category`, `status`, `version`, `owner`,
`depends_on`, `related`, `last_updated`) and that every `depends_on` target
exists.

## Runtime prerequisites (future)

Once the IIF runtime described in `docs/runtime/` is implemented in code,
this section will list the actual language/runtime, package manager, and
service dependencies. Track progress in [ROADMAP.md](ROADMAP.md).
