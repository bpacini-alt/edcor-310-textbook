#!/usr/bin/env python3
"""Fix two import-era problems in chapter pages. Safe to rerun: a fixed page is left as it is.

1. Missing spaces next to bold, italic, and defined-term words. The EdTechBooks
   capture dropped the space on one side of many of them ("the<strong>term</strong>is").
   This adds the space. Text only: no tags, styles, or scripts change. Scripts,
   styles, graphs (svg), and practice blocks are skipped, and reference-list
   "volume(issue)" pairs like <em>Journal, 40</em>(1) stay closed up (APA).
2. Hover definitions that wrap onto a second line opening off the page. The
   fit-to-page script measured the middle of the term's two-line box; the
   browser anchors the pop-up where the term starts. One line in that script.

Used for the December 2026 sweep (pull requests #212 and the one adding this file).
Run it on a chapter after an open pull request on that chapter merges:

    python3 build/fix_inline_spacing.py etb-live/chapter1.html [more files...]
    python3 build/build_site.py
"""
import re
import sys

OPEN = r'(?:<(?:strong|b|em|i)(?:\s[^>]*)?>|<span\s+data-tip="[^"]*"[^>]*>)'
PROTECT = re.compile(r'(<script\b.*?</script>|<style\b.*?</style>'
                     r'|<!-- PRECISE PRACTICE.*?<!-- /PRECISE PRACTICE -->|<svg\b.*?</svg>)', re.S)
TIPSPAN = re.compile(r'(<span\s+data-tip="[^"]*"[^>]*>[^<]*(?:<(?:strong|em|b|i)>[^<]*</(?:strong|em|b|i)>[^<]*)*?)'
                     r'(?<![\s;])(</span>)(?=[A-Za-z0-9(]|— )')
TIP_OLD = "var r = el.getBoundingClientRect(); var c = (r.left + r.right) / 2;"
TIP_NEW = ("var r = el.getBoundingClientRect(); var rs = el.getClientRects(); var c = (r.left + r.right) / 2; "
           "if (rs.length > 1) { var a = rs[0].left, z = rs[rs.length - 1].right; c = a + Math.max(0, z - a) / 2; }")


def fix_text(t):
    n = 0

    def opening(m):
        nonlocal n
        if re.search(r'&[#A-Za-z0-9]+;$', t[max(0, m.start() - 10):m.start()]):
            return m.group(0)  # after an entity such as &nbsp; or an opening quote
        n += 1
        return ' ' + m.group(0)

    t = re.sub(r'(?<=[A-Za-z0-9,.;:)])' + OPEN + r'(?!\s|&nbsp;)', opening, t)

    def closing(m):
        nonlocal n
        if t[m.end():m.end() + 1] == '(' and re.search(r'[0-9]$', t[:m.start()]):
            return m.group(0)  # citation volume(issue)
        n += 1
        return m.group(1) + ' '

    t = re.sub(r'(?<!&nbsp;)(?<![\s>])(</(?:strong|b|em|i)>)(?=[A-Za-z0-9(]|— )', closing, t)

    def tip(m):
        nonlocal n
        n += 1
        return m.group(1) + m.group(2) + ' '

    t = TIPSPAN.sub(tip, t)
    return t, n


def fix_file(path):
    s = open(path, encoding='utf-8').read()
    parts = PROTECT.split(s)
    spaces = 0
    for i in range(0, len(parts), 2):
        parts[i], k = fix_text(parts[i])
        spaces += k
    s2 = ''.join(parts)
    tips = s2.count(TIP_OLD)
    s2 = s2.replace(TIP_OLD, TIP_NEW)
    if s2 != s:
        open(path, 'w', encoding='utf-8').write(s2)
    return spaces, tips


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for f in sys.argv[1:]:
        spaces, tips = fix_file(f)
        print(f"{f}: {spaces} spaces added, {'pop-up fix applied' if tips else 'pop-up script already fixed or absent'}")
