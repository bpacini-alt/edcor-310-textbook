# Working in this repository

This file is for every collaborator, human or AI (Claude, ChatGPT/Codex). Read it before changing anything, then read:

- `REPOSITORY-HOUSEKEEPING.md`: how collaborators coordinate, and the cleanup rules
- `PROJECT-PRIORITIES.md`: what matters most right now and what is deliberately deferred

`REPOSITORY-HOUSEKEEPING.md` is the same in both textbook repositories (`edcor-310-textbook` and `Econ-150-textbook`); change it in both, in matching pull requests.

`PROJECT-PRIORITIES.md` is each book's own list of what it needs. The goal is that each book's file lists everything that book needs, not that the two files match. When an item applies to both books (the shared design and tools, decisions about the series, work planned for both), put it in both files, in matching pull requests. When it applies to only one book, put it only in that book's file. Expect the two files to differ more over time.


## Chapter mental-anchor images

For chapter-anchor work, read [the shared workflow](docs/CHAPTER-ANCHOR-WORKFLOW.md), the [current cross-book handoff](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/CHAPTER-ANCHOR-HANDOFF.md), and the [chapter ledger](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/CHAPTER-MENTAL-ANCHOR-TRACKER.md). They record Benjamin's approved visual styles, image-version decisions, GitHub filing direction, build/PR requirements, and the next work. Keep the shared workflow identical in both repositories.

For this workflow, when the available tools cannot promote a draft and Benjamin has requested a mergeable PR, prepare and verify the branch before opening one ready-for-review PR. This is the chapter-anchor exception to early draft-claim timing here and in `REPOSITORY-HOUSEKEEPING.md`; avoid duplicate draft/final PRs.

## The short version

1. Start from the current `main`. Check open pull requests and the last few merges for the same task.
2. Claim the work: open a draft pull request titled with the task as soon as you start.
3. Every collaborator change goes through a branch and a pull request. The private prose editor is the documented exception: Benjamin's Save and publish action commits chapter prose directly to `main`.
4. Before you ask for review, open the pull request's **Files changed** tab and confirm it touches only the files you meant to change.
5. Merging is Benjamin's approval. Don't merge, close, or overwrite someone else's pull request.
6. Ask Benjamin before deleting files or branches.

## How this book is built (EDCOR 310)

The website is learning.benjaminpacini.com, served by Cloudflare from the `site/` folder (see `wrangler.jsonc`). Requests to `/api/*` go to `feedback/worker.js` instead.

| Folder | What it is | Edit it? |
|---|---|---|
| `etb-live/` | The chapter source: every page as captured from EdTechBooks, plus `manifest.json` (book order and titles). Chapter images are in `etb-live/images/`, at the same paths the pages use (`/images/content_images/…`); the build copies them into `site/images/`. | Yes. Chapter content changes go here. |
| `site/` | The published website, **generated** by `build/build_site.py` | **Never by hand**, except for the private editor's paired update when it saves chapter prose. The next build overwrites other hand edits. |
| `build/` | `build_site.py`, `reading_time.py` (see "Reading times" below), and the web version of the cover | Yes |
| `frontmatter/` | The cover, contents, and About page design, shared with Econ 150 (see "Shared") | Yes, in matching pull requests |
| `audio/` | The audio player, narration tools, and previews | Yes (player: see "Shared") |
| `feedback/` | The Report a problem button and the function that receives reports | Yes (see "Shared") |
| `menus/` | The Joy of Learning reading menu: `joy-of-learning.json` holds every reading. `build/build_site.py` turns it into `site/joy-of-learning.html` | Yes, the data file (see `menus/README.md` and "Shared") |
| `original/` | The October 2026 import from Google Drive | No. Archive only. |
| `workbook/` | The printed course workbook: the finished PDF and the scripts that build it (see `workbook/README.md`) | Yes. Rebuild the PDF in the same pull request. |

After changing anything in `etb-live/`, `build/`, `menus/`, or the player, run `python3 build/build_site.py` from the repository root and commit the regenerated `site/` files in the same pull request.

**Check for lost text.** Before you ask for review of a rewritten chapter, run `python3 build/check_lost_text.py etb-live/chapterN.html`. It lists every sentence the page had before and doesn't have now. Every line should be a change you meant to make.

**Drafts for review.** A rewritten chapter can be published for review before it replaces the live one: put it in `etb-live/` under its own name (for example `chapter16a.html`) and list it in `DRAFTS` in `build/build_site.py`. The build publishes it at its own address with a "Draft for review" banner, keeps it out of the contents and the Previous / Next bar, and asks search engines not to index it. When the draft is approved, its text replaces the chapter's file and its `DRAFTS` entry is removed.

A page's styles must live in its `etb-live/` file, not only in `site/`. The build checks this: if a rebuilt page would have fewer `<style>` blocks than the published one, it leaves that page alone and stops with a message naming it. Copy the missing styles into the `etb-live/` file rather than working around the check.

## Private prose editor

# Private prose editor

The book pages include an **Edit** link for the content pages listed in `etb-live/manifest.json`. The editor is served at `/editor/`; Cloudflare Access must protect `learning.benjaminpacini.com/editor/*`. The Worker also validates the Access JWT and allows only the three email addresses in `feedback/worker.js`.

For each Worker, set these top-level Worker variables and secrets in Cloudflare:

- Text variable `ACCESS_TEAM_DOMAIN`: the full Access team origin, such as `https://your-team.cloudflareaccess.com`.
- Text variable `ACCESS_AUD`: the Application Audience tag for that book's `/editor/*` Access application.
- Secret `EDITOR_GITHUB_TOKEN`: a fine-grained token with Contents: Read and write for this textbook repository only.

The two repositories use the same `feedback/worker.js` and `editor/index.html`, but each has its own Access application audience and its own Worker secret. The token is never stored in Git or sent to the browser.

The editor writes to `main` when Benjamin selects **Save and publish**. EDCOR's Worker updates both `etb-live/<page>.html` and its generated `site/<page>.html` in one Git commit. Cloudflare deploys the commit through the repository's existing deployment connection.

The editor changes only page text. It keeps every style, script, and link the page already has, and it refuses to publish if a save would remove any of them. (An earlier version dropped `<style>` blocks at the top of an `etb-live/` file and stripped scripts inside the page; see the October 24, 2026 fix.)

## Shared between the two books

- **Audio player:** `audio/player/etb-audio.js` and `audio/player/etb-audio.css` are the one place to edit the player, and both repositories must carry identical copies. Change both in matching pull requests. Never edit the copies the builds place in the published folder.
- **Report a problem button:** `feedback/report.js` (the button and form) and `feedback/worker.js` (receives reports at `/api/report` and files each one as an issue in the private `bpacini-alt/textbook-feedback` repository) are shared the same way as the audio player: identical copies in both repositories, changed in matching pull requests. The builds copy `report.js` into the published folder; never edit that copy. The function needs a `GITHUB_TOKEN` secret, set in each Worker's settings in Cloudflare. It never goes in the repository.
  - **Where it goes:** Worker → **Settings** → the top-level **Variables and Secrets** section → **Add variable**, Type **Secret**, then **Deploy**. Not the "Variables and secrets" box inside the **Build** section: that one is only available while the site builds, and the button can't see it. A plain **Text** variable gets wiped by the next deploy, so it must be a Secret.
  - **The token:** a fine-grained GitHub token limited to `textbook-feedback`, with Issues: Read and write. It expires yearly. To renew, regenerate it on GitHub and click **Rotate** on the secret in both Workers. If the button says "That didn't send," a missing or expired token is the first thing to check (the function answers `not_configured` when it has none).
- **Joy reading menus:** `menus/build_menu.py`, `menus/joy-menu.css`, and `menus/joy-menu.js` are identical in both repositories and change in matching pull requests. Each repository keeps its own menu data (`menus/joy-of-learning.json` here in EDCOR 310, `menus/joy-of-econ.json` in Econ 150). See `menus/README.md`.
- **Key aphorism boxes:** `aphorism/etb-aphorism.css` (the box styles) and `aphorism/check_aphorisms.py` (a warnings-only check each build runs) are identical in both repositories and change in matching pull requests. The builds copy the stylesheet into the published assets folder and link it from every page; chapters don't carry their own copies of the box styles. Each in-text box is labeled **Key aphorism** and appears beside the idea it expresses. In EDCOR 310, every box has a short explanation and a **Learn more** list (Source, Meaning, Why it matters), including boxes for our own lines; the format is in `docs/APHORISM-BANK.md`. Do not add a separate end-of-chapter **Key aphorisms** recap list; the warnings-only check flags any leftover list. Which lines are approved is recorded in the cross-book aphorism program in the Econ 150 repository (`docs/APHORISM-EDITORIAL-PROGRAM.md` and `docs/APHORISM-CANDIDATE-BANK.md`).
- **Captions (EDCOR 310 only, for now):** `captions/etb-captions.css` is the one place to style image captions, source lines (stat-card and chart sources), and quotations set apart from the prose (`blockquote.etb-quote`). The build copies it into the published assets folder and links it from every page. Chapters don't set their own caption styles, and figcaptions carry no inline `style`. Econ 150 doesn't use it yet; if it adopts it, keep the two copies identical and change them in matching pull requests.
- **Boxes and tables:** `boxes/etb-boxes.css` is the one place to style research, gospel lens, note, classroom, case, and worked example boxes, plus chapter tables. It is identical in both repositories and changes in matching pull requests. The builds copy it into the published assets folder and link it from every page; chapters don't carry their own copies. Benjamin approved the design December 22, 2026. EDCOR 310: Chapters 1 and 2 use it; other chapters change over as they are revised. Prefer prose, and use a box only when it earns its place. In a research box, the finding is the title, the citation is the line under it, and the limit goes last after "Keep in mind."
- **Classroom stories:** a gold `etb-box--story` box holds a true story told by one of the authors. It opens with the storyteller's photo (or initials until there is one), name, and where the story comes from, then a title and the story. It's for the authors' own stories, not made-up examples. Where more could go is in `PROJECT-PRIORITIES.md` ("Add classroom stories").
- **Rows that open inside a box:** `etb-fold` puts several related tools in one box. Keep the name, the strength of the evidence, and one line visible on each row. Use it in place of a stack of boxes (see Chapter 21, Concept 4).
- **Key framework boxes (EDCOR 310):** a berry `etb-box--framework` box asks the same three questions of every big framework: what it helps you see, what it leaves out, and what the research can say. The definition, the format, and which frameworks get one are in `docs/KEY-FRAMEWORK-BANK.md`. The styles are in the shared `boxes/etb-boxes.css`.
- **Key Thinker cards:** `thinker/etb-thinker.css` and `thinker/etb-thinker.js` are the one place to style and animate the cards, identical in both repositories and changed in matching pull requests. The build copies them, and the portraits in `thinker/portraits/`, into the published assets folder, and links them only on pages that have a card. Portraits are made in Econ 150's `thinker/` folder, where their credits are recorded. Which thinkers get a card is decided in Econ 150's `docs/KEY-THINKER-PROGRAM.md`; most chapters have none. See `thinker/README.md`.
- **Legendary runs and Pacini's Deli:** `legendary/` (the runs at the bottom of each unit review page) and `panini/` (the deli case in the reader and on the Mastery Tracker) are identical in both repositories and change in matching pull requests. The builds copy them into the published assets folder; never edit those copies. The Legendary cases come from `practice-engines` (`tools/build_legendary.py`). This repository is public, so those cases must never be used in Canvas.
- **Front pages:** `frontmatter/frontmatter.py` draws both books' cover, contents, and About pages from one design. Both repositories carry identical copies; change it in matching pull requests. Each book passes its own titles, chapters, and colors from its build script (EDCOR 310: `build/build_site.py`; Econ 150: `build/build_front.py`). Never edit the generated pages by hand.
- **Reading times:** `build/reading_time.py` sets the "~ N min read" on every chapter's title card. Both repositories carry identical copies; change it in matching pull requests. The rule: count the text the Listen button reads, divide by 180 words a minute, and round to the nearest 5 minutes. Never type a reading time by hand. Each book's build (EDCOR 310: `build/build_site.py`; Econ 150: `build/build_front.py`) updates any card that is out of date, then draws the contents page from the cards.
  - **After editing a chapter,** run `python3 build/reading_time.py --check`. If it lists the chapter, run the build and commit the new time with the edit.
  - **Private editor saves** skip the build, so a chapter edited there keeps its old time until the next build. The check catches it.
  - **Keep it in step with the player:** if the Listen button's skip list (`SKIP` in `audio/player/etb-audio.js`) changes, change `SKIP_CLASSES` in `reading_time.py` to match.
- **Full-book search:** `search/book-search.js` and `search/book-search.css` (the search and the highlights a result opens with) and `build/search_index.py` (writes `search-index.json`) are identical in both repositories and change in matching pull requests. Each book's build (EDCOR 310: `build/build_site.py`; Econ 150: `build/build_front.py`) writes the index and copies the search files into the published assets folder; never edit those copies. After editing chapter text, run `python3 build/search_index.py --check`; if it says the index is out of date, run the build and commit the new index with the edit.
- **Covers:** the full-size EdTechBooks cover is archived at `etb-live/cover.png`. The web version, cleaned up for the new site, is `build/cover-web.png`.

## Known Cloudflare behavior

Every pull request gets a Cloudflare preview. A few minutes after you push, Cloudflare's bot comments on the pull request with a preview address (for example `https://<branch-name>-science-of-learning.bpacini.workers.dev` for EDCOR 310, or `…-econ-150-textbook.bpacini.workers.dev` for Econ 150). Use it to check the pages you changed before asking Benjamin to merge, and give him the links. The live site updates after a merge to `main`; after merging, open the live site and check the pages you changed.

## Writing for students

Anything students read should be clear and simple, in a plain human voice. Use AI-cadence constructions sparingly: reveal pairs, drumroll setups, strings of fragments, punchy pairs, "not this, but that."

**Titles and headings use Title Case** (every concept title and every h2, h3 and h4 in a chapter). Eyebrows are exempt. After adding or editing headings, run `python3 build/title_case_headings.py --check`; if it lists any, run it without `--check` to fix them. It only adds capitals and never changes wording. Both textbook repositories carry identical copies of the tool.

## Open decision

The two books are built differently (see "How this book is built"). Benjamin has not yet decided whether to make them match. Until he does, follow each repository's own method and don't convert one to the other.

## Closing out a chat

When Benjamin says "close out," or a chat shifts to an unrelated topic, follow the close-out protocol in his `stewardship-system` repo (`CLOSE-OUT.md`). ChatGPT: if you haven't discussed that protocol with Benjamin yet, read the note for ChatGPT in that repo's `AGENTS.md` and ask him before adopting it.
