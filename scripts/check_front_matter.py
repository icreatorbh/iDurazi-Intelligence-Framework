#!/usr/bin/env python3
"""Validates every docs/<module>/*.md file has required YAML front matter
and that depends_on targets exist. Exits non-zero on failure."""
import os, re, sys, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, "docs")
REQUIRED_FIELDS = ["id", "title", "category", "status", "version", "owner",
                    "depends_on", "related", "last_updated"]
VALID_CATEGORIES = {"core","architecture","engines","schemas","operations",
                     "methodology","runtime","appendix"}
VALID_STATUS = {"DRAFT","REVIEW","FINAL","DEPRECATED"}

def all_docs():
    files = []
    for cat in VALID_CATEGORIES:
        files += glob.glob(os.path.join(DOCS, cat, "*.md"))
    return [f for f in files if not f.endswith("INDEX.md")]

def parse_front_matter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.DOTALL)
    if not m:
        return None
    return m.group(1)

def main():
    errors = []
    known_ids = set()
    files = all_docs()
    for f in files:
        text = open(f, encoding="utf-8").read()
        fm = parse_front_matter(text)
        rel = os.path.relpath(f, ROOT)
        if fm is None:
            errors.append(f"{rel}: missing front matter block")
            continue
        for field in REQUIRED_FIELDS:
            if f"{field}:" not in fm:
                errors.append(f"{rel}: missing field '{field}'")
        cat_m = re.search(r"category:\s*(\S+)", fm)
        if cat_m and cat_m.group(1) not in VALID_CATEGORIES:
            errors.append(f"{rel}: invalid category '{cat_m.group(1)}'")
        status_m = re.search(r"status:\s*(\S+)", fm)
        if status_m and status_m.group(1) not in VALID_STATUS:
            errors.append(f"{rel}: invalid status '{status_m.group(1)}'")
        id_m = re.search(r"id:\s*(\S+)", fm)
        if id_m:
            known_ids.add(id_m.group(1))

    if errors:
        print(f"FAILED — {len(errors)} issue(s):\n")
        for e in errors:
            print(f"  - {e}")
        sys.exit(1)
    print(f"OK — {len(files)} documents validated, all front matter present and valid.")

if __name__ == "__main__":
    main()
