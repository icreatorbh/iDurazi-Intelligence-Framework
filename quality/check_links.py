#!/usr/bin/env python3
"""
quality/check_links.py

Two checks, both read-only against the repository:

1. Link check: every relative markdown link ([text](path)) in every .md
   file resolves to a real file on disk (fragment identifiers like
   #section are stripped before checking).
2. Orphan check: every document under docs/ (excluding INDEX.md files)
   is referenced by at least one other file in the repository (its
   category INDEX, the master INDEX, or another document/pipeline/agent).

Writes quality/reports/LINK_CHECK_REPORT.md and
quality/reports/ORPHAN_CHECK_REPORT.md. Exits non-zero if either check
fails, for use in CI.
"""
import os, re, glob, sys, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TODAY = datetime.date.today().isoformat()

LINK_RE = re.compile(r"\[[^\]]*\]\(([^)]+)\)")

def all_md_files():
    return glob.glob(os.path.join(ROOT, "**", "*.md"), recursive=True)

def all_text_files():
    # include yaml/json so we catch doc_ref links from agents/pipelines too
    exts = ("*.md", "*.yaml", "*.yml", "*.json")
    files = []
    for e in exts:
        files += glob.glob(os.path.join(ROOT, "**", e), recursive=True)
    return files

def check_links():
    broken = []
    checked = 0
    for f in all_md_files():
        text = open(f, encoding="utf-8", errors="ignore").read()
        base_dir = os.path.dirname(f)
        for m in LINK_RE.finditer(text):
            target = m.group(1).strip()
            if target.startswith(("http://", "https://", "mailto:")):
                continue
            target_path = target.split("#")[0]
            if not target_path:
                continue  # pure in-page anchor
            checked += 1
            resolved = os.path.normpath(os.path.join(base_dir, target_path))
            if not os.path.exists(resolved):
                broken.append((os.path.relpath(f, ROOT), target))
    return checked, broken

def check_orphans():
    doc_files = [f for cat in
                 ["core", "architecture", "engines", "schemas", "operations",
                  "methodology", "runtime", "appendix"]
                 for f in glob.glob(os.path.join(ROOT, "docs", cat, "*.md"))
                 if not f.endswith("INDEX.md")]
    all_other_text = ""
    for f in all_text_files():
        if f in doc_files:
            continue
        all_other_text += open(f, encoding="utf-8", errors="ignore").read() + "\n"

    orphans = []
    for f in doc_files:
        rel = os.path.relpath(f, ROOT)
        fname = os.path.basename(f)
        # referenced by filename anywhere else in the repo (index, doc_ref, links, manifest)
        if fname not in all_other_text and rel not in all_other_text:
            orphans.append(rel)
    return len(doc_files), orphans

def main():
    checked, broken = check_links()
    doc_count, orphans = check_orphans()

    with open(os.path.join(ROOT, "quality", "reports", "LINK_CHECK_REPORT.md"), "w", encoding="utf-8") as fh:
        fh.write(f"# Link Check Report\n\nGenerated: {TODAY} by `quality/check_links.py`\n\n")
        fh.write(f"- Relative links checked: **{checked}**\n")
        fh.write(f"- Broken links: **{len(broken)}**\n\n")
        if broken:
            fh.write("## Broken links\n\n")
            for src, target in broken:
                fh.write(f"- `{src}` → `{target}`\n")
        else:
            fh.write("No broken relative links found.\n")

    with open(os.path.join(ROOT, "quality", "reports", "ORPHAN_CHECK_REPORT.md"), "w", encoding="utf-8") as fh:
        fh.write(f"# Orphan Check Report\n\nGenerated: {TODAY} by `quality/check_links.py`\n\n")
        fh.write(f"- Documents scanned (docs/&lt;core|architecture|engines|schemas|operations|methodology|runtime|appendix&gt;): **{doc_count}**\n")
        fh.write(f"- Orphans (not referenced by filename anywhere else in the repo): **{len(orphans)}**\n\n")
        if orphans:
            fh.write("## Orphan documents\n\n")
            for o in orphans:
                fh.write(f"- `{o}`\n")
        else:
            fh.write("No orphan documents found. Every document is referenced by at least "
                      "one index, cross-reference, agent contract, or pipeline definition.\n")

    print(f"Link check: {len(broken)} broken / {checked} checked")
    print(f"Orphan check: {len(orphans)} orphans / {doc_count} documents")
    if broken or orphans:
        sys.exit(1)

if __name__ == "__main__":
    main()
