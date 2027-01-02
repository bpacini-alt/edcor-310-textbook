"""Build the website into site/.

Reads the chapter snapshot in etb-live/ (manifest.json plus each page's HTML)
and writes:
  site/index.html            the cover
  site/contents/index.html   the table of contents
  site/about.html            About this book
  site/assets/book.css       styles for those three pages
  (all four from frontmatter/frontmatter.py, shared with Econ 150)
  site/<chapter>.html        every chapter, unit page, and supplement, wrapped as a full page
  site/joy-of-learning.html  the Joy of Learning reading menu (from menus/joy-of-learning.json)
  site/recorded-lectures.html a linked index of the recorded EDCOR lectures

Run from the repo root:  python3 build/build_site.py
"""
import html
import json
import re
import shutil
import subprocess
import sys
import urllib.parse
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "frontmatter"))
import frontmatter  # noqa: E402  (shared with Econ 150)
sys.path.insert(0, str(ROOT / "build"))
import reading_time  # noqa: E402  (shared with Econ 150; sets every "~ N min read")
import search_index  # noqa: E402  (shared with Econ 150; the full-book search file)
SRC = ROOT / "etb-live"
OUT = ROOT / "site"

BOOK = {
    "title": "The Science of Learning",
    "subtitle": "An Evidence-Based Approach to Educational Psychology",
    "course": "EDCOR 310",
    "school": "Brigham Young University–Idaho",
    "authors": ["Benjamin Pacini", "Mayleigh Barth"],
    "year": "2026",
    "license": ("CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"),
    "cover_design": "Kennadee Cuff",
    "etb": "https://books.byui.edu/science_of_learning",
    "site": "https://learning.benjaminpacini.com",
    "cover_alt": "Book cover: a smiling baby plays with a wooden toy train beneath a sketched light bulb.",
    "about": [
        "What began as a classroom project to enhance student learning in educational psychology and human development has grown over three years into a rigorous, collaborative textbook. This volume integrates student writing, generative AI assistance, and faculty oversight into a free educational resource.",
        "Ultimately, the authors and editors maintain full responsibility for the accuracy and integrity of the content herein.",
    ],
    "thanks": [
        "Special thanks are due to teaching assistants Skylar Quinton, Sarah Wilkin, Emma Canann, Jalene Rushton, Andres Rodriguez, Kennedee Cuff, and Shannon Steele for their extensive editorial and formatting contributions. Emerald Davis also provided volunteer hours to support this project. We also acknowledge the generations of students whose iterative feedback improved this text. All graphics were created by BYU-Idaho students using Canva Premium or are used by permission.",
    ],
}

ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"]


def text(fragment):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", fragment or ""))).strip()


def esc(s):
    return html.escape(s, quote=True)


def first_match(pattern, source):
    m = re.search(pattern, source, re.S)
    return text(m.group(1)) if m else ""


def sentences(paragraph, n):
    parts = re.split(r"(?<=[.!?])\s+", paragraph)
    return " ".join(parts[:n])


def load_book():
    manifest = json.loads((SRC / "manifest.json").read_text())["chapters"]
    units, chapters, supplements = [], [], []
    by_id = {}
    for entry in manifest:
        page = (SRC / entry["file"]).read_text()
        title = html.unescape(entry["title"])
        if title.startswith("Part "):
            start = page.find('class="etb-uo-intro"')
            end = page.find('class="etb-uo-list"', start)
            intro = [text(p) for p in re.findall(r"<p>(.*?)</p>", page[start:end], re.S)]
            outcomes = []
            for item in re.findall(r'class="etb-uo-text">(.*?)</div>', page, re.S):
                clos = re.findall(r'etb-uo-clo">(.*?)<', item)
                outcomes.append((text(re.sub(r'<span class="etb-uo-clo">.*?</span>', "", item, flags=re.S)), [text(c) for c in clos]))
            label = first_match(r'etb-title-unit">(.*?)</div>', page)          # "Unit 1 · Intro to Psychology"
            number, _, name = label.partition("·")
            unit = {"id": entry["id"], "label": number.strip(), "name": name.strip() or title.split(":", 1)[-1].strip(),
                    "roman": ROMAN[len(units)], "intro": [p for p in intro if p], "outcomes": outcomes, "chapters": []}
            units.append(unit)
            by_id[entry["id"]] = unit
        elif title.startswith("Chapter "):
            m = re.match(r"Chapter\s+(\d+):?\s*(.*)", title)
            # manifest.json lists pages in book order; a chapter belongs to the Part page before it.
            chapters.append({"num": int(m.group(1)), "title": m.group(2).strip(), "parent": units[-1]["id"],
                             "sub": first_match(r'class="etb-title-sub"[^>]*>(.*?)</p>', page),
                             "minutes": reading_time.minutes(page), "href": entry["file"]})
        elif title.startswith("Supplemental"):
            supplements.append({"title": title.split(":", 1)[-1].strip(), "href": entry["file"]})
    for ch in chapters:
        by_id[ch["parent"]]["chapters"].append(ch)
    return units, chapters, supplements


def names(people):
    return people[0] if len(people) == 1 else ", ".join(people[:-1]) + (" and " if len(people) == 2 else ", and ") + people[-1]


def chapter_range(unit):
    nums = [c["num"] for c in unit["chapters"]]
    return f"Chapters {min(nums)}–{max(nums)}" if len(nums) > 1 else f"Chapter {nums[0]}"


# The cover, contents, and About pages come from frontmatter/frontmatter.py, which is
# shared with Econ 150. This book supplies its own data and colors here.
THEME = {
    "accent": "#145d90", "accent_hover": "#0f4a73", "numeral": "#48749f",
    "badge_bg": "#145d90", "badge_fg": "#ffffff", "kicker": "#145d90",
    "tint": "#eef4fb", "tint_line": "#b8cfe0", "watermark": "#eef3f8",
}


def front_pages(units, chapters, supplements, with_reviews=True):
    hours = round(sum(c["minutes"] for c in chapters) / 60)
    back = []
    back_roman = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii"]
    for i, s in enumerate(supplements):
        back.append({"n": back_roman[i], "t": s["title"], "s": "Quick reference", "href": "/" + s["href"]})
    book = {
        "title": BOOK["title"], "subtitle": BOOK["subtitle"], "course": BOOK["course"], "school": BOOK["school"],
        "byline": names(BOOK["authors"]), "site": BOOK["site"],
        "footer_html": [
            f'© {BOOK["year"]} {esc(names(BOOK["authors"]))}. Licensed <a href="{BOOK["license"][1]}">{BOOK["license"][0]}</a>. Cover design by {esc(BOOK["cover_design"])}.',
            f'{esc(BOOK["course"])} · {esc(BOOK["school"])}',
        ],
        "cover": {"src": "/assets/cover.jpg", "width": COVER_SIZE[0], "height": COVER_SIZE[1], "alt": BOOK["cover_alt"]},
        "theme": THEME,
        "key": "learning",  # the reader's data-book: turns on the Mastery Tracker (/tracker/)
        "stats": f"{len(chapters)} chapters in {len(units)} units · about {hours} hours of reading · free and open",
        "contents_sub": f"{len(chapters)} chapters in {len(units)} units, about {hours} hours of reading",
        "count": str(len(chapters)),
        "front": [
            {"n": "i", "t": "About this book", "s": "How the book was made, and acknowledgments", "m": "", "href": "/about.html"},
            {"n": "ii", "t": "How to Get the Most Out of This Book", "s": "How to study, practice, and use this book well", "m": "", "href": "/how-to-get-the-most-out-of-this-book.html"},
            {"n": "iii", "t": "Joy of Learning", "s": "The reading menu", "m": "", "href": "/joy-of-learning.html"},
            {"n": "iv", "t": "Recorded Lectures", "s": "Author-led course videos", "m": "", "href": "/recorded-lectures.html"},
            {"n": "PDF", "t": "EDCOR 310 Workbook", "s": "Download the student workbook", "m": "", "href": "/downloads/EDCOR310_Workbook.pdf"}
        ],
        "units": [{
            "roman": u["roman"], "kicker": f"{u['label']} · {chapter_range(u)}", "title": u["name"],
            "hook": sentences(u["intro"][0], 2) if u["intro"] else "",
            "outcomes": u["outcomes"],
            "chapters": [{"n": str(c["num"]), "t": c["title"], "s": c["sub"], "m": f"{c['minutes']} min", "href": "/" + c["href"]}
                         for c in u["chapters"]] + (review_rows(u["label"]) if with_reviews else []),
        } for u in units],
        "back_title": "Readings and quick references",
        "back": back,
        "about": {"paras": BOOK["about"], "thanks": BOOK["thanks"]},
    }
    return frontmatter.render(book)


COVER_SIZE = (600, 926)


def build_cover():
    """Web-sized copy of the cover.

    build/cover-web.png is the EdTechBooks cover with the old books.byui.edu address removed;
    the untouched original stays in etb-live/cover.png.
    """
    global COVER_SIZE
    src = ROOT / "build" / "cover-web.png"
    im = Image.open(src if src.exists() else SRC / "cover.png").convert("RGB")
    w = 600
    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    COVER_SIZE = im.size
    im.save(OUT / "assets" / "cover.jpg", "JPEG", quality=84, optimize=True, progressive=True)


# The floating Previous / Contents / Next bar at the bottom of each page: the same look as Econ 150's.
NAV_CSS = """
.etb-nav { position: fixed; left: 0; right: 0; bottom: 0; z-index: 1000; background: rgba(255,255,255,.97); border-top: 1px solid #dce3ea; box-shadow: 0 -1px 5px rgba(26,58,92,.12); backdrop-filter: blur(8px); font-family: Arial, sans-serif; }
body { padding-bottom: 60px; }
.etb-nav-inner { max-width: 740px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 12px; }
.etb-nav a, .etb-nav span { display: inline-flex; align-items: center; justify-content: center; min-height: 34px; padding: 0 11px; border: 1px solid #d6e0e8; border-radius: 6px; color: #1a3a5c; background: #fff; font-size: 12px; font-weight: 700; text-decoration: none; white-space: nowrap; }
.etb-nav a:hover, .etb-nav a:focus { background: #eef4fb; border-color: #9aaebe; outline: none; }
.etb-nav a:focus-visible { outline: 3px solid #8fb3d9; outline-offset: 2px; }
.etb-nav .etb-nav-home { border-color: #1a3a5c; background: #1a3a5c; color: #fff; }
.etb-nav .etb-nav-home:hover, .etb-nav .etb-nav-home:focus { background: #274e70; color: #fff; }
.etb-nav .etb-nav-disabled { color: #aab4bd; background: #f7f9fb; border-color: #e5eaee; }
/* When the audio player is open, it docks just above this bar instead of covering it. */
body:has(.etb-nav) .etb-ap { bottom: 51px; }
@media (max-width: 620px) { .etb-nav-inner { padding: 7px 8px; gap: 6px; } .etb-nav a, .etb-nav span { min-height: 32px; padding: 0 8px; font-size: 11px; } }
"""


def nav_bar(prev, nxt):
    """prev and nxt are manifest entries (or None at the ends of the book)."""
    def link(entry, text):
        if not entry:
            return f'<span class="etb-nav-disabled" aria-disabled="true">{text}</span>'
        label = esc(html.unescape(entry["title"]))
        return f'<a href="/{esc(entry["file"])}" aria-label="Go to {label}">{text}</a>'
    return ('<nav class="etb-nav" aria-label="Chapter navigation"><div class="etb-nav-inner">'
            f'{link(prev, "← Previous")}'
            '<a class="etb-nav-home" href="/contents/index.html" aria-label="Table of contents">Contents</a>'
            f'{link(nxt, "Next →")}</div></nav>')


# Pop-up definitions ([data-tip]) and "Also know" terms (.etb-ak-item). Chapter pages
# style the pop-ups to open on mouse hover only. This adds tap and keyboard access
# to every chapter in one place: tap a term to open or close it, Tab to a term to
# open it, and press Escape to close it. Also-know terms open with Enter or Space.
# The click listener runs first (capture phase) and stops the click there, so
# Chapter 4's older tap script doesn't toggle the pop-up a second time.
TIP_CSS = """
[data-tip].tip-open::after, [data-tip]:focus-visible:not(.tip-hide)::after { opacity: 1; }
[data-tip].tip-hide::after { opacity: 0 !important; }
[data-tip]:focus-visible, .etb-ak-item:focus-visible { outline: 2px solid #2a7a4f; outline-offset: 2px; border-radius: 2px; }
"""

TIP_JS = """<script>
(function () {
  function closeAll(keep) {
    document.querySelectorAll('[data-tip].tip-open').forEach(function (t) { if (t !== keep) t.classList.remove('tip-open'); });
  }
  document.querySelectorAll('[data-tip], .etb-ak-item').forEach(function (t) {
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '0');
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-tip]') : null;
    if (!t) { closeAll(); return; }
    e.stopPropagation();
    var open = t.classList.contains('tip-open');
    closeAll(t);
    t.classList.toggle('tip-open', !open);
    t.classList.toggle('tip-hide', open);
  }, true);
  document.addEventListener('keydown', function (e) {
    var t = document.activeElement;
    if (!t || !t.matches) return;
    if (e.key === 'Escape' && t.matches('[data-tip]')) { t.classList.remove('tip-open'); t.classList.add('tip-hide'); }
    if ((e.key === 'Enter' || e.key === ' ') && t.matches('.etb-ak-item')) { e.preventDefault(); t.click(); }
  });
  document.addEventListener('focusout', function (e) {
    if (e.target.matches && e.target.matches('[data-tip]')) e.target.classList.remove('tip-hide', 'tip-open');
  });
})();
</script>"""


def page_rating_html(title, source_path):
    if not source_path or not title.startswith("Chapter "):
        return ""
    page_id = Path(source_path).stem.lower()
    return f"""<!-- PAGE RATING START -->
<div class="etb-page-rating-config" data-page-rating data-book="science-of-learning" data-page="{esc(page_id)}" hidden></div>
<!-- /PAGE RATING -->"""


# Reader chapters on the mastery model, with their practice banks. Keep in step with `chapters` in
# reader/chapter-mastery.js.
LAST_READER_CHAPTER = 26
MASTERY_BANKS = {n: f"edcor-310-ch{n:02d}" for n in range(1, LAST_READER_CHAPTER + 1)}
READER_PILOT = {
    f"chapter{n}.html": (n, f"/chapter{n - 1}.html" if n > 1 else "",
                         f"/chapter{n + 1}.html" if n < LAST_READER_CHAPTER else "")
    for n in range(1, LAST_READER_CHAPTER + 1)
}
# Review copies, in the reader like the chapters they would replace.
READER_PILOT["chapter21b.html"] = READER_PILOT["chapter21.html"]
READER_PILOT["chapter22b.html"] = READER_PILOT["chapter22.html"]
# Reader chapters that open on black for the hook. A chapter joins only after Benjamin has reviewed the
# whole chapter (December 14, 2026); the others get the same reader with the dark opening left off.
DARK_OPENING = {1, 2}


LEGENDARY_BANKS = {("learning", "1"): "edcor-310-unit1-legendary"}


def legendary_bank(book, unit):
    """The unit's Legendary bank. Runs open when every concept it lists is Mastered, so stop the build if its
    chapters don't match the practice banks the book publishes."""
    def bank(name):
        text = (SRC / "practice" / "banks" / f"{name}.js").read_text(encoding="utf-8")
        return json.JSONDecoder().raw_decode(text, text.index("]=") + 2)[0]
    name = LEGENDARY_BANKS[book, unit]
    for chapter in bank(name)["chapters"]:
        concepts = [int(c["number"]) for c in bank(chapter["bank"])["concepts"]]
        if concepts != chapter["concepts"]:
            raise SystemExit(f"Chapter {chapter['n']}'s practice has concepts {concepts}, but {name}.js lists "
                             f"{chapter['concepts']}. Run practice-engines/tools/build_legendary.py, then build again.")
    return name


def wrap_chapter_page(title, fragment, nav="", source_path="", reader_path=""):
    """Wrap a captured EdTechBooks fragment as a complete site page.

    reader_path turns on the reader for a review draft, without the Edit link or page rating.
    """
    fragment = fragment.replace(
        "https://books.byui.edu/science_of_learning/sup1",
        "/sup1.html",
    )
    # Images keep their EdTechBooks paths (/images/content_images/...). The files are
    # in etb-live/images/ and publish_chapters() copies them into site/images/.
    reader_style = reader_script = ""
    if (reader_path or source_path) in READER_PILOT:
        number, previous, next_page = READER_PILOT[reader_path or source_path]
        short_title = esc(title.split(": ", 1)[-1])
        reader_style = ('<link rel="stylesheet" href="/assets/reader.css">\n'
                        '<link rel="stylesheet" href="/assets/etb-panini.css">\n')
        reader_script = (f'<script src="/assets/reader.js" defer data-book="learning" '
                         f'data-book-title="The Science of Learning" data-chapter="{number}" '
                         f'data-chapter-title="{short_title}" data-previous="{previous}" data-next="{next_page}"'
                         + ('' if number in DARK_OPENING else ' data-dark-opening="off"') + '></script>\n')
        # Chapters on the mastery model (reader/chapter-mastery.js lists them).
        if number in MASTERY_BANKS:
            reader_style += '<link rel="stylesheet" href="/assets/chapter-mastery.css">\n'
            reader_script = (f'<script src="/practice/banks/{MASTERY_BANKS[number]}.js" defer></script>\n'
                             + '<script src="/assets/chapter-mastery.js" defer></script>\n' + reader_script)
        # Pacini's Deli: panini/ is the one place to edit it (shared with Econ 150).
        reader_script += ('<script src="/assets/etb-panini.js" defer></script>\n'
                          '<script src="/assets/etb-purple.js" defer></script>\n')
    # Key Thinker cards: thinker/ is the one place to edit them (shared with Econ 150).
    if 'class="etb-thinker' in fragment:
        reader_style += '<link rel="stylesheet" href="/assets/etb-thinker.css">\n'
        reader_script += '<script src="/assets/etb-thinker.js" defer></script>\n'
    # Legendary runs on a unit review page: legendary/ is the one place to edit them.
    match = re.search(r'<section id="legendary" data-book="([a-z]+)" data-unit="(\d+)"', fragment)
    if match:
        reader_style += ('<link rel="stylesheet" href="/assets/etb-panini.css">\n'
                         '<link rel="stylesheet" href="/assets/etb-legendary.css">\n')
        reader_script += (f'<script src="/practice/banks/{legendary_bank(*match.groups())}.js" defer></script>\n'
                          '<script src="/assets/etb-panini.js" defer></script>\n'
                          '<script src="/assets/etb-legendary.js" defer></script>\n')
    edit_link = ""
    rating = page_rating_html(title, source_path)
    if source_path and fragment.strip():
        edit_path = urllib.parse.quote("etb-live/" + source_path, safe="/")
        edit_link = f'<a href="/editor/?book=science-of-learning&amp;path={edit_path}">Edit</a>'
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)} · The Science of Learning</title>
<link rel="stylesheet" href="/assets/etb-audio.css">
<link rel="stylesheet" href="/assets/page-rating.css">
<link rel="stylesheet" href="/assets/etb-aphorism.css">
<link rel="stylesheet" href="/assets/etb-boxes.css">
<link rel="stylesheet" href="/assets/etb-captions.css">
{reader_style}{reader_script}<style>
html {{ background: #f6f7f9; }}
body {{ margin: 0; }}
.etb-site-nav {{ background: #fff; border-bottom: 1px solid #e8ebef; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }}
.etb-site-nav-in {{ max-width: 740px; margin: 0 auto; padding: .8rem 1rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; }}
.etb-site-nav a {{ color: #1a3a5c; text-decoration: none; font-size: 13px; font-weight: 600; }}
.etb-site-nav a:hover {{ text-decoration: underline; }}
.etb-site-nav-title {{ color: #1a1a1a !important; font-family: Georgia, "Times New Roman", serif; font-size: 15px !important; }}
.etb-site-nav-links {{ display: flex; gap: 1rem; }}
.etb {{ overflow-x: clip; }}
{NAV_CSS.strip()}
{TIP_CSS.strip()}
</style>
</head>
<body>
<header class="etb-site-nav">
  <div class="etb-site-nav-in">
    <a class="etb-site-nav-title" href="/index.html">The Science of Learning</a>
    <nav class="etb-site-nav-links" aria-label="Book navigation">
      <a href="/contents/index.html">Contents</a>
      <a href="/index.html">Home</a>
      {edit_link}
    </nav>
  </div>
</header>
<main>
{fragment}
{rating}
</main>
{nav}
{TIP_JS}
<script src="/assets/report.js" data-book="EDCOR 310" defer></script>
<script src="/assets/book-search.js" defer></script>
<script src="/assets/page-rating.js?v=20261031-2"></script>
<script src="/assets/etb-audio.js"></script>
</body>
</html>
"""


# Drafts for review: pages in etb-live/ that are published at their own address but are
# not in manifest.json, so they stay out of the contents and the Previous / Next sequence.
# Share the link directly. When a draft is approved, it replaces its chapter's file and
# its entry here is removed.
DRAFTS = {
    "chapter21b.html": ("How the Brain Learns, Part I (changes highlighted)", "chapter21.html"),
    "chapter22b.html": ("How the Brain Learns, Part II (changes highlighted)", "chapter22.html"),
}

DRAFT_BANNER = """<div style="background:#fff8e6;border-bottom:1px solid #e8c96a;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:13px;color:#5a3d00;">
  <div style="max-width:740px;margin:0 auto;padding:.6rem 1rem;"><strong>Draft for review.</strong> This version is not yet part of the book. <a href="/{current}" style="color:#7a5000;">See the current chapter</a>.</div>
</div>"""


# Unit review pages: spiral practice across a unit's chapters. The practice frame is placed by
# practice-engines/tools/embed_review_page.py. Each page is published at its own address and listed
# under its unit on the contents page, but it isn't in manifest.json, so it stays out of the
# Previous / Next sequence. name: (title, unit number, line under the title on the contents page)
REVIEW_PAGES = {
    "unit-1-review.html": ("Unit 1 Review", 1, "Spiral practice across Chapters 1–8"),
}


def publish_review_pages():
    for name, (title, _unit, _sub) in REVIEW_PAGES.items():
        source = SRC / name
        if source.exists():
            page = wrap_chapter_page(title, source.read_text(encoding="utf-8"), nav_bar(None, None))
            (OUT / name).write_text(page, encoding="utf-8")


def review_rows(unit_label):
    return [{"n": "R", "t": title, "s": sub, "m": "", "href": "/" + name}
            for name, (title, n, sub) in REVIEW_PAGES.items()
            if unit_label == f"Unit {n}" and (SRC / name).exists()]


def publish_drafts():
    for name, (title, current) in DRAFTS.items():
        source = SRC / name
        if not source.exists():
            continue
        fragment = DRAFT_BANNER.format(current=esc(current)) + source.read_text(encoding="utf-8")
        page = wrap_chapter_page(title, fragment, nav_bar(None, None), reader_path=name)
        page = page.replace('<meta name="viewport"', '<meta name="robots" content="noindex">\n<meta name="viewport"', 1)
        (OUT / name).write_text(page, encoding="utf-8")


def publish_chapters():
    (OUT / "editor").mkdir(parents=True, exist_ok=True)
    shutil.copyfile(ROOT / "editor" / "index.html", OUT / "editor" / "index.html")

    for name in ("reading-ratings-demo.html", "bang-for-buck.html", "learning-foundations-demo.html"):
        demo = SRC / name
        if demo.exists():
            shutil.copyfile(demo, OUT / name)

    manifest = json.loads((SRC / "manifest.json").read_text())["chapters"]
    (OUT / "assets").mkdir(parents=True, exist_ok=True)
    for name in ("etb-audio.js", "etb-audio.css"):
        (OUT / "assets" / name).write_text(
            (ROOT / "audio" / "player" / name).read_text(),
            encoding="utf-8",
        )
    # The Report a problem button; feedback/report.js is the one place to edit it.
    (OUT / "assets" / "report.js").write_text((ROOT / "feedback" / "report.js").read_text(), encoding="utf-8")
    (OUT / "assets" / "page-rating.js").write_text((ROOT / "feedback" / "page-rating.js").read_text(), encoding="utf-8")
    (OUT / "assets" / "page-rating.css").write_text((ROOT / "feedback" / "page-rating.css").read_text(), encoding="utf-8")
    # Key aphorism boxes; aphorism/etb-aphorism.css is the one place to style them (shared with Econ 150).
    (OUT / "assets" / "etb-aphorism.css").write_text((ROOT / "aphorism" / "etb-aphorism.css").read_text(), encoding="utf-8")
    # Built by practice-engines/tools/build_purple.py. Never edited here.
    (OUT / "assets" / "etb-purple.js").write_text((ROOT / "panini" / "etb-purple.js").read_text(encoding="utf-8"), encoding="utf-8")
    for ext in ("js", "css"):  # Legendary runs and Pacini's Deli; edit them in legendary/ and panini/
        (OUT / "assets" / f"etb-panini.{ext}").write_text((ROOT / "panini" / f"etb-panini.{ext}").read_text(encoding="utf-8"), encoding="utf-8")
        (OUT / "assets" / f"etb-legendary.{ext}").write_text((ROOT / "legendary" / f"etb-legendary.{ext}").read_text(encoding="utf-8"), encoding="utf-8")
    # The box family; boxes/etb-boxes.css is the one place to style it (shared with Econ 150).
    (OUT / "assets" / "etb-boxes.css").write_text((ROOT / "boxes" / "etb-boxes.css").read_text(encoding="utf-8"), encoding="utf-8")
    # Image captions and source lines; captions/etb-captions.css is the one place to style them.
    (OUT / "assets" / "etb-captions.css").write_text((ROOT / "captions" / "etb-captions.css").read_text(), encoding="utf-8")
    # Key Thinker cards and their portraits; thinker/ is the one place to edit them (shared with Econ 150).
    for name in ("etb-thinker.css", "etb-thinker.js"):
        shutil.copyfile(ROOT / "thinker" / name, OUT / "assets" / name)
    (OUT / "assets" / "thinkers").mkdir(parents=True, exist_ok=True)
    for portrait in sorted((ROOT / "thinker" / "portraits").glob("*.webp")):
        shutil.copyfile(portrait, OUT / "assets" / "thinkers" / portrait.name)
    for name in ("reader.js", "reader.css", "chapter-statement.css", "chapter1-quiz.js", "chapter-mastery.js", "chapter-mastery.css"):
        shutil.copyfile(ROOT / "reader" / name, OUT / "assets" / name)
    # My Data (export, import, delete); mydata/ is the one place to edit it (shared with Econ 150).
    for name in ("my-data.js", "my-data.css"):
        shutil.copyfile(ROOT / "mydata" / name, OUT / "assets" / name)
    # Full-book search; search/ is the one place to edit it (shared with Econ 150).
    for name in ("book-search.js", "book-search.css"):
        shutil.copyfile(ROOT / "search" / name, OUT / "assets" / name)
    # Precise Practice assets come from the draft generated by practice-engines.
    if (SRC / "practice").is_dir():
        shutil.copytree(SRC / "practice", OUT / "practice", dirs_exist_ok=True)
    # The chapters' images, copied from EdTechBooks into etb-live/images/ so the site doesn't depend on it.
    if (SRC / "images").is_dir():
        shutil.copytree(SRC / "images", OUT / "images", dirs_exist_ok=True)
    # Previous / Next run through the numbered chapters in book order. Unit pages and
    # supplements get the bar too, with only the Contents button active.
    sequence = [e for e in manifest if html.unescape(e["title"]).startswith("Chapter ")]
    position = {e["file"]: i for i, e in enumerate(sequence)}
    style_losses = []
    for entry in manifest:
        title = html.unescape(entry["title"])
        fragment = (SRC / entry["file"]).read_text(encoding="utf-8")
        i = position.get(entry["file"])
        prev = sequence[i - 1] if i is not None and i > 0 else None
        nxt = sequence[i + 1] if i is not None and i + 1 < len(sequence) else None
        page = wrap_chapter_page(title, fragment, nav_bar(prev, nxt), entry["file"])
        # Safety check: a rebuild should never strip styles from a published page. If the
        # source in etb-live/ has fewer <style> blocks than the page students see, leave the
        # published page alone and stop, so nobody commits a page that lost its styling.
        out = OUT / entry["file"]
        if out.exists():
            before = len(re.findall(r"<style\b", out.read_text(encoding="utf-8"), flags=re.I))
            after = len(re.findall(r"<style\b", page, flags=re.I))
            if after < before:
                style_losses.append(f"{entry['file']}: published page has {before} style blocks; "
                                    f"the rebuilt page would have {after}")
                continue
        out.write_text(page, encoding="utf-8")
    if style_losses:
        sys.exit("STOPPED: rebuilding would remove styles from these pages, so they were left as they are:\n  "
                 + "\n  ".join(style_losses)
                 + "\nCopy the missing <style> blocks into the page's etb-live/ file and build again. "
                   "If you removed a style on purpose, delete the page from site/ first.")

def publish_recorded_lectures():
    """Build the linked recorded-lecture index from lectures/edcor-310.json."""
    from recorded_lectures import render
    data_path = ROOT / "lectures" / "edcor-310.json"
    if not data_path.exists():
        return
    data = json.loads(data_path.read_text(encoding="utf-8"))
    (OUT / "recorded-lectures.html").write_text(render(data), encoding="utf-8")


def publish_menu():
    """The Joy of Learning reading menu. menus/joy-of-learning.json is the one place to edit it."""
    import subprocess
    import sys
    subprocess.run(
        [sys.executable, str(ROOT / "menus" / "build_menu.py"),
         str(ROOT / "menus" / "joy-of-learning.json"), str(OUT / "joy-of-learning.html")],
        check=True,
    )


def publish_workbook():
    """Publish the current generated workbook alongside the student-facing site."""
    source = ROOT / "workbook" / "EDCOR310_Workbook.pdf"
    if not source.exists():
        return
    destination = OUT / "downloads" / "EDCOR310_Workbook.pdf"
    destination.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(source, destination)


def add_panini(path, book, page):
    """Load the purple panini (panini/) on a page that isn't a chapter. Econ 150's build/wrap_pages.py has the same."""
    html = path.read_text(encoding="utf-8")
    if "etb-purple.js" not in html:
        tags = ('<link rel="stylesheet" href="/assets/etb-panini.css">\n'
                f'<script src="/assets/etb-purple.js" defer data-book="{book}" data-page="{page}"></script>\n')
        path.write_text(html.replace("</head>", tags + "</head>", 1), encoding="utf-8")


def main():
    # Reading times first: rewrite any title card whose "~ N min read" no longer fits the chapter,
    # so the chapters and the contents page agree. The rule is in build/reading_time.py.
    reading_time.report(reading_time.update_pages(reading_time.pages(SRC)), ROOT, write=True)
    units, chapters, supplements = load_book()
    (OUT / "contents").mkdir(parents=True, exist_ok=True)
    (OUT / "assets").mkdir(parents=True, exist_ok=True)
    build_cover()
    publish_workbook()
    publish_chapters()
    publish_drafts()
    publish_review_pages()
    # The full-book search reads site/search-index.json, built from the chapters' current text.
    search_index.report(search_index.write_index(SRC, OUT / "search-index.json"), OUT / "search-index.json", ROOT, write=True)
    publish_recorded_lectures()
    publish_menu()
    pages = front_pages(units, chapters, supplements)
    # The Mastery Tracker lists chapters only, so it comes from the contents without review pages.
    pages["tracker/index.html"] = front_pages(units, chapters, supplements, with_reviews=False)["tracker/index.html"]
    pages["index.html"] = pages["index.html"].replace(
        '<div class="fm-actions">',
        '<div class="fm-actions">\n      <a class="fm-btn fm-btn-quiet" href="/downloads/EDCOR310_Workbook.pdf">Download the course workbook</a>',
        1,
    )
    for path, content in pages.items():
        (OUT / path).parent.mkdir(parents=True, exist_ok=True)
        (OUT / path).write_text(content)
    print(f"{len(units)} units, {len(chapters)} chapters, {len(supplements)} supplements")
    for u in units:
        print(f"  {u['label']}: {u['name']} | {chapter_range(u)} | {len(u['outcomes'])} outcomes | intro paras {len(u['intro'])}")
    # Warnings only: aphorism labels, recaps that don't match their cards, and leftover per-chapter aphorism styles.
    subprocess.run([sys.executable, str(ROOT / "aphorism" / "check_aphorisms.py"), str(SRC)], check=False)
    # The pages outside the chapters get panini too (the tracker loads its own; see frontmatter/frontmatter.py).
    for name, page in (("joy-of-learning.html", "joy"), ("about.html", "about"), ("contents/index.html", "contents"),
                       ("how-to-get-the-most-out-of-this-book.html", "howto"), ("recorded-lectures.html", "lectures")):
        add_panini(OUT / name, "learning", page)


if __name__ == "__main__":
    main()
