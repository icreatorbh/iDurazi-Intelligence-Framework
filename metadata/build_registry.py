#!/usr/bin/env python3
"""
Builds metadata/registry.json — a single machine-readable aggregation of the
YAML front matter of every finalized document in docs/, plus a human-readable
coverage report (metadata/COVERAGE_REPORT.md).

This does not modify any document. It only reads front matter that already
exists (see scripts/check_front_matter.py, which enforces that every
docs/<module>/*.md carries it) and republishes it as a queryable index for
the runtime layer (agents/, pipelines/, quality/ all read this file instead
of re-parsing markdown).

Usage:
    python3 metadata/build_registry.py
"""
import os, re, glob, json, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, "docs")
VALID_CATEGORIES = ["core", "architecture", "engines", "schemas", "operations",
                     "methodology", "runtime", "appendix"]

FIELD_RE = {
    "id": r'id:\s*"?([^\n"]+)"?',
    "title": r'title:\s*"?([^\n"]+?)"?\s*\n',
    "category": r"category:\s*(\S+)",
    "status": r"status:\s*(\S+)",
    "version": r"version:\s*(\S+)",
    "owner": r'owner:\s*"?([^\n"]+?)"?\s*\n',
    "last_updated": r'last_updated:\s*"?([^\n"]+?)"?\s*\n',
}

def parse_front_matter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.DOTALL)
    if not m:
        return None, None
    fm = m.group(1)
    body = text[m.end():]
    return fm, body

def parse_list_field(fm, name):
    # depends_on / related are YAML block lists:
    # depends_on:
    #   - a
    #   - b
    # inline list: "name: []" or "name: [a, b]"
    m_inline = re.search(rf"{name}:\s*\[([^\]]*)\]", fm)
    if m_inline:
        raw = m_inline.group(1).strip()
        if not raw:
            return []
        return [i.strip().strip('"') for i in raw.split(",")]
    # block list: "name:\n  - a\n  - b"
    m = re.search(rf"{name}:\s*\n((?:\s*-\s*.+\n?)*)", fm)
    if not m or not m.group(1).strip():
        return []
    items = re.findall(r"-\s*(.+)", m.group(1))
    return [i.strip().strip('"') for i in items]

def main():
    entries = []
    for cat in VALID_CATEGORIES:
        for f in sorted(glob.glob(os.path.join(DOCS, cat, "*.md"))):
            if f.endswith("INDEX.md"):
                continue
            text = open(f, encoding="utf-8").read()
            fm, body = parse_front_matter(text)
            rel = os.path.relpath(f, ROOT)
            entry = {"path": rel}
            if fm is None:
                entry["error"] = "missing front matter"
                entries.append(entry)
                continue
            fm = fm + "\n"  # ensure the last front-matter line still matches trailing-\n patterns
            for field, pattern in FIELD_RE.items():
                m = re.search(pattern, fm)
                entry[field] = m.group(1).strip() if m else None
            entry["depends_on"] = parse_list_field(fm, "depends_on")
            entry["related"] = parse_list_field(fm, "related")
            entries.append(entry)

    registry = {
        "generated": datetime.date.today().isoformat(),
        "generator": "metadata/build_registry.py",
        "document_count": len(entries),
        "documents": entries,
    }

    out_path = os.path.join(ROOT, "metadata", "registry.json")
    with open(out_path, "w", encoding="utf-8") as fh:
        json.dump(registry, fh, indent=2, ensure_ascii=False)

    # Coverage report
    missing = [e for e in entries if "error" in e]
    by_cat = {}
    by_status = {}
    for e in entries:
        by_cat[e.get("category") or "unknown"] = by_cat.get(e.get("category") or "unknown", 0) + 1
        by_status[e.get("status") or "unknown"] = by_status.get(e.get("status") or "unknown", 0) + 1

    lines = []
    lines.append("# Metadata Coverage Report")
    lines.append("")
    lines.append(f"Generated: {registry['generated']} by `metadata/build_registry.py`")
    lines.append("")
    lines.append(f"- Documents scanned: **{len(entries)}**")
    lines.append(f"- Documents missing front matter: **{len(missing)}**")
    lines.append("")
    lines.append("## By category")
    lines.append("")
    lines.append("| Category | Count |")
    lines.append("|---|---|")
    for cat in VALID_CATEGORIES:
        lines.append(f"| {cat} | {by_cat.get(cat, 0)} |")
    lines.append("")
    lines.append("## By status")
    lines.append("")
    lines.append("| Status | Count |")
    lines.append("|---|---|")
    for status, count in sorted(by_status.items()):
        lines.append(f"| {status} | {count} |")
    lines.append("")
    if missing:
        lines.append("## Missing front matter")
        lines.append("")
        for e in missing:
            lines.append(f"- `{e['path']}`")
    else:
        lines.append("## Missing front matter")
        lines.append("")
        lines.append("None. Every scanned document carries valid front matter.")
    lines.append("")
    lines.append("This report is derived data — regenerate it with "
                  "`python3 metadata/build_registry.py` after any document "
                  "change. Do not hand-edit `registry.json` or this file.")
    lines.append("")

    with open(os.path.join(ROOT, "metadata", "COVERAGE_REPORT.md"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))

    print(f"Wrote {out_path} ({len(entries)} documents)")
    print("Wrote metadata/COVERAGE_REPORT.md")

if __name__ == "__main__":
    main()
