#!/usr/bin/env python3
"""List every sentence a chapter had before an edit and doesn't have now.

    python3 build/check_lost_text.py etb-live/chapter2.html              # compared with origin/main
    python3 build/check_lost_text.py etb-live/chapter2.html <commit>     # compared with a commit

Run it before asking for review whenever you rewrite, move, or cut part of a chapter. Read the whole list:
each line should be something you meant to change. Added December 22, 2026, after an edit replaced Chapter 2's
bias table by mistake and nothing caught it. It never changes a file.
"""
import html
import re
import subprocess
import sys


def sentences(page):
    page = re.sub(r"<style.*?</style>|<script.*?</script>|<!--.*?-->|<svg.*?</svg>", "", page, flags=re.S)
    page = re.sub(r"</(p|li|td|th|div|h\d|figcaption|summary|tr|caption)>|<br/?>", "\n", page)
    text = html.unescape(re.sub(r"<[^>]+>", "", page)).replace("\xa0", " ")
    for line in text.split("\n"):
        for s in re.split(r"(?<=[.!?”\"])\s+", re.sub(r"\s+", " ", line)):
            if len(s.split()) > 3:
                yield s.strip()


def key(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    path, base = sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "origin/main"
    old = subprocess.run(["git", "show", f"{base}:{path}"], capture_output=True, text=True, encoding="utf-8")
    if old.returncode:
        sys.exit(old.stderr)
    with open(path, encoding="utf-8") as f:
        now = key(" ".join(sentences(f.read())))
    before = list(sentences(old.stdout))
    lost = [s for s in before if key(s) not in now]
    print(f"{path}: {len(lost)} of {len(before)} sentences from {base} are gone or changed")
    for s in lost:
        print("  -", s)


if __name__ == "__main__":
    main()
