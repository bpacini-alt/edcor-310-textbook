"""Rebuild docs/concept-title-history.md: every concept title and eyebrow either book has used.

For every chapter page, walk each commit on main that changed it, read the concept
titles and eyebrows at that commit, and record every distinct pair with the dates it
was in use. Writes markdown to stdout.

Usage, from this repository with a clone of Econ-150-textbook beside it (full history, not shallow):
    python3 build/concept_title_history.py . ../Econ-150-textbook > /tmp/body.md
Then replace everything below the introduction in docs/concept-title-history.md with /tmp/body.md.
"""
import re
import subprocess
import sys
import html


# --- Reading concept titles and eyebrows from a page (both books' markups) ---
def clean(s): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',s))).strip()
LBL=re.compile(r'^Major [Cc]oncept\s*\d+\s*(?:·|:)?\s*')
def extract(t):
    t=re.sub(r'<style>.*?</style>|<script.*?</script>','',t,flags=re.S)
    out={}; n=0
    for m in re.finditer(r'<div class="etb-concept">\s*(?:<div class="etb-slbl">(.*?)</div>\s*)?<h2[^>]*>(.*?)</h2>(\s*<p class="etb-deck">(.*?)</p>)?', t, re.S):
        n+=1
        slbl=m.group(1)
        if slbl is None:
            pre=t[max(0,m.start()-400):m.start()]
            k=list(re.finditer(r'<div class="etb-slbl">(.*?)</div>',pre,re.S))
            slbl=k[-1].group(1) if k else ''
        slbl=LBL.sub('',clean(slbl))
        deck=clean(m.group(4)) if m.group(4) else ''
        out[n]=(slbl or deck, clean(m.group(2)))
    return out

def extract_labeled(t):
    t=re.sub(r'<style>.*?</style>|<script.*?</script>','',t,flags=re.S)
    out={}
    for m in re.finditer(r'Major [Cc]oncept\s*(\d+)\s*(?:·|&middot;|&#183;|:)\s*(.*?)</', t, re.S):
        n=int(m.group(1)); eb=clean(m.group(2))
        h=re.search(r'<h2[^>]*>(.*?)</h2>', t[m.end():m.end()+4000], re.S)
        if eb: out[n]=(eb, clean(h.group(1)) if h else None)
    return out

def extract_all(t):
    a=extract_labeled(t); b=extract(t)
    return a if len(a)>=len(b) else b


# --- History ---

EDCOR, ECON = sys.argv[1], sys.argv[2]


def git(repo, *args):
    return subprocess.run(["git", "-C", repo, *args], capture_output=True, text=True).stdout


def chapter_name(page):
    m = re.search(r'class="etb-title-main"[^>]*>(.*?)<(?:div|/div)', page, re.S) or re.search(r"<h1[^>]*>(.*?)</h1>", page, re.S)
    return clean(m.group(1)) if m else ""


def norm(s):
    s = (s or "").replace("\u2019", "'").replace("\u201c", '"').replace("\u201d", '"')
    return re.sub(r"[\s.]+$", "", re.sub(r"\s+", " ", s)).strip().lower()


def manifest_title(repo, path):
    import json
    m = json.loads(git(repo, "show", "origin/main:etb-live/manifest.json") or "{}")
    for c in (m.get("chapters", []) if isinstance(m, dict) else m):
        if "etb-live/" + c.get("file", "") == path:
            import html as _h
            return _h.unescape(re.sub(r"^Chapter \d+:\s*", "", c.get("title", ""))).strip()
    return ""


def history(repo, path):
    log = git(repo, "log", "--reverse", "--format=%H %ad", "--date=short", "origin/main", "--", path).split("\n")
    first, replaced = {}, {}
    prev = set()
    for line in filter(None, log):
        sha, date = line.split()
        pairs = extract_all(git(repo, "show", f"{sha}:{path}"))
        if not pairs:
            continue
        cur = {(n, t or "", e or "") for n, (e, t) in pairs.items()}
        for k in cur:
            first.setdefault(k, date)
            replaced.pop(k, None)
        for k in prev - cur:
            replaced[k] = date
        prev = cur
    head = git(repo, "show", f"origin/main:{path}")
    now = extract_all(head)
    return manifest_title(repo, path) or chapter_name(head), now, first, replaced


def esc(s):
    return s.replace("|", "\\|")


def book(label, repo, fmt):
    out = [f"## {label}", ""]
    for ch in range(1, 27):
        path = fmt.format(ch)
        if not git(repo, "ls-tree", "--name-only", "origin/main", path).strip():
            continue
        name, now, first, replaced = history(repo, path)
        out.append(f"### Chapter {ch}{': ' + name if name else ''}")
        out.append("")
        out.append("**Now**")
        out.append("")
        for n in sorted(now):
            e, t = now[n]
            out.append(f"{n}. **{t}** · {e}")
        keep = {(norm(t), norm(e)) for e, t in now.values()}
        groups = {}
        for k in replaced:
            n, t, e = k
            sig = (norm(t), norm(e))
            if sig in keep:
                continue  # same wording as one in use now; capitalization or punctuation only
            g = groups.setdefault(sig, {"n": n, "t": t, "e": e, "a": first[k], "b": replaced[k]})
            if first[k] < g["a"]:
                g["a"] = first[k]
            if replaced[k] >= g["b"]:
                g.update(n=n, t=t, e=e, b=replaced[k])  # show the latest spelling of this wording
        earlier = sorted(((g["n"], g["t"], g["e"], g["a"], g["b"]) for g in groups.values()), key=lambda x: (x[0], x[3]))
        out.append("")
        if earlier:
            out.append("**Earlier wording**")
            out.append("")
            out.append("| Concept | Title | Eyebrow | First used | Replaced |")
            out.append("| ---: | --- | --- | --- | --- |")
            for n, t, e, a, b in earlier:
                out.append(f"| {n} | {esc(t)} | {esc(e)} | {a} | {b} |")
        else:
            out.append("*No earlier wording on record.*")
        out.append("")
    return out


lines = book("EDCOR 310: The Science of Learning", EDCOR, "etb-live/chapter{}.html")
lines += book("Econ 150: Principles of Microeconomics", ECON, "etb-live/Chapter{}.html")
print("\n".join(lines))
