# -*- coding: utf-8 -*-
"""Repair double-encoded Arabic in Elements.tsx (UTF-8 bytes reinterpreted as cp1252).

The damage: correct UTF-8 bytes were decoded as Windows-1252 by a PowerShell
Set-Content, producing mojibake like "Ø£Ø¶Ùf Ø§Ù„ØµÙˆØ±Ø©". Bytes that are
UNDEFINED in cp1252 (0x81 0x8D 0x8F 0x90 0x9D) became invisible C1 control
characters, so plain cp1252 re-encoding fails on affected lines.

Reversal per line: text -> original bytes (cp1252 table + C1 passthrough
+ latin-1 rest) -> decode UTF-8. A line is only rewritten when that
reconstruction is valid UTF-8, so already-correct Arabic (which cannot be
reduced to single bytes) is never touched. Verification must pass before the
file is written; on failure a candidate copy is left next to it for review.
"""
import re
import sys

PATH = r"C:/Users/sayed/Downloads/bawh-remotion/src/hikayat-muallim/Elements.tsx"

CP1252_SPECIAL = {
    '\u20ac': 0x80, '\u201a': 0x82, '\u0192': 0x83, '\u201e': 0x84,
    '\u2026': 0x85, '\u2020': 0x86, '\u2021': 0x87, '\u02c6': 0x88,
    '\u2030': 0x89, '\u0160': 0x8a, '\u2039': 0x8b, '\u0152': 0x8c,
    '\u017d': 0x8e, '\u2018': 0x91, '\u2019': 0x92, '\u201c': 0x93,
    '\u201d': 0x94, '\u2022': 0x95, '\u2013': 0x96, '\u2014': 0x97,
    '\u02dc': 0x98, '\u2122': 0x99, '\u0161': 0x9a, '\u203a': 0x9b,
    '\u0153': 0x9c, '\u017e': 0x9e, '\u0178': 0x9f,
}

# Every known mojibake line contains at least one of these lead-byte glyphs.
MAGIC = re.compile('[\u00d8\u00d9\u00c2\u00c3\u00e2\u00e3\u00d0\u00d1]')


def to_original_bytes(s):
    out = bytearray()
    for ch in s:
        o = ord(ch)
        if o < 0x80:
            out.append(o)
        elif 0x80 <= o <= 0x9f:
            # C1 controls: .NET wrote these for cp1252-undefined bytes.
            out.append(o)
        elif ch in CP1252_SPECIAL:
            out.append(CP1252_SPECIAL[ch])
        elif o < 0x100:
            out.append(o)
        else:
            raise ValueError('not byte-reversible: U+%04X %r' % (o, ch))
    return bytes(out)


def fix_line(line):
    if not MAGIC.search(line):
        return line
    try:
        return to_original_bytes(line).decode('utf-8')
    except (UnicodeDecodeError, ValueError):
        return line


def main():
    with open(PATH, 'r', encoding='utf-8', newline='') as f:
        content = f.read()
    fixed_lines = [fix_line(l) for l in content.split('\n')]
    result = '\n'.join(fixed_lines)

    checks = [
        '\u0623\u0636\u0641 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629',
        '\u0627\u0644\u0647\u0648\u064a\u0629 \u0627\u0644\u0628\u0635\u0631\u064a\u0629 \u0644\u0644\u0628\u0631\u0646\u0627\u0645\u062c',
        '\u062d\u0643\u0627\u064a\u0627\u062a \u062a\u0635\u0646\u0639',
        '\u0623\u062b\u0631\u064b\u0627 \u0644\u0627 \u064a\u064f\u0646\u0633\u0649',
        '\u062f\u0627\u0641\u0626\u0629\u060c \u0625\u0646\u0633\u0627\u0646\u064a\u0629\u060c \u0648\u062b\u0627\u0626\u0642\u064a\u0629. \u0645\u0633\u0627\u062d\u0629 \u0647\u0627\u062f\u0626\u0629 \u0644\u0635\u0648\u062a \u0627\u0644\u0645\u0639\u0644\u0651\u0645 \u0648\u0642\u0635\u062a\u0647.',
        '\u00ab', '\u2014',
        '\u0627\u0644\u0641\u0635\u0644',
        '\u0634\u0643\u0631\u064b\u0627 \u0644\u0623\u0646\u0643\u0645 \u0643\u0646\u062a\u0645 \u062c\u0632\u0621\u064b\u0627 \u0645\u0646 \u0627\u0644\u062d\u0643\u0627\u064a\u0629',
        '\u062d\u0644\u0642\u0629 \u062c\u062f\u064a\u062f\u0629',
        '\u0627\u0644\u0635\u0648\u062a \u0627\u0644\u062c\u062f\u064a\u062f (\u0627\u0641\u062a\u0631\u0627\u0636\u064a)',
        'Swoosh \u0627\u0644\u0623\u0635\u0644\u064a',
        '\u062d\u0643\u0627\u064a\u0629 \u0645\u0639\u0644\u0651\u0645',
        '\u0623\u062b\u0631\u064c \u064a\u0628\u0642\u0649 \u0628\u0639\u062f \u0627\u0646\u062a\u0647\u0627\u0621 \u0627\u0644\u062f\u0631\u0633',
        '\u0627\u0644\u0628\u062d\u0631\u064a\u0646 \u00b7 1985',
        '\u0634\u0639\u0627\u0631 \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062c',
        '\u3000\u2022\u3000',
    ]
    missing = [c for c in checks if c not in result]
    leftovers = []
    for i, l in enumerate(fixed_lines):
        if MAGIC.search(l):
            leftovers.append((i + 1, l))
    if missing or leftovers:
        # Leave a candidate for inspection; never overwrite on failure.
        with open(PATH + '.fixed', 'w', encoding='utf-8', newline='') as f:
            f.write(result)
        print('VERIFY FAILED - candidate written to Elements.tsx.fixed')
        for c in missing:
            print('  missing check: %r' % c)
        for ln, l in leftovers:
            print('  line %d still suspicious: %s' % (ln, l))
        sys.exit(1)

    with open(PATH, 'w', encoding='utf-8', newline='') as f:
        f.write(result)
    print('OK: %d lines examined; all %d checks passed; no mojibake markers remain.'
          % (len(fixed_lines), len(checks)))


if __name__ == '__main__':
    main()
