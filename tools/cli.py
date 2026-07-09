#!/usr/bin/env python3
"""
tools/cli.py — single entry point for repository maintenance commands.

Wraps the existing scripts instead of duplicating their logic:
  scripts/generate_indexes.py, scripts/check_front_matter.py,
  metadata/build_registry.py, quality/check_links.py.

Usage:
    python3 tools/cli.py check       # run all read-only validation gates
    python3 tools/cli.py regenerate  # regenerate all derived artifacts
    python3 tools/cli.py release     # regenerate + check, for release prep
"""
import subprocess, sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

STEPS = {
    "generate_indexes": ["python3", os.path.join(ROOT, "scripts", "generate_indexes.py")],
    "check_front_matter": ["python3", os.path.join(ROOT, "scripts", "check_front_matter.py")],
    "build_registry": ["python3", os.path.join(ROOT, "metadata", "build_registry.py")],
    "check_links": ["python3", os.path.join(ROOT, "quality", "check_links.py")],
}

def run(name):
    print(f"\n>>> {name}")
    result = subprocess.run(STEPS[name], cwd=ROOT)
    return result.returncode == 0

def cmd_check():
    ok = True
    ok &= run("check_front_matter")
    ok &= run("check_links")
    return ok

def cmd_regenerate():
    ok = True
    ok &= run("generate_indexes")
    ok &= run("build_registry")
    return ok

def cmd_release():
    ok = cmd_regenerate()
    ok &= cmd_check()
    return ok

COMMANDS = {"check": cmd_check, "regenerate": cmd_regenerate, "release": cmd_release}

def main():
    if len(sys.argv) != 2 or sys.argv[1] not in COMMANDS:
        print(f"Usage: python3 tools/cli.py [{'|'.join(COMMANDS)}]")
        sys.exit(2)
    ok = COMMANDS[sys.argv[1]]()
    sys.exit(0 if ok else 1)

if __name__ == "__main__":
    main()
