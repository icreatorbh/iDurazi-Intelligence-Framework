#!/usr/bin/env python3
import json, os

OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "manifest.json")) as f:
    M = json.load(f)

CATEGORIES = ["core","architecture","engines","schemas","operations","methodology","runtime","appendix"]
CAT_LABEL = {
 "core":"Core","architecture":"Architecture","engines":"Intelligence Engines",
 "schemas":"Schemas & Specifications","operations":"Operations & Governance",
 "methodology":"Documentary Methodology","runtime":"Runtime & Agents","appendix":"Appendix",
}
CAT_DESC = {
 "core":"Foundational, non-negotiable documents. Every other document in the framework must be consistent with these.",
 "architecture":"System-level architecture: how the whole framework, and its two major sub-systems (documentary OS, IIF runtime), fit together.",
 "engines":"The 29 capability engines that turn raw interview and archival material into structured, verifiable, publishable knowledge.",
 "schemas":"Object, data, event, API, and prompt-protocol specifications that all engines and agents must conform to.",
 "operations":"How the framework is run day to day: workflows, orchestration, QA, governance, bootstrap, configuration.",
 "methodology":"The human-facing documentary methodology (interviewing, listening, verification, theory) that the engines encode in software.",
 "runtime":"The IIF operating system runtime: concrete agent implementations, engines, protocols, and the orchestration layer.",
 "appendix":"Supplementary institutional material.",
}
by_num = {d["num"]: d for d in M}
by_cat = {c: sorted([d for d in M if d["cat"]==c], key=lambda x: x["num"]) for c in CATEGORIES}

def title_of(num):
    return by_num[num]["title"]

# ---------- Master INDEX ----------
lines = ["# Master Index\n",
"All 103 finalized documents in the iDurazi Intelligence Framework, grouped by module.",
"Original document numbering (000-400) is preserved unchanged; only location changed.\n"]
for cat in CATEGORIES:
    lines.append(f"\n## {CAT_LABEL[cat]} (`docs/{cat}/`)\n")
    lines.append(f"{CAT_DESC[cat]}\n")
    lines.append("| # | Document | Depends on |")
    lines.append("|---|---|---|")
    for d in by_cat[cat]:
        deps = ", ".join(d["deps"]) if d["deps"] else "—"
        rel = d["path"][len("docs/"):] if d["path"].startswith("docs/") else d["path"]
        lines.append(f"| {d['num']} | [{d['title']}]({rel}) | {deps} |")
with open(os.path.join(OUT, "docs/INDEX.md"), "w") as f:
    f.write("\n".join(lines) + "\n")

# ---------- Category indexes ----------
for cat in CATEGORIES:
    lines = [f"# {CAT_LABEL[cat]} — Category Index\n", f"{CAT_DESC[cat]}\n",
             f"[← Master Index](../INDEX.md)\n", "| # | Document | Status | Depends on |",
             "|---|---|---|---|"]
    for d in by_cat[cat]:
        deps = ", ".join(d["deps"]) if d["deps"] else "—"
        lines.append(f"| {d['num']} | [{d['title']}]({d['fname']}) | FINAL | {deps} |")
    with open(os.path.join(OUT, f"docs/{cat}/INDEX.md"), "w") as f:
        f.write("\n".join(lines) + "\n")

# ---------- Topic index (keyword-based, coarse but real) ----------
topic_keywords = {
    "Verification & Evidence": ["verif", "evidence", "reliability"],
    "Agents": ["agent"],
    "Knowledge & Ontology": ["knowledge", "ontology", "entity", "relationship"],
    "Interview & Oral History": ["interview", "oral", "listening", "question", "memory"],
    "Publishing & Content": ["publish", "content", "edit", "repurpos"],
    "Graphics & Visual": ["graphic", "visual", "lower_third", "quote_card", "archive_card", "location_card", "timeline_graphics"],
    "Runtime & Orchestration": ["runtime", "orchestrat", "workflow", "event_bus", "communication_protocol"],
    "Governance & Quality": ["governance", "quality", "config", "file_structure"],
}
lines = ["# Topic Index\n", "Cross-cutting topics that span multiple modules.\n"]
for topic, kws in topic_keywords.items():
    matches = [d for d in M if any(k in d["fname"] for k in kws)]
    if not matches:
        continue
    lines.append(f"\n## {topic}\n")
    for d in sorted(matches, key=lambda x: x["num"]):
        rel = d["path"][len("docs/"):] if d["path"].startswith("docs/") else d["path"]
        lines.append(f"- [{d['num']} — {d['title']}](../{rel})")
with open(os.path.join(OUT, "docs/reference/TOPIC_INDEX.md"), "w") as f:
    f.write("\n".join(lines) + "\n")

# ---------- Dependency index ----------
lines = ["# Dependency Index\n",
"Every document, its declared dependencies, and everything that depends *on* it (reverse index).\n"]
reverse = {d["num"]: [] for d in M}
for d in M:
    for dep in d["deps"]:
        if dep in reverse:
            reverse[dep].append(d["num"])
for d in sorted(M, key=lambda x: x["num"]):
    lines.append(f"\n### {d['num']} — {d['title']}")
    lines.append(f"- **Path:** `{d['path']}`")
    dep_str = ", ".join(f"{x} ({title_of(x)})" for x in d["deps"]) if d["deps"] else "none"
    lines.append(f"- **Depends on:** {dep_str}")
    rdeps = reverse[d["num"]]
    rdep_str = ", ".join(f"{x} ({title_of(x)})" for x in rdeps) if rdeps else "none"
    lines.append(f"- **Referenced by:** {rdep_str}")
with open(os.path.join(OUT, "docs/reference/DEPENDENCY_INDEX.md"), "w") as f:
    f.write("\n".join(lines) + "\n")

# ---------- Reading order / learning path ----------
paths = {
    "Framework Architect (read everything, in build order)": [d["num"] for d in sorted(M, key=lambda x:(CATEGORIES.index(x["cat"]), x["num"]))],
    "Interviewer / Field Producer": ["001","200","201","202","203","204","205","206","207","218"],
    "Verification / Fact-Checking Lead": ["001","011","206","207","312","313","314","315","316"],
    "Agent / Runtime Engineer": ["000","001","002","042","101","300","301","302","303","304","305","323","324","325"],
    "Editorial & Publishing Lead": ["014","016","027","029","215","217"],
    "Graphics / Visual Designer": ["018","019","020","021","022","023","024","025"],
    "Governance / Institutional Lead": ["106","109","400"],
}
lines = ["# Learning Paths & Reading Order\n",
"Suggested reading order for different roles. Each path lists document numbers in the order to read them.\n"]
for name, seq in paths.items():
    lines.append(f"\n## {name}\n")
    for n in seq:
        if n in by_num:
            d = by_num[n]
            rel = d["path"][len("docs/"):] if d["path"].startswith("docs/") else d["path"]
            lines.append(f"1. [{d['num']} — {d['title']}](../{rel})")
with open(os.path.join(OUT, "docs/reference/LEARNING_PATHS.md"), "w") as f:
    f.write("\n".join(lines) + "\n")

# ---------- Mermaid: module-level architecture diagram ----------
mermaid_modules = """```mermaid
graph TD
    Core["Core<br/>(Charter, Constitution, Data Model)"] --> Architecture
    Architecture["Architecture<br/>(System, DOSA, IIF OS, Blueprint)"] --> Engines
    Architecture --> Runtime
    Architecture --> Operations
    Core --> Methodology["Documentary Methodology"]
    Methodology --> Engines["Intelligence Engines (29)"]
    Schemas["Schemas & Specifications"] --> Engines
    Schemas --> Runtime["Runtime & Agents"]
    Engines --> Operations["Operations & Governance"]
    Runtime --> Operations
    Operations --> Appendix["Appendix"]
```"""

# ---------- Mermaid: per-category dependency graphs ----------
def mermaid_for_cat(cat):
    ds = by_cat[cat]
    out = ["```mermaid", "graph LR"]
    for d in ds:
        node = f'D{d["num"]}["{d["num"]} {d["title"][:28]}"]'
        out.append(f"    {node}")
    for d in ds:
        for dep in d["deps"]:
            if dep in by_num:
                out.append(f'    D{dep} --> D{d["num"]}')
    out.append("```")
    return "\n".join(out)

lines = ["# Dependency Graph\n",
"## Module-level view\n", mermaid_modules,
"\nEach module below also has its own internal reading-order graph.\n"]
for cat in CATEGORIES:
    lines.append(f"\n## {CAT_LABEL[cat]}\n")
    lines.append(mermaid_for_cat(cat))
with open(os.path.join(OUT, "docs/reference/DEPENDENCY_GRAPH.md"), "w") as f:
    f.write("\n".join(lines) + "\n")

print("Indexes generated.")
