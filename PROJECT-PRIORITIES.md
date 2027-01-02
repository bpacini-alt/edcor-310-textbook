# Textbook Priorities

**Status:** Initial strategic roadmap  
**Purpose:** Keep textbook development focused on the changes most likely to improve student learning and use right now.

**Time-bound work for the start of Winter 2027** (for both courses) is on the [Winter 2027 launch list](https://github.com/bpacini-alt/course-team/blob/main/projects/winter-2027-launch.md) in the private `course-team` repository, not here.

- [x] **Finish the Learning chapter-art pass across all 26 chapters.** Live and verified December 31, 2026. The [art index](docs/chapter-anchors/anchor-index.md) records the four unit styles and completed placements. The final changes are in [PR #542](https://github.com/bpacini-alt/edcor-310-textbook/pull/542) and [#543](https://github.com/bpacini-alt/edcor-310-textbook/pull/543).

## The governing question

Whenever a new idea, task, or request appears, ask:

> Is this the most important thing we could be doing for students right now?

The answer should be based on four considerations:

1. **Student impact:** Will this materially improve understanding, practice, retention, access, or motivation?
2. **Reach:** Will it help many students across many chapters, or only a narrow edge case?
3. **Leverage:** Does it create infrastructure or reusable components that make later improvements easier?
4. **Cost and readiness:** Can we implement and maintain it reliably with the tools and time available now?

An attractive feature should be deferred when it is less valuable than improving the core content, fixing broken workflows, or finishing a high-impact feature already underway.

## Repository stewardship

The textbook repositories should stay orderly enough that the current state is obvious to both humans and AI collaborators. I will serve as the repository housekeeper: periodically inspect the repositories, notice drift, and propose cleanup before clutter becomes a problem.

I should watch for:

- outdated drafts, abandoned experiments, and duplicate files;
- generated files that are no longer produced by the current build;
- orphaned images, audio, PDFs, scripts, and other assets;
- broken links and references to renamed or removed chapters;
- obsolete instructions, configuration, and documentation;
- inconsistent naming, folder structure, or chapter conventions;
- stale branches, issues, and project entries when they obscure the active work;
- build artifacts or temporary files that do not belong in the source repository;
- divergence between the published book and the actual source files.

The default behavior is **inspect, report, recommend, then act**:

1. Identify the item and explain why it appears obsolete, duplicated, or misplaced.
2. Check whether anything currently references or depends on it.
3. Recommend the safest action: keep, move, rename, archive, or delete.
4. Ask the author before deleting files, removing branches, or making other irreversible changes.
5. Record meaningful cleanup decisions so the same question does not recur.

Safe reversible improvements—such as fixing links, clarifying documentation, standardizing names, or reorganizing clearly misplaced files—may be proposed as ordinary maintenance. Deletion is never assumed merely because a file is old.

### Archived exploratory PRs — preserve before closing (November 7, 2026)

These PRs contain useful experiments, but they are not current merge candidates. Before closing them, preserve the following restart points. Any future implementation should begin from current `main`, not from the old branch.

- **EDCOR PR #99 — Chapter 16 Precise Practice draft.** This was a review-only instructional design prototype with six concept coverage targets, foundational and applied examples, short AAQ-inspired Research Detective work, an EBQ-inspired Evidence-Based Decision, five-point exemplary answers, classroom judgment, and a compact chapter-end experience. It did not modify the live chapter. Research summaries require original-source verification. If revived, rebuild from the current Precise Practice design notebook and current Chapter 16.
- **EDCOR PR #102 — Chapter 15 Precise Practice first pass.** This was a review-only prototype with concept checkpoints, Tier 1–3 items, a mixed chapter readiness check, interleaving, five-correct-and-understood progression, and self-comparison rubrics rather than automated essay scoring. It did not modify the live chapter. Research summaries and items require instructor/content review. Revisit only after the current practice pilots clarify what should scale.
- **EDCOR PR #111 — Chapter 13 research-to-practice video prototype.** This separate draft explored two research-video boxes, responsive video cards, expandable primary-research links, and a non-indexed prototype page. The live Chapter 13 research-video work has since been handled by PRs #114–#116. Preserve any useful research citations, placement ideas, or side-quest styling, but treat this PR as superseded rather than a second live implementation.

The canonical place for cross-book practice ideas is the [Precise Practice design notebook](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/PRECISE-PRACTICE-DESIGN.md). Closing these PRs means “defer and preserve,” not “reject the ideas.”

### Completed priorities (recorded October 31, 2026)

These items are complete on `main`. They remain documented here as a record, but are no longer active priorities.

- **Localize the 15 EdTechBooks images.** All 10 Econ 150 images and all 5 EDCOR 310 images now live in the repositories and are served locally. Verified by Econ 150 PR #14 and EDCOR 310 PR #15.
- **Correct the original EDCOR 310 reading-time mismatch.** The home-page total now uses the chapter title-card estimates. Verified by EDCOR 310 PR #15. This does not close the separate, broader reading-time audit.
- **Correct the Econ 150 Chapter 16 typo.** “argu e” was corrected to “argue.” Verified by Econ 150 PR #14.
- **Enable Cloudflare preview URLs for pull requests.** Both repositories now post preview addresses for review before merging.
- **Build the basic shared cover/contents architecture.** The cover pages, contents pages, book-specific accent colors, and shared front-matter template are in place. Verified by EDCOR 310 PR #29 and its matching Econ 150 change. Remaining front-matter writing and the shared chapter-page top bar remain active work.
- **Rebuild Econ 150 Chapter 16 and redistribute the material that belonged in Chapter 12.** Verified by Econ 150 PRs #105 and #106 and `review/CH16-REBUILD.md`.
- **Replace EDCOR 310 Chapter 16 and complete its matching edits and citation checks.** Verified by EDCOR 310 PR #87, `docs/CHAPTER-16-MATCHING-EDITS.md`, and the current Chapter 16 source.

- **Complete the GitHub security setup (November 2, 2026).** Enabled account security, secret scanning and push protection, `main` rulesets, and Dependabot alerts for both textbook repositories.

### Deferred branch cleanup

Keep routine branch cleanup report-first and approval-gated. Enable automatic deletion of head branches after merged pull requests where appropriate, but do not delete arbitrary branches merely because they have no open pull request. During the Friday cleanup, inspect branches with no open PR and no known active use, then classify each as **safe to delete**, **needs review**, or **retain**. Before deleting any candidate, re-check for open-PR dependencies and preserve `main`, protected coordination/documentation branches—including `docs/collaborator-coordination-clean-20261021` and Econ 150's `docs/reading-times-note`—as well as any branch containing unique unmerged work or serving an active preview. Record the branch name and head commit SHA before deletion. **Status:** Deferred; do not implement branch deletion automatically yet.

When Claude or another collaborator has recently worked in the repository, first inspect the current state and recent history before cleaning up. Do not mistake unfamiliarity for obsolescence, and do not delete work simply because it is not part of the current preferred workflow.

### Deferred course-source work:

- **EDCOR 310 Top Hat quiz sources (recorded November 10, 2026):** Benjamin is gathering the EDCOR 310 quizzes and practice quizzes. When they arrive, add them to the EDCOR 310 sources table in `READING-CHECK-QUIZ-QTI-WORKFLOW.md` (in both repositories) so slots 7–9 of the class quiz can draw on them. Until then, EDCOR quizzes use the chapters and the concept banks in `practice-engines/legacy/edcor-310/supporting/`.
- **EDCOR 310:** obtain a fresh Canvas LMS export in a later pass, keep it private, and use it alongside the reading calendar and slide decks to make the course easier to improve and maintain for future semesters.
- **EDCOR 200:** before teaching it again, gather the current course materials into a separate private course archive/repository. This is a future planning item, not current implementation work.

## Strategic order of work

### Priority 0 — Establish the source of truth and working system

Before expanding the books, make sure the basic system is dependable.

- Identify the two books and their intended audiences.
- Confirm the repository structure and build instructions.
- Make sure chapters render correctly and consistently.
- Identify broken links, missing assets, failed builds, accessibility problems, and confusing navigation.
- Establish a simple issue/project system with priorities, owners, status, and next actions.
- Create a lightweight definition of done for chapter work and feature work.

**Why this comes first:** Every later feature is less valuable if students cannot reliably access or use the books.

### Priority 1 — Polish and standardize each book

Make each book clear, coherent, accessible, and trustworthy before adding substantial new functionality.

- Standardize formatting **within each book**: headings, terminology, examples, figures, exercises, answer/review patterns, and page conventions. Do not force EDCOR 310 and Econ 150 into identical presentation when their audiences or content call for different choices.
- Apply the shared [textbook box master tracker](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/TEXTBOOK-BOX-TYPES-TRACKER.md) chapter by chapter, starting with Benjamin's Learning 1 and 2 pilots. Use it for the box taxonomy, preview examples, and review log. Confirm accessible contrast when a design is implemented.
- Improve chapter organization and navigation.
- Remove confusing or redundant material.
- Repair technical rough edges and inconsistent presentation.
- Conduct a dedicated readability and accessibility pass: plain language, heading hierarchy, link text, alt text, contrast, keyboard navigation, focus states, screen-reader labels, mobile layout, and basic usability.
- Put reference lists in expandable/drop-down sections so sources remain available without interrupting the reading flow. Treat this as a substantial evidence-and-sourcing pass: transparency must not become a way to hide inconvenient evidence, and design choices must not reinforce confirmation bias.
- Identify the chapters where students are most likely to get lost or misunderstand the central idea.

#### Reader standard — chapter opening and hook sequence (decided December 7, 2026; updated December 8)

Benjamin approved the reader design tried on Learning Chapter 1 ([Learning PR #240](https://github.com/bpacini-alt/edcor-310-textbook/pull/240)) as the standard for every chapter from now on, then refined it on December 8 (Learning #242–#244, Econ #285–#287). It lives in the shared reader files (`reader/reader.css` and `reader/reader.js`, identical styles in both books), so each chapter converted to the reader gets it automatically. It's live on Learning 1–2 and Econ 0–1; the remaining chapters convert over Christmas break.

What the standard includes:

- **Opening:** a large chapter image with the title card resting on its lower edge, a lighter palette, a serif title, and the chapter number as a watermark. The image holds in place while the card slides over it. A chapter with no opening image shows the title card alone, like a title page.
- **The opening sequence:** it plays in this order as the student scrolls, and in reverse when they scroll back up.
  1. **Lights down.** The page fades gradually to black. The header, outline, and title card fade out early so the middle of the fade isn't cluttered, and scrollbars fade with the page.
  2. **The hook on black.** The hook stays hidden until the page is fully dark, then appears once, in light type. Nothing sits gray on gray, and no image ever sits behind hook text.
  3. **The returning image, if the chapter has one.** It rises into the middle of the screen and holds while the lights come back up. Without one, a short dark pause follows the hook instead.
  4. **The Big Picture alone.** The Big Picture (its label and box) settles in the middle of the screen and fades up there as the lights come back, on an otherwise empty page. It holds, which tells students this is the chapter's main idea. (A Big Picture too tall for the screen scrolls normally instead of holding.)
  5. **The rest of the chapter.** As the Big Picture moves up, the header, the outline, and the rest of the chapter fade back in.
- **Turning it off:** students can turn the sequence off under Aa ("Dark opening for the story"). It's a slow fade with no flashing, but the switch matters for students with light or motion sensitivities.
- **Reading:** running text held near 68 characters a line, with boxes, tables, and widgets left full width; the outline highlights the section being read.
- **Progress (rebuilt December 10, 2026; see "Progress circles" below):** a practice circle in the header; on wide screens, hovering it shows a card with practice and reading; clicking opens the drawer (right side on wide screens, bottom sheet on phones): "Chapter progress" with two large circles, a "Next up" link, each concept once with a practice circle and a reading circle, one "How the Homework Works" guide, and a link to the Mastery Tracker. "I read this" sits at the end of each concept, with a progress card at the end of the chapter. Saved on the student's browser; students move, back up, or turn in their progress with My Data (see "Student sign-in and lightweight progress tracking").
- **Search:** searches the whole book by section (below).
- **Practice:** "Practice ▸" at the end of a concept opens that practice in a side sheet, with Expand for a large view.
- **Header (simplified December 29, 2026, Benjamin):** previous and next arrows around the chapter number, then Progress, Feedback, Search, Pacini's Deli, and settings. The Textbook, Practice, and Resources tabs are gone because they were rarely used, and the bottom pill went with them. Feedback opens a choice of Report a problem or Rate this page. See [the navigation standard](docs/CHAPTER-NAVIGATION-STANDARD.md).
- **Mixed practice first (December 29, 2026, Benjamin):** once a chapter is read, "Next up" and the end-of-chapter steps offer the Chapter Review before practice on one concept. Inside a concept's practice, types change after each question, and "Practice one type" is a small link (`docs/PRECISE-PRACTICE-ENGINE.md` in practice-engines). Ordered steps in Econ 150 keep their menu.
- **Phones:** a one-row header with the arrows, the progress circle, and a "⋯" menu for Feedback, Search, Pacini's Deli, and settings; the header slides away while scrolling down.
- **One time on the title card:** the reading estimate. The Listen button no longer shows its own length.

**Chapter content the sequence relies on.** Keep the Big Picture outside the `etb-hook`, between the opening story and Essential Vocabulary in reading order. The approved [Chapter Statement format](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/TEXTBOOK-BOX-TYPES-TRACKER.md#chapter-statement) keeps the label inside the box and sets `id="big-picture"` on the `etb-bigidea` wrapper. Older chapters still use an `etb-slbl` label followed by the `etb-bigidea` box. Check the opening sequence and the Big Picture link when updating a chapter.

**Images.** One opening image per chapter is the standard. A second, returning image ("Returning", shown right after the hook) is a classy extra, not a requirement: the Big Picture now carries the move from the hook back into the chapter. Markup and style rules are in the shared [anchor workflow](docs/CHAPTER-ANCHOR-WORKFLOW.md). Status of the reader chapters: Learning 1 has both images; Learning 2 and Econ 1 have an opening image; Econ 0 has none and stays that way.

**Image weight (done December 17, 2026).** Every opening image in both books now loads as a WebP display copy, with the approved PNG or GIF kept as the original. Learning: 23 files (including two reduced-motion stills), 55.0 MB down to 7.4 MB, in #341 and Learning #351. Econ: 17 files (including the Chapter 4 poster), 45.8 MB down to 6.7 MB, in Econ #348. The Chapter 4 animation went from 5.5 to 2.2 MB, and the rest dropped 84–95%. New opening images follow the same rule, recorded in `docs/CHAPTER-ANCHOR-WORKFLOW.md` (section 6).

**Full-book search (built December 8, 2026).** Search in the reader covers the whole book. It keeps two ideas from Tayleigh's prototype ([Econ issue #269](https://github.com/bpacini-alt/Econ-150-textbook/issues/269)): the search box, and opening a result with every match highlighted. Results point to sections, not whole chapters. This chapter's matches come first; a match in a section title counts most; "elastic" finds "elasticity" but "cost" doesn't find "costume"; and a phrase ("tragedy commons") finds "tragedy of the commons." A result opens at `/chapterN?search=…#concept-3`, with a small bar for stepping through the matches. That works on every page, including chapters not yet in the reader.

- **How it's built:** each book's build (EDCOR 310 `build/build_site.py`, Econ 150 `build/build_front.py`) runs the shared `build/search_index.py`, which writes one `search-index.json` (about 320 KB compressed for Econ, 400 KB for Learning, loaded the first time a student searches). The search itself is the shared `search/book-search.js` and `search/book-search.css`. All three are identical in both books; change them in matching pull requests. It searches the text the reading time counts, so exam practice, free-response prompts, and "Learn more" toggles aren't searched, and manifest pages titled "(DRAFT)" are left out.
- **Next: semantic search (Benjamin, January 2, 2027). About 30% done; worked on in stages, as time allows.** Let students search by meaning, so "why do kids forget" finds the forgetting curve. Nobody is waiting on it, and practice quality and the semester launch come first. The search box, the section index, and the jump to a result already exist.
  - **Done means:** the right section is in the top three for at least 85% of the [test questions](docs/SEARCH-QUESTIONS.md), it works on a phone, and Benjamin has approved the preview. If two rounds of tuning don't reach 85%, stop and show him what we have. The cheap fallback is teaching the word search everyday synonyms ("kids" for "students").
  - [ ] **Stage 1, test questions (a TA, then Benjamin):** about 40 questions in students' own words, each with the section it should find. The [TA project](https://github.com/bpacini-alt/course-team/blob/main/projects/search-questions.md) is in `course-team`. Benjamin checks the list (about 15 minutes). **Next action:** give it to a TA once the Top Hat quizzes for Chapters 1 and 2 are loaded.
  - [ ] **Stage 2, passages and model (Claude; needs Stage 1):** split the book at subheadings and paragraphs (sections run up to 3,500 words), then compare two or three search models on the questions. Nothing on the site changes.
  - [ ] **Stage 3, a preview (Claude):** run the chosen model through the site's Cloudflare Worker, and show matches by meaning under the word matches. If the model is unavailable or over Cloudflare's free daily limit, students still get the word search. A result should highlight the passage it found, since it may share no words with the question. The search files are shared with Econ, so keep the new part switched off there.
  - [ ] **Stage 4, try it (a TA, then Benjamin):** about an hour on a phone and a laptop, listing bad results. Fix them, then Benjamin approves and it goes live.
  - [ ] **Stage 5, upkeep:** the build redoes only the passages that changed, and its check says when the index is out of date. Private editor saves skip the build, so they need to be caught here too.
  - [ ] **Stage 6, Econ:** add it to Econ's list and repeat with its own test questions, once Learning works.
  - **Decided (Benjamin, January 2, 2027):** show passages from the book, not answers written by AI. Choose the results for searches about abuse and suicide by hand. Don't save what students type.
  - **First try (January 2, 2027):** a quick test outside the site, with a very small model and passages cut every 160 words. It found good sections for "how do I get kids to remember stuff" and "calling on students randomly," where the word search finds nothing. It missed "why do kids forget" and "what if a student is being abused." So the idea works, but Stage 2 matters. Processing the whole book took under 8 minutes, so there's no need to wait for the text to stop changing.
- **After editing chapter text,** run `python3 build/search_index.py --check`, like the reading-time check. Private editor saves skip the build, so the index catches up at the next build.
- **If phones feel slow,** Pagefind is the off-the-shelf alternative (lighter on phones, better word endings), at the cost of an outside tool in every build.

**Night mode (December 8, 2026).** Chapters set many of their own colors for a white page. In Night mode the reader now checks every piece of chapter text and gives anything below normal reading contrast (4.5:1) a light or dark color to match what's behind it, and table rows lose their white stripes. Practice panels and callout boxes keep their light backgrounds with dark text, which is readable but bright; dark versions of those are a later polish item.

#### Done — Convert Learning to the reader format (recorded December 14, 2026; finished December 24)

**Update December 24, 2026: every chapter, 1–26, is in the reader with the Mastery Tracker** (#438; Econ #396). Only Chapters 1 and 2 have the dark opening. The other chapters get it after Benjamin reads the whole chapter. Old Retrieval Practice and misconception boxes in Chapters 14–26 moved into practice December 25 ([#442](https://github.com/bpacini-alt/edcor-310-textbook/pull/442)). The new versions of Chapters 14–20 replace the same pages, so check their practice and callouts against the new text when each one is approved. To undo the conversion, revert #438 or lower `LAST_READER_CHAPTER` in `build/build_site.py`. The rest of this section is history.

**Light opening: live in all 26 chapters (approved January 2, 2027; [#565](https://github.com/bpacini-alt/edcor-310-textbook/pull/565)).** The title card rests on the picture, lifts off, and leaves the whole picture alone. After the hook, the Big Picture’s headline holds alone in the middle of the screen. Then its text and the rest of the chapter come back together, and everything scrolls normally. The page stays white. The fade to black is saved for the unit review pages, so **don’t turn the dark opening on for any chapter.** See the [unit review plan](docs/unit-overview-art/README.md). The plan below is what this replaced.

**Dark opening plan (Benjamin, December 30, 2026):** he has finished Chapters 1–15. Leave the dark opening off for now, finish the remaining chapters, and then turn it on for all of them at once (`DARK_OPENING` in `build/build_site.py`). This replaces turning it on one chapter at a time. **Ready now (January 2, 2027): all 26 chapters are finished and live.** Next action: turn it on for Chapters 3–26 on a preview, check every opening on a phone and a computer, and give Benjamin the link.

**Status: done except Benjamin's read-throughs (updated December 16, 2026).** Chapters 1–8 are all in the reader format and mastery model; Chapters 5–8 joined December 15 (practice-engines #229, Learning #310, Econ #321). Chapter 8's three Misconception callouts are merged and live (practice-engines #242, Learning #314). On December 16 Claude checked the live Chapters 5–8: each has the reader with no fade, the Big Picture banner, the Mastery Tracker (Week 3 Quiz link for 5–6, Week 4 for 7–8), and the final reasoning task, plus the callouts (Ch 5: 1, Ch 6: 2, Ch 8: 3). Still open: Benjamin's own read-through of Chapters 3–8, after which each one joins `DARK_OPENING`. Earlier: the no-fade switch (`DARK_OPENING` in `build/build_site.py`; a chapter joins it only after Benjamin reviews the whole chapter), and Chapters 3–4 in the reader format and mastery model with their readiness checks, final tasks, and the Week 2 Quiz link (practice-engines #221, Learning #301, Econ #318). Canvas links for later: Week 3 Quiz is module item 45051568, Week 4 Quiz is 45051594. Recheck this section against `main` before picking it up, since it is a snapshot.

**The goal.** Learning Chapters 1–8 should match Chapters 1–2 in every way **except the dark-opening fade**: the new reader format, the Mastery Tracker and progress dashboard, the new Misconception callouts (with "Blunder or Fact?" practice behind each one), and the old Retrieval Practice and misconception boxes folded into the chapter practice and removed from the page. A chapter gets the fade only after Benjamin has personally reviewed the whole chapter. Chapters 1–2 keep theirs.

**Where things stand (updated December 16, 2026)**

| Ch | Reader format + Mastery Tracker | Old boxes still on the page (retrieval / misconception) | Misconception callouts | Notes |
|---|---|---|---|---|
| 1 | Yes | Done (Dec 14) | 3 | Old boxes folded into practice and callouts placed December 14 (practice-engines #223, Learning #303) |
| 2 | Yes | Done (Dec 14) | 4 | Same (Learning #304) |
| 3 | Yes (no fade), Dec 14 | Done | 2 | "Blunder or Fact?" practice live (practice-engines #216, Learning #293, merged December 14) |
| 4 | Yes (no fade), Dec 14 | Done | 3 | Same |
| 5 | Yes (no fade), Dec 15 | Done; the Leader's call box moved into practice as the Leader's Call worked example (Dec 17) | 1 | Revised chapter promoted December 14 (#290, #297); boxes converted December 14 (practice-engines #227, Learning #307) |
| 6 | Yes (no fade), Dec 15 | Done (Dec 14) | 2 | Revised chapter live December 15: Mayleigh’s draft (#313) with Benjamin’s review decisions (Learning #315; practice-engines #243). Its Leader’s call went into practice rather than staying on the page. No fade until Benjamin reviews the whole chapter |
| 7 | Yes (no fade), Dec 15 | Done (Dec 14) | None (no old misconception boxes) | Same drafts |
| 8 | Yes (no fade), Dec 15 | None | 3 (Concepts 2–4), built Dec 15 | Nothing to fold in; callouts live December 15 (practice-engines #242, Learning #314). **Rewritten chapter approved by Benjamin and live December 22** (Learning #388), with matching practice (practice-engines #264, Learning #390). Left for Chapter 8: (1) the fade, which Benjamin wants off until the practice is sorted; (2) the Leader’s Call; (3) Canvas: item e310-0291 states a gratitude effect size (d ≈ 0.20–0.34) the chapter no longer gives, and the feedback on proposed item e310-1218 still says “barely happier” and “doesn’t survive scrutiny” (change only with Benjamin’s approval); (4) the Canvas crosswalk; (5) an independent check of the practice |

Readiness checks and final reasoning tasks: live for Chapters 1–8 (3–4 on December 14, 5–8 on December 15). The held drafts (practice-engines #206, Learning #282) now matter only for Chapters 17–26.

**Fixes that were made in #218 / #295 before merging** (from Claude's December 14 review; all done, both merged December 14):
- Each "Explain First, Then Choose" activity has only one or two cases; the bank-size standard asks for 8 for a think-first pool. Write more cases or fold them into the Tier 3 mix.
- In Chapter 7, Concepts 3 and 5, the key is the longest choice (length cue).
- Plain-language pass on dense options and feedback lines.
- Chapter 6 absences/GPA case: one distractor is wrong twice over and too easy for Tier 3.
- #295 is Stage 1 only: it still needs the ten Retrieval Practice boxes removed, the Chapter 6 callouts with their "Practice this" links, the Hattie cautions moved into prose, and a search-index update. Merge #218 before #295.

**The fade needs a switch first.** `reader/reader.js` runs the dark opening for every chapter in `READER_PILOT` (`build/build_site.py`). Before Chapters 3–8 join, add a per-chapter way to leave the fade off.

**Suggested order:** (1) ~~add the no-fade switch~~ done; (1b) ~~Chapters 3–4 into the reader format and Mastery Tracker~~ done; (2) ~~convert Chapters 1–2's boxes~~ done December 14 (Learning #303, #304; practice-engines #223); (3) ~~fix and finish #218 / #295 for Chapters 6–7~~ done December 14 (also Chapter 5's boxes: practice-engines #227, Learning #307; its Leader's call box stays; see below); (4) take the readiness and final-task drafts off hold for 3–6 and build them for 7–8 — done December 15 (practice-engines #229); (5) ~~convert Chapter 5~~ done December 14; (6) move Chapters 3–8 into the reader format and the Mastery Tracker — 3–4 done December 14; 5–8 done December 15 (Learning #310, Econ #321).

**Chapter 5's Leader's call box: an exception worth considering more deeply (Benjamin, December 15, 2026).** The box (end of The Replication Crisis: the vendor's 18-student study at p = .04) stays on the page. It came with Mayleigh's revision and is the only one of its kind. Unlike the Retrieval Practice boxes, it isn't a quiz prompt that practice can replace: it's a worked case with a model answer in a leader's voice ("What's happening," "Which principles apply," "What a leader would do"), and it models the reasoning the chapter's final task then asks students to do on their own. The wording fix was approved and made on December 16 ("Both are understandable. Both are mistakes." → "Both reactions are understandable, and both are mistakes."). Deferred by Benjamin (December 16): whether it becomes a box type for other chapters (if so, a natural place is just before a chapter's final task, where it models the reasoning first). Don't fold it into practice or otherwise edit it until Benjamin decides.

**Decided (Benjamin, December 17, 2026):** no new box type. The Leader's call becomes a standard Tier 3 practice format, the **Leader's Call** ([practice-engines `docs/LEADERS-CALL.md`](https://github.com/bpacini-alt/practice-engines/blob/main/docs/LEADERS-CALL.md)): three graded steps (what's happening, which principles apply, what would you do), a model answer at the end, and a "See a worked example" option, one or two cases per chapter. This box is now Chapter 5's worked example, word for word, and it's off the page. Chapter 5's first graded case is "The routine everyone cites." Next: check Chapter 6's converted case against the format, then write Leader's Calls for Chapters 1–4, 7, and 8. (For comparison: Chapter 6's Leader's call, also from Mayleigh's revision, was moved into practice as a Tier 3 case on December 15, because it overlapped the Final Reasoning Task and added reading time; practice-engines #243.)

**Chapter 8 Misconception callouts (Benjamin chose Concepts 2, 3, and 4 on December 15; built in practice-engines #242 and Learning #314, merged and live December 15).** He left Concept 5 to the prose because Chapter 1 already has that callout ("Expecting less from struggling students is just being realistic"). The original proposal: Chapter 8 has no old boxes, but its prose already refutes a mistake in four concepts. Candidates, one per concept, for Benjamin to choose from:
- Concept 2 (Critiques): “Staying positive all the time is good for students.” Fact: forced positivity denies real distress and tends to backfire. Rule of thumb: acknowledge the feeling first, then help with the next step.
- Concept 3 (Models of Well-Being): “Well-being means feeling good as much as possible.” Fact: lasting flourishing leans on meaning and engagement, not pleasure alone. Rule of thumb: build in meaning and absorbing work, not just fun.
- Concept 4 (Happiness Research): “Everyone has a fixed happiness set point, so nothing you do changes it.” Fact: set points differ, can shift, and some events leave lasting change. Rule of thumb: treat well-being as something you build, starting with relationships.
- Concept 5 (Building Resilience): “A struggling student needs us to lower the bar.” Fact: warmth and challenge are two dials, not a trade-off. Rule of thumb: “I believe you, I am staying with you, and we are still taking the next step.”
Each chosen callout got a Blunder or Fact? set and a Tier 2 fix-it case, as in Chapters 1–2.

**OK to delete (Benjamin, December 27, 2026):** the branch `aphorisms/approved-dec14-cards` in both books, and `aphorisms/econ-2-and-16` in Econ 150 (from closed Econ #407). Claude checked that the first has nothing `main` lacks, but its session wasn't allowed to delete branches. Next action: delete all three on GitHub's Branches page during the next cleanup.

#### Homework guide in the Progress drawer (December 8, 2026)

The Progress drawer has one guide, **How the Homework Works** (it combined How to Finish the Homework and How to Get a Perfect Score on December 10, 2026). Benjamin's aim: students who optimize for the Canvas score should find that the quickest path to it is the path through learning. The guide says so plainly ("a little preaching goes a long way") and is open about what earns progress. The text lives in `reader/reader.js` (the "Homework guides" block). It must stay true to what the code does, so **change the guide whenever the scoring rules change.**

**What the guide tells students counts right now:**

- **EDCOR 310 Chapter 1 (the mastery pilot, `reader/chapter-mastery.js`; new rules December 10, 2026):** only first tries on unseen questions count; Tier 1 can take a concept to Familiar (two thirds of its circle); two first-try successes at Tier 2 or 3 make it Proficient (full, green); a first-try correct answer on the Practice Quiz moves a concept up one level, once per quiz, and is the only way to Mastered (blue); nothing practiced lowers a circle; homework is complete when every concept is Proficient or Mastered; the chapter is mastered when every concept is Mastered and the free-response self-check is done. Mini Paninis: 1, 3, or 5 per correct answer by tier (repeats included), 20 for the self-check, 25 for a perfect Practice Quiz, no penalty. Progress saved before December 10 keeps its level, and its Panini balance carries over.
- **Every other chapter with practice (the readiness check, `engine/readiness.js` in practice-engines):** five right in a row, each confirmed with "I could explain it"; a miss or "Not yet" restarts the count; every other question comes from an earlier chapter when the chapter offers them; passing opens the final reasoning task; the suggested counts in concept practice are a guide, not a grade. For these chapters the drawer now shows the readiness check's status and each concept's suggested practice by tier, read from the practice engine's own saved progress.
- **Both:** "This book does not communicate with Canvas, but you may be required to complete the homework and submit it to Canvas" (Benjamin's wording, December 8, 2026: that's how the homework is used); progress is saved on the student's browser and runs on the honor system.

**Where we want it to go (not settled; not yet told to students):**

1. **More weight on high-level practice.** Completion should lean on Tier 3 and applied reasoning, not on volume of Tier 1.
2. **Interleaving and spiral review that count.** Today spiral review happens only inside the readiness check, and only when a chapter offers earlier chapters. Mixed review across concepts and chapters should count toward completion, not sit beside it as an option.
3. **Spacing.** A concept stays Mastered only after a successful check on a later day (a short return visit), so cramming in one sitting can't finish a chapter.
4. **Typed retrieval at Tier 1.** Producing an answer, not only recognizing one (the December 5 retrieval decision).
5. **One rule across both books.** Learning Chapter 1 uses tier levels and Proficient/Mastered; the other chapters use the readiness check. Pick one completion rule, or a clear combination, before the Christmas conversion spreads either.
6. **Credit in Canvas.** Decide whether finishing the textbook homework earns anything in Canvas, and how it's verified (a low-friction completion code on the honor system, or the sealed My Data progress file uploaded to Canvas).

#### Progress circles, the Mastery Tracker, and how practice counts (decided December 10, 2026; updated the same day; partly revised December 19, see the next section)

Benjamin worked through a clickable mockup of the progress design with Claude on December 10 (a private design canvas in his Claude account, "Textbook progress: ring, hover, drawer, dashboard"). **Built December 10** on the reader chapters (Learning 1–2, Econ 0–1): the design on all four, the new counting rules and Chapter Quiz rules on Learning 1, and the Mastery Tracker at `/tracker/` in both books (`frontmatter/frontmatter.py`; reads the summaries `reader/reader.js` saves). **Converted December 11:** Learning 2 and Econ 0–1 moved to the mastery model too (no homework is required this semester, so it went ahead before the break), replacing their readiness checks. `reader/chapter-mastery.js` (now identical in both repositories) lists the chapters on the model; Learning 1 keeps its hand-built Practice Quiz, and the others draw ten questions from their bank: one per concept (Tier 3 for a concept already Proficient, otherwise Tier 2), more Tier 3 to fill, mixed with up to three **spiral review** questions from earlier chapters on the model (Learning 2 from Learning 1, Econ 1 from Econ 0). Spiral questions come from concepts already at Proficient or better, longest-unreviewed first, unseen questions first; a first-try right answer moves that concept up a level and a miss moves a Mastered concept back to Proficient. The free-response self-check opens after the quiz. To add a chapter, list it in `chapters` in `reader/chapter-mastery.js` and in the book's build (`MASTERY_BANKS` in `build/build_site.py` or `build/wrap_pages.py`). Not built yet: the custom GPT pilot and the challenge. The Econ tracker lists Chapter 0 in a "Getting Started" panel. It replaces the progress parts of the reader standard above once it is, and it settles items 1, 2, and 5 of "Where we want it to go" for the Learning Chapter 1 mastery model. The readiness-check chapters are set aside for now; Learning Chapter 1 is the working prototype.

**The design (approved direction):**

- **Circles are the motif.** The header keeps one small circle, for practice only.
- **Hover (wide screens):** a small card with two circles, Practice and Reading, a "Next up" line, and a link to the Mastery Tracker. Phones have no hover, so a tap opens the drawer.
- **Click: the chapter drawer.** It opens with a **Chapter progress** header and two large circles (Practice and Reading), then **By concept**: each concept listed once, with a practice circle and a reading circle side by side. Then a key to the level colors, the reading controls, one combined guide (**How the Homework Works**, replacing the two separate guides), and a **Mastery Tracker** button.
- **Mastery Tracker:** the whole-book page ("tracker," not "dashboard": it's the student's own record). Two book-wide circles (Practice and Reading), a "Pick up where you left off" banner, active reading time, and a table for each unit with each chapter's reading and practice.
- **Marking reading done (honor system).** Reading circles still fill on their own from active reading time. Students can also mark a section read by tapping its reading circle in the drawer, with an **I read this** button at the end of each concept, and with **I read this chapter** at the end of the chapter (next to a summary of both circles and "Go to practice"). Self-marked chapters show a dashed "Marked read" check on the Mastery Tracker so students can see which checks came from the timer.
- **Colors.** Practice levels: Not Started (gray), **Practiced** (sand; this renames "Attempted"), Familiar (medium green), Proficient (deep green), Mastered (blue). Familiar and Proficient differ in lightness as well as hue. Reading circles are dark slate, since blue now means Mastered.

**How practice counts (decided):**

1. **A concept's circle is a completion meter by level, not points.** Practiced fills a third, Familiar two thirds, Proficient fills it in green (homework done for that concept), Mastered keeps it full and turns it blue. This replaces the 40% / 65% / +20% point scheme, which made homework-complete read as 65%.
2. **The chapter circle is the average of its concept circles,** with a line such as "2 of 6 concepts proficient." The book circle on the Mastery Tracker works the same way across chapters.
3. **Only first tries on questions the student hasn't seen count** toward the levels. Wrong answers never lower a circle.
4. **Harder, interleaved questions are the fastest way up.** Tier 1 alone can reach Familiar but no further, so grinding easy items can't finish a concept. Mixed practice is labeled as the faster route, following Duolingo's finding that labeling hard exercises led learners to seek them out.
5. **Concept level and chapter level do different jobs.**
   - **Concept practice** (each concept's practice panel) can take a concept to **Proficient**: two first-try successes at Tier 2 or above. That is enough to finish the homework.
   - **The Chapter Quiz** is the route to **Mastered**: ten questions, about seven mixed across this chapter's concepts and about three spiral questions from earlier chapters. A first-try correct answer moves that concept up one level (Proficient to Mastered). A perfect quiz is the fastest path to mastery.
6. **Only a spiral question can lower a level.** Practice never lowers anything. Missing a spiral question on a Mastered concept drops it to Proficient, and no further, so homework a student already submitted never turns incomplete.
7. **Spiral review (new; there was no plan before).** Spiral questions come only from concepts the student already has at Proficient or above on this browser, oldest-reviewed first (a simple form of spacing), and only questions the student hasn't seen. When there aren't enough (Chapter 1, or a student who skipped earlier chapters), the slots go to current-chapter questions. For EDCOR 310, "earlier" should mean earlier weeks, since the Canvas quizzes cover chapters in pairs. This uses up unseen Tier 2 and Tier 3 items quickly, so banks need depth (see Learning PR #249 for Chapter 1).
8. **FRQs are the top step for a chapter.** A chapter counts as Mastered when every concept is Mastered and the chapter's FRQ is done. They don't hold up homework-complete.
9. **The Mini Paninis become the energy points.** Like Khan Academy's energy points, they reward practicing and never move a circle: **1** for a correct Tier 1 answer, **3** for Tier 2, **5** for Tier 3, repeats included; **20** for an FRQ; a bonus for a perfect Chapter Quiz. Wrong answers no longer cost Paninis, since a penalty steers students away from Tier 3. Keep the sandwich icon.
10. **Open: the challenge.** Possibly a **Golden Panino** for a perfect Chapter Quiz, folding the challenge, the Panini party, and the gold ring into one reward. Name and rule to decide.

**FRQ feedback idea (worth developing; not decided).** Pilot a custom GPT (ChatGPT) for the Learning Chapter 1 FRQ: the student copies a prompt in, gets a score and feedback, and pastes back a code saying whether the answer was wrong, mostly right, or fully right. Judge the pilot on the quality of its feedback. Known limits: an AI-made code can be faked or shared (fine for the honor system, not secure); students can try to talk the grade up, so the rubric lives in the GPT's own instructions and the scale stays at three levels; it needs a ChatGPT account and sends student writing to OpenAI, so the rubric self-check stays as an alternative; the copy-paste steps lose some students. If the feedback is good, a later version could grade inside the book through a Cloudflare Worker that calls an AI model with the rubric (a few cents an answer, no copy-paste, a result the student can't edit).

**When this is built,** rewrite the How the Homework Works guide in `reader/reader.js` to match, and update the Learning Chapter 1 line under "What the guide tells students counts right now."

#### The ladder and Legendary: revised (decided December 24, 2026)

Benjamin's design, worked out with Claude. **This replaces the ladder table and items 1–3 under "Reaching each level" in "End-of-chapter quizzing and the finish line" below** wherever they differ. The Canvas test-out, reading, and Paninis are unchanged. **Step 1 of the build order (the level rules) was built December 24 in matching pull requests;** the Legendary pilot (step 2) followed the same day.

| Level | How a student earns it |
|---|---|
| Not Practiced | Nothing right yet |
| **Practiced** (replaces Familiar) | At least a couple of attempts, with at least one right answer |
| **Proficient** (finished) | Concept practice. The exact rule is still open (below) |
| **Mastered** | The end-of-chapter quiz only: 9 or 10 of 10, all Tier 3. A pass masters every Proficient concept in the chapter except one the student missed |
| **Legendary** | The unit review only, by chapter, with a perfect run that includes a Tier 4 case |

**Decided**

- **Legendary belongs to a chapter,** not a concept.
- **It's an unlock.** Legendary runs open once everything in the unit is Mastered. Once open, they stay open.
- **Medals are permanent.** Nothing takes back Legendary. (Claude's reading: Mastered doesn't drop either, now that spiral questions leave the chapter quiz. This replaces "Moving down" below.)
- **Spiral review lives in the unit reviews,** after Chapters 8, 14, 20, and 26, not in the chapter quiz. Each review is comprehensive, so later ones include some questions from earlier units.
- **Tier 4 is scored by computer.** It's the five-step case described in [practice-engines #275](https://github.com/bpacini-alt/practice-engines/pull/275) (`canvas-banks/TIER-4.md`). Benjamin is still working on Tier 5 (written responses), which may or may not join Legendary later.

**Still open**

- **Proficient:** leaning toward four in a row on new questions, with at least one Tier 2 and one Tier 3. Built that way December 24, after Benjamin said to go ahead with the plan; he can still change it. The rule is in one place (`recordStreak` in `reader/chapter-mastery.js`). Only first tries on unseen questions count, and a miss starts the streak over.
- **Case supply.** The pilot has one Legendary case per chapter in Learning Unit 1 (eight), so a student who misses the case sees the same one again. The goal is three per chapter. Claude wrote and checked these eight; nobody has reviewed them independently.

**Unlocks (decided and built December 24, 2026; replaces the older quiz rules where they differ)**

| To open | A student needs |
|---|---|
| Concept practice | That concept's section read. A soft lock: "I've already read it" opens it, since the book can't see print reading |
| Chapter Review | Every concept read (or "I've already read the chapter"). Ten Tier 2 and 3 questions mixed across the chapter that count toward the same four in a row |
| Mastery Challenge (was the Practice Quiz) | Every concept Proficient. Before that, it can be taken as a pre-quiz for no credit |
| Legendary runs | Every concept in the unit Mastered. Then one chapter at a time, in any order |

- **"Do you feel ready to show your mastery?"** comes before the Mastery Challenge, with a prediction of how many of the 10 they'll get right. The score is shown beside the prediction, and both are saved (`predictions` in the chapter's saved progress).
- **Chapters a student had already started stay open.**
- **Reading now matters for finishing homework,** because it opens the practice. This revises the December 19 decision that reading doesn't count.
- **Old questions count toward four in a row once a concept has no new ones left at that tier,** so nobody gets stuck.
- **Key Aphorisms concepts** (Learning 12 and 16–26) have no questions the challenge can ask, so passing it masters them too once they're Proficient.
- **Eight Econ concepts** (in Chapters 5, 9, 10, 23, and 24) need a Tier 2 calculation, graph, or table question, which only concept practice has. The review can't finish those alone.
- **Boss intro:** full screen, between the ninth question and the case. About one run in four, the ninth right answer first pretends to be wrong. The send-off lines are in `legendary/etb-legendary.js`.
- **Considered and dropped:** a 20-question Unit Challenge. The Unit 1 Review stays open to everyone for exam prep.

**Panini:** the plan is in the private practice-engines repository (`docs/PANINI-PLAN.md`). This repository is public, so keep the details out of it.

**Deferred December 26, but important: check the Tier 3 labels.** In a quick sample, about 4 in 10 Tier 3 questions looked like Tier 2 or lower, and the Mastery Challenge is supposed to be all Tier 3. Come back to it as soon as this work is live. Details are in practice-engines, `docs/PRIORITIES.md`.

**Built December 26, waiting for Benjamin to try it: the end of the chapter is one path.** Read the chapter, get every concept to Proficient (homework finished), take the Mastery Challenge. Only the current step is open. It replaces the "Your Chapter Progress" card and the separate Chapter Review and Mastery Challenge cards. The detailed progress table is in the Practice view. Two choices are Claude's, so Benjamin should confirm them: the no-credit pre-quiz moved to just before Concept 1, and the written task is folded up at the end (first made optional, then required again on December 28; see below).

**Decided December 26: Legendary is a mystery.** Students see only a question mark until every chapter in the unit is Mastered. Nothing on the site explains it before then, so don't add an explanation to the guide, the unit review page, or the syllabus.

**Before the pilot (Benjamin and Claude, December 26; Claude's list, for Benjamin to confirm).**

1. **Built December 26, waiting for Benjamin to read it: the tour,** at the top of each book's How to Get the Most Out of This Book page. It covers how a chapter works, a question to try, the levels, the boxes, the deli, and saving progress. The how-to-study section follows it, trimmed. The old tour (retrieval boxes, feature stills, "choose your format") is gone. What the tour leaves out on purpose is in the private plan.
2. **A person reviews the 17 Unit 1 Legendary cases.**
3. **Someone who hasn't seen it does one whole chapter on a phone and one on a laptop,** starting from nothing.
4. **Benjamin confirms** the pre-quiz's new place and the optional written task.

**Practice layout (agreed and built December 26).**

- **Computer:** practice stays in the side panel. The chapter fades while it's open, so students try to remember before they look. It comes back when they miss a question or ask for it.
- **Phone:** practice fills the screen.
- **Chapter Review, Mastery Challenge, pre-quiz, and Legendary runs** fill the screen everywhere. Leaving keeps the round, and the page offers to go back to it.
- **Tried and dropped:** opening big graphs and tables expanded. They fit the side panel.

**Parked December 27, so the practice, mastery, and panini work can wrap up first (Benjamin):**

- Merge the sharpened questions for Learning Chapters 1–5 (`practice-engines` pull requests #306, #307, #310, #316, #317), then rebuild them into the book. Needs Benjamin's yes.
- Benjamin reads the tour for voice, and writes Learning's foreword.
- Someone reviews the 17 Unit 1 Legendary cases.
- The tier check on Tier 2 and Tier 3 questions.
- Side quests and Legendary cases for Units 2–4.

**Pre-quiz approved December 28 (Benjamin):** it stays just before Concept 1. The score still doesn't count, but it pays mini panini, once for each question.

**Whole-chapter tests run December 28 (Claude):** Learning Chapter 4 and Econ Chapter 1, from nothing to Mastered, on a laptop size in Chrome and an iPhone size in Safari's engine. Everything finished without errors. Two problems were found and fixed: the pre-quiz score screen linked to the Canvas quiz, and the bronze ticket covered the next question on phones. Nobody has tried it on a real phone yet.

**The written question is required again (Benjamin, December 28).** Before a chapter counts as mastered, he wants students to work with the ideas at that level. In chapters that have one, it's the last step after the Mastery Challenge: write at least 30 words, then either grade it with the rubric or copy the question, rubric, and answer into an AI (ChatGPT, Claude, or Gemini) and say one thing it told them to improve. No score is required. The sample answer and rubric stay hidden until there's an answer. It isn't needed for homework. The answer saves in the browser and goes along in a progress download.

- **Coming later:** a "give your answer to AI" grader built into the book, which would replace the copying and pasting (`addWritten` in `reader/chapter-mastery.js`). The design notes in Econ's `docs/PRECISE-PRACTICE-DESIGN.md` say to check it against instructor-scored answers first.
- **Gap:** Learning Chapters 17–26 have no written question, so those ten chapters count as mastered without one. A Chapter 19 draft is in pull request #383.

**Live in both books December 28, 2026, with Benjamin's okay.** He expects the panini to take some iteration, so treat them as a working version. Not done yet: a human review of the 17 Unit 1 Legendary cases, and a try on a real phone.

**Before Week 1: Learning Chapters 1–5 get the sharpened questions** (see the Winter 2027 punchlist), so questions don't change partway through the pilot. **Learning still needs its own foreword,** written by Benjamin, like Econ's introduction.

**Also decided December 25:** Econ gets Legendary runs, the trackers, and Tier 4 and Tier 5 items too. Econ Unit 1's Legendary runs are drafted: nine cases (Chapters 0–8), on a new `/unit-1-review` page. The tracker already works in both books. What Tier 5 does in the books is still open.

**How a run works (built December 24 for the pilot)**

- Nine Tier 3 questions, at least one from every chapter in the unit, then one Tier 4 case from the chapter being earned.
- The nine must be perfect. The run ends at the first miss and explains the answer.
- The case needs 9 of its 10 points.
- Legendary cases are the book's own (`items/edcor-310/legendary/` in practice-engines, IDs starting `LG-`). **The book is public, so never use them in Canvas, and never put a Canvas case in the book.**

**Build order**

1. **Built December 24:** the new level rules in `reader/chapter-mastery.js` (shared by both books) and the How the Homework Works guide, before Week 1 of Winter 2027.
   - Learning Chapter 1's hand-built quiz (`reader/chapter1-quiz.js`, which mixed Tiers 1–3) is no longer loaded, since the quiz is now all Tier 3. The file is kept until Benjamin says to delete it.
2. **Built December 24–25, waiting for Benjamin to try it:** Legendary runs for Unit 1 of both books, at the bottom of each book's `/unit-1-review` (`legendary/`, identical in both repositories), and Pacini's Deli, which counts the panini a student has earned (`panini/`, also identical in both). The cases still need an independent review. Add `?try=1` to the address to open every run without the unlock and save nothing.
3. Other units as their chapters join the mastery model (Learning 1–8 and Econ 0–1 so far).

**Late December 24: what Benjamin added that evening.** The pilot is built and not merged, and he hasn't tried it yet (Learning #425, Econ #392, practice-engines #299). Hold all three until these are settled, because they change how a run works. Every chapter in both books is on the mastery model now.

- **Unlock ladder (Benjamin's proposal; he asked for thoughts):** concept practice opens after reading the concept; chapter practice after reading the chapter; the mastery challenge, at the bottom of the chapter, once every concept is Proficient; Legendary once all eight chapters in the unit are Mastered, then one chapter at a time.
- **The key to the mastery challenge** is a question to the student: "Do you feel ready to show your mastery?" Claude suggested also asking students to predict their score, then showing both numbers. Not decided.
- **A boss battle** before Legendary's last question. Benjamin loves the mock-up, including an occasional fake "wrong" that turns out to be a joke. He wants send-off lines that are funny and never sacrilegious.
- **Set aside with that ladder:** one 20-question challenge for the whole unit. The Unit 1 Review stays open to everyone for exam prep.
- **Two questions for Benjamin:** (1) Are soft reading locks okay, with an "I've already read it" button? Claude recommends them over hard locks. (2) Can students take the eight Legendary challenges in any order? Claude says yes.

**Next action:** Benjamin answers those two, then Claude builds the unlocks and the boss battle together and sends one preview.

#### End-of-chapter quizzing and the finish line (decided December 19, 2026)

**Partly replaced December 24, 2026:** see "The ladder and Legendary: revised" above for the current levels, Mastered, Legendary, and spiral review.

Benjamin and Claude worked through how the book's practice, the end-of-chapter quiz, and the Canvas quizzes fit together. **Decided.** This revises items 5, 8, 9, and 10 of "How practice counts" above. Not built yet; build it for Winter 2027 in both books' reader chapters (`reader/chapter-mastery.js` and the How the Homework Works guide in `reader/reader.js`).

**What each place is for**

- **The book: engage.** The book's practice makes students engage with, retrieve, and work with the core ideas. It should line up with the Canvas quizzes, but it's interactive practice first, not quiz prep.
- **Canvas: prepare and check.** Weekly quizzes stay in Canvas, along with a weekly practice of some kind in the quiz's own format.
- **Class:** Top Hat, the workbook, and discussion.
- **Winter 2027: book homework counts.** Students do the homework until they get a clear signal that they've finished.

**The ladder**

| Level | Meaning | Look |
|---|---|---|
| Familiar | Getting there | Partly filled circle |
| **Proficient** | **Finished.** The counted minimum, with a check mark | Full circle |
| Mastered | The concept held up on the mixed end-of-chapter quiz | Blue |
| Legendary | A written or spoken challenge; requirement not decided | Gold fill and a small trophy |

**Reaching each level**

1. **Proficient comes from concept practice, through a level-up set:** four fresh questions on one concept, mixing tiers (for example, one recall, two application, one Tier 3). **4 of 4** makes the concept Proficient; **3 of 4** makes it Familiar. Replaces "two first-try successes at Tier 2 or above," which a guesser can hit about 1 time in 9. Free practice stays open for engaging with the ideas, but only level-up sets move the circle. Modeled on Khan Academy, where 70–99% on an exercise gives Familiar and 100% gives Proficient. Banks need enough items per concept for several fresh sets.
2. **Testing out happens in Canvas, not the book** (revised December 20, 2026). **A 10 of 10 on the first attempt of the weekly Canvas quiz** finishes that week's book homework. That's a stronger incentive, and it keeps the book clear of test-out rules. It revives the "first-attempt homework exemption" from the Chapter 1 pilot.
   - **The book's end-of-chapter quiz has one job:** the route to Mastered. Ten questions, including some spiral review. Getting a concept's questions right moves it from Proficient to Mastered.
   - **Say plainly in the book that the practice can be gamed:** be finished when you understand, not when you're trying to be finished with homework.
   - **The book quiz's last question** is a version of "Do you actually get this?" It earns credit either way (the Top Hat pattern). "Not yet" sends the student back to concept practice.
   - **To settle with the TAs:** how the exemption is recorded (for example, a TA marks that week's progress-file assignment complete or excused), and whether the quiz opens before the homework is due.
3. **Moving down.** A missed quiz question can lower a concept's circle, so Mastered or Legendary takes more work. A student never loses **finished** or its check mark once earned. Practice still never lowers a circle.
4. **Reading** stays measured by active reading time (a section's circle fills after about a third of its reading time, counted only while the student is scrolling, typing, pointing, touching, or listening), plus the honor-system "I read this." It doesn't count toward finished.

**Paninis**

- **Paninis are energy points:** credit for attempting, nothing more. They never move a circle, and the totals can get ridiculous (a student might finish the course with 814,159). This replaces the per-tier reward for correct answers in item 9 above. Exact earning rule to set.
- **The Golden Panini is undecided.** It likely goes with Legendary. Candidates Benjamin named:
  - A **"naivebot"** plugin that questions the student about a concept until they can explain it well.
  - **FRQs and essays.**
  - An **oral exam:** mic ready, a random topic from the unit, then explain the key terms, judge a teacher move, and add nuance. Possibly a file students give to any AI, on the honor system, pasting the chat link later as evidence.

  The common problem is grading. Each option likely means building a plugin or tool. Needs development.

**Still open**

- **Spiral review.** Settled December 24: it lives in the unit reviews (see the section above).
- **FRQs and essays.** Their role and how they're scored. They don't count toward finished until there's a real way to score them.
- **Building it** is on the Winter 2027 launch list (`course-team` repository). The other open items below are a high priority (next section).
- **Getting finished into Canvas.** Per chapter or per week (Canvas works in weeks). For Winter: students upload their sealed My Data progress file to a weekly Canvas assignment, and Benjamin or a TA checks a class's files at benjaminpacini.com/check/.
- **Names.** Settle once each piece has one job (today: "readiness check," "Practice Quiz," Canvas practice quizzes, the Canvas weekly quiz, and the Top Hat quiz).

#### High priority — Settle the open design questions from December 19 (recorded December 20, 2026)

These don't block the Winter 2027 build (on the Winter 2027 punchlist), but they shape everything after it:

- **Spiral review:** settled December 24. It lives in the unit reviews.
- **FRQs and essays:** their role, how they're scored, and whether the book's FRQ is practice for the graded essays.
- **Legendary:** mostly settled December 24 (see "The ladder and Legendary: revised"). Still open: more cases, and whether written work joins in.
- **Names:** one name per job, once each piece has one ("readiness check," "Practice Quiz," Canvas practice quizzes, the Canvas weekly quiz, and the Top Hat quiz today).

#### High priority — Finish Learning Chapter 1 as the book's prototype (recorded December 20, 2026)

Chapter 1 is at 88.75 out of 90 (see the chapter quality tracker). Finishing it gives the rest of the book a working prototype to copy. Left:

- [ ] **Independent practice check** (a TA job; `docs/PRACTICE-VERIFICATION-TRACKER.md`).
- [x] **Canvas crosswalk:** verified December 21, 2026. The [Chapters 1–2 quiz alignment crosswalk](https://github.com/bpacini-alt/practice-engines/blob/main/docs/blueprints/edcor-310-ch01-02-quiz-alignment.json) maps all 79 current Week 1 items to the taught Chapter 1–2 content; all 211 unique linked practice items are present in the current chapter banks.
- [ ] **Benjamin's sign-off.**
- [ ] **Keyboard access for the "Also know" terms** (the last rubric point). Fix it once in the shared code so every chapter gets it.

**Harvest later:** Learning #282 (closed December 20, 2026; branch kept) holds a final reasoning task for Chapters 3–6 and 17–26. Mine them as FRQ practice once the FRQ's role is settled.

**Later, recorded December 20, 2026:**

- Teaching Strategy boxes for Chapters 5–26, in the Chapter 1 template (`docs/TEACHING-STRATEGY-TRACKER.md`).
- Move the strategy box styles out of Chapter 1 into a shared stylesheet.
- The Leader's Call stays paused (practice-engines #250, Learning #334).

#### Idea worth developing soon — Rich assessments: an oral exam and a teachable agent (recorded December 19, 2026; considering for Winter 2027)

Benjamin's brainstorm with Claude, December 19. Nothing here is decided, and none of it blocks the Winter 2027 build of "End-of-chapter quizzing and the finish line" above. Benjamin wants it remembered without getting sidetracked. **He is considering using some of it in Winter 2027.**

**Two separate assessments.** An **oral exam** (AI-graded) and **FRQs and essays** serve different purposes and need different builds, so design them separately. Points and Paninis get decided after.

| | Oral exam | FRQs and essays |
|---|---|---|
| What it shows | Explaining on the spot, without notes, and holding up when pushed | A careful argument built with time to think |
| Natural size | A unit: a random topic from across several chapters | A chapter (short FRQ) or a unit or exam (essay) |
| Weak spot | Setup friction: mic, accounts, privacy | Writing done at home is easy to hand off to an AI |

**Potentials: the oral exam**

- **The task:** a random topic from the unit. The student explains the key terms, judges a teacher move, and adds nuance. Lean: once per unit.
- **Where it lives:** possibly on the Canvas side, required and graded. A solid performance earns the A; a **Golden Panino** marks something beyond that, a distinction, not a requirement.
- **Capture:** a live AI voice conversation is expensive. Speaking, then grading the transcript as text, is cheap. Options:
  - **Zoom.** A solo cloud recording with camera on and screen shared. The student reads each prompt aloud, then answers, so the transcript stands on its own. BYU-Idaho cloud recordings go to My Media (Kaltura). Zoom's own transcripts need a Business, Education, or Enterprise license with audio transcription turned on. **First step: test a student-style account,** or ask IT, to see whether students can get a transcript.
  - **A page on Benjamin's site.** It shows a random prompt only after the student starts, runs a timer, and turns speech into text for free using the browser's built-in speech recognition (Chrome, Edge, Safari; not Firefox).
  - **Both together:** the page randomizes and transcribes, and Zoom adds video for spot-checks.
- **Follow-ups:** a recording can't ask follow-up questions, and those are what make oral exams hard to fake. A cheap fix is a second round: an AI reads round one's transcript, asks one or two follow-ups aimed at whatever was thin, and the student records answers right away.
- **Grading:** an AI grades the transcript against a rubric, and Benjamin or a TA spot-checks a few. A version that needs no build: one file with the rubric and the moves, which students take to any AI, pasting the chat link back as evidence (honor system).
- **Open:** whether video evidence matters. If it does, Zoom stays and the transcript test comes first. If honor plus a transcript is enough, the page alone is simpler.

**Potentials: the teachable agent ("naivebot," in the spirit of Betty's Brain)**

- **The idea:** students teach a bot that's generally knowledgeable but knows none of the book's core concepts until taught, until it can answer quiz questions. Possibly a **group teach** where everyone contributes. A redo starts over from scratch, so students rebuild the explanation instead of patching it. Could replace or extend the in-class "teaches."
- **Evidence:** Betty's Brain (Stanford and Vanderbilt) found the **protégé effect**: students worked harder to learn for an agent they were teaching than for themselves (Chase, Chin, Oppezzo, & Schwartz, 2009). Preparing to teach plus actually teaching produced the most long-term learning (Fiorella & Mayer, 2014). Teaching with no back-and-forth has mixed results, and the naivebot is interactive.
- **Design notes:**
  - **Split the bot in two** so its ignorance is real. One half chats and asks naive questions. A fresh test-taker sees only the group's teaching transcript and must say "nobody taught me that" when the transcript doesn't cover something.
  - **Test it on unseen questions** from the bank, leaning toward application items, so students can't just teach "if they ask X, say B."
  - **A no-paste rule,** or a check for long copied passages.
  - **Misconception twist:** the bot arrives holding the chapter's misconception, and students have to talk it out of it. This uses the book's misconception callouts.
  - **Rotating roles** in a group (teacher, questioner, checker), so contributions are visible.
  - **Typed, not spoken,** to keep it cheap. One student types while the group talks.
  - **Needs a small tool** on Benjamin's site (like the Report a problem worker) calling an AI model, likely a few cents per session. A prompt pasted into ChatGPT can't hide the quiz questions or enforce starting over.
- **Open:** what it is in the course: the in-class teaches, an alternative to the oral exam, or the Golden Panino challenge.

**Potentials: FRQs and essays**

- Because writing at home is easy to hand off to an AI, graded writing may belong in class or on exams. The book's chapter FRQ could stay ungraded, self-checked practice.
- **Open:** whether the book's FRQ is the same thing as the graded essays or practice for them; where graded writing happens.

**If any of this is used in Winter 2027,** the oral exam is the likeliest candidate: it can run on a prompt file and transcripts with no build. The teachable agent needs a tool built first.

**Follow-up notes (December 19, 2026)**

- **Zoom works for students.** Benjamin confirmed that BYU-Idaho student accounts can get a transcript from a Zoom cloud recording. He wondered about Otter.ai so students could record in chunks. Claude's note: Zoom can do chunks too, with each prompt or the follow-up round as its own short recording and transcript, and it keeps student voices and video in the university's systems. Otter would need an account per student and puts recordings on a third party's servers, so clear it with the university before using it. Not decided.
- **A research idea (Benjamin's): randomize who students teach,** a peer or the naivebot, and compare. Claude's design notes, not decided:
  - **Randomize by concept, not by student.** With about 70 students, two groups only catch big differences. Instead, every student teaches peers for some concepts and the naivebot for others, counterbalanced, so each student is their own comparison and nobody misses either experience.
  - **Outcome:** later exam or spiral items on the taught concepts, on unseen questions.
  - **Also capture effort and experience** (time, redos, a short "how hard did you work" question), since the protégé effect is mainly about effort.
  - **Limit spillover** from in-class peer teaching by keeping each group's taught concepts separate.
  - **Constraints for Winter 2027:** if results might be published or presented, get an IRB determination before any data is collected (see the practice-engines priorities). The naivebot doesn't exist yet, so Winter is realistically a pilot of the bot, with the randomized comparison in a later semester.

#### Priority — Challenge mode and the Panini party (recorded December 10, 2026)

Benjamin loves the idea of a **challenge**: an opt-in run of tougher questions (Tier 3, mixed across concepts) where students earn a lot of Paninis, or a big jump in mastery, at once. A gold ring around the concept's circle, or a small trophy, marks a challenge passed, in the spirit of Duolingo's gold and legendary levels. A **Panini party** for the tougher questions belongs here too. Leading idea (December 10): make the perfect Chapter Quiz the challenge, rewarded with a Golden Panino and the gold ring. This needs real development (question supply, rules, how it interacts with first-try credit and Mastered), so it comes after the progress circles and the new counting rules above are built.

**Three kinds of Panini (Benjamin's idea, December 11; liked, not decided):** **Mini Paninis** for effort (practicing at all, as now); **Paninis** for hard work (Tier 3 answers and FRQs); a **Golden Panini** for excellence (passing the challenge quiz, the only way to "legendary"). Claude's suggestions: make legendary a chapter badge (a gold ring around the chapter's circle), not a sixth concept level, so it doesn't compete with Mastered; and keep Mini Paninis as the main count, with a Tier 3 answer earning its 5 Mini Paninis *and* a Panini, so nothing students already have is taken away.

#### Redesign the purple Research Study box (both books, recorded December 22, 2026)

**Done (December 22, 2026).** Benjamin approved one design for the research, blue, and green boxes: `boxes/etb-boxes.css`, shared by both books. Live in Learning Chapters 1–2 and the Econ Introduction and Chapter 0 once this merges. Next: Econ Chapter 1, Learning Chapter 8 (research and classroom boxes), then other chapters as they are revised. The notes below are the original request.

Benjamin: the purple research box is fine, but it could look more up to date, and it should be a fairly easy win. Came up while finishing Learning Chapter 8.

- **Keep:** purple as the shared color for research, and the box's job: what researchers compared, what they found, and what it supports, with any limit beside the finding.
- **Improve:** the look. The current box uses a small badge, small sans-serif text, and an outline, and it now looks dated next to the Teaching Strategy box, the Misconception callouts, and the Key Thinker cards.
- **Keep clutter down:** the new design should be quieter on the page than the old one. Benjamin is cutting boxes that don't earn their place.
- **Settle one label.** Chapters now use "Research," "Research study," and "Go deeper" for the same box.
- **Build it once:** one shared stylesheet used by both books, as the Key aphorism boxes and Key Thinker cards do, so chapters stop carrying their own copies.
- **First step:** mock up two or three versions using Learning Chapter 8's "Does Money Buy Happiness?" box. Benjamin picks one before any chapter changes. Record the choice in the [textbook box master tracker](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/TEXTBOOK-BOX-TYPES-TRACKER.md).

#### Small text fixes for Chapters 1 and 3–5 (recorded December 24, 2026; Chapter 1 added December 30, from the close-out of the chat that checked Mayleigh's practice work)

The practice quality review found these. None is made yet. **Next action:** Benjamin approves the wording (and settles the Chapter 4 question with Mayleigh), then Claude makes them in one pull request.

- ~~**Chapter 4, phonemic awareness.**~~ Done January 2, 2027, in Mayleigh’s wording (#541), approved by Benjamin.
- **Chapter 4, learning styles.** Add: "A fair test gives both kinds of lessons to both kinds of learners."
- **Chapter 5, two loose sentences.** Bigger samples "are the one way to reduce both at once" (a bigger sample cuts misses; alpha sets the false alarms). Suggested: "A bigger sample lets researchers use a stricter alpha without missing more real effects." And the test "decides which one the evidence supports." Suggested: "It decides whether the evidence is strong enough to reject the null."
- **Chapter 5, missing pieces.** Define *preregistration* and *registered reports* in the text, not only in tooltips. Say in Concept 3 that a result that barely clears alpha is less likely to hold up. Mention that stopping when p drops below .05 is a kind of p-hacking.
- **Chapter 3, Meta-Analysis.** Add: "It's only as strong as the studies it combines."
- **Chapter 1, Mastery Learning (from practice-engines #306).** The strategy box says that each student moves on as soon as they've mastered a skill. In Bloom's whole-class version, students who finish early usually do enrichment while the others get more help, and then the class goes on together (Guskey, 2010; confirm the source first). Add a sentence that says so.
- **Chapter 1, percentile.** The text says "from the 50th to about the 70th percentile" without explaining the word. Suggested: add "higher than about 70 out of 100 students in regular classes."

#### Deferred workstream — Develop a references and citation strategy

At a later stage, establish a consistent, maintainable sourcing system for both textbooks. Decide:

- where citations should live in the student-facing books;
- which claims, quotations, figures, and recommendations require citations;
- which background knowledge or routine explanations do not need them;
- when to use inline links, footnotes, endnotes, research boxes, or a consolidated references section;
- how to keep references readable and useful rather than turning every page into a bibliography;
- how to verify AI-generated references by checking that the source exists, actually supports the claim, and is cited accurately;
- how to record enough source information to make future updates and corrections practical.

**Why this is deferred:** The books already need better sourcing, but a durable references strategy is a systems decision. It is worth doing once the chapter structure, research boxes, and citation patterns are stable enough to reveal what the books actually need.

**Decision for now (Benjamin, November 15, 2026), both books:** add a "Sources behind the chapter" list to a chapter when it is rebuilt or substantially revised, as a collapsed (click-to-open) section at the end of the chapter. Don't go back to add source lists to chapters that aren't being revised. EDCOR 310 Chapter 19 is the first with the collapsed format; Chapters 16–18 have open lists, which can be collapsed whenever those chapters are next touched.
- Integrate the chapter-fit readings removed from the student-facing Joy of Econ menu into the relevant Econ 150 chapters. Use the [Joy of Econ chapter-addition backlog](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/menus/joy-of-econ-chapter-additions.md) and classify each item as **add**, **companion**, or **discard**. This is a mid-level quality pass to complete alongside normal chapter revisions.

**Why this is high priority:** Better presentation, trustworthy sourcing, and fewer points of friction benefit every student immediately and multiply the value of every later feature.

#### Deferred feature — Search this chapter and the full book

**Status (December 8, 2026):** Built as full-book search; see "Full-book search" under the reader standard above. It searches every chapter by section, puts this chapter's matches first, ranks section titles highest, handles word endings and phrases ("self efficacy" finds "self-efficacy"), and opens a result with the matches highlighted. Not built from the list below: a separate this-chapter-only switch, ranking definitions above passing mentions, and searching "Learn more" toggles. The plan below is kept for those.

**Priority:** Medium-high. This would remove a recurring student-navigation problem and make the book more usable, but it should follow the current work on chapter quality, practice, and core navigation.

**Goal:** Give students one trustworthy search tool with two clear scopes:

- **This chapter/page:** Find a term or phrase in the material the student is currently reading.
- **Entire book:** Search all 26 chapters and jump directly to the relevant passage.

A good version should:

- search headings, chapter text, essential vocabulary, “Also know” terms, retrieval prompts, and expandable content;
- normalize obvious variants such as self-efficacy and self efficacy;
- return section-level results with the chapter, section heading, excerpt, and a direct link;
- rank definitions and primary treatments above incidental mentions;
- exclude navigation, scripts, and other boilerplate;
- work well on phones, keyboards, and screen readers; and
- be generated from the same source as the published pages so the index cannot quietly drift out of date.

**Implementation direction:** Build a static, generated search index rather than a server-side search service. Use section anchors and one search interface with a visible scope toggle. Test it against known student questions and terms, including self-efficacy, cognitive load, retrieval practice, and Bandura.

**Status:** Record for later; approved in principle. Do not implement until a suitable window opens. Design the first version for EDCOR 310, while keeping the search/index architecture reusable for Econ 150 if it proves valuable.


#### Medium-high — Reconcile the EDCOR 310 calendar with the online textbook

Compare the Google Doc “EDCOR 310 calendar” against the online textbook website. Give every student-facing item a clear home, verify it there, and then retire the Google Doc as a source of truth.

**Initial scan (December 1, 2026):**

- **Already represented online:** The Joy of Learning menu, including its reading guidance and all 13 weeks; the general textbook study strategies on “How to Get the Most Out of This Book.” After a final cross-check, remove the duplicate Joy of Learning tab from the calendar document.
- **Reconcile and migrate:** Course-specific reading directions that are not covered by the general study page, and the 13-week Applied Readings schedule (Paper of the Week, 99 Studies, Bluey, and Therapy in a Nutshell), including its timing, instructions, links, and discussion prompts. The current published book source has no parallel weekly Applied Readings schedule.
- **Open-response questions:** Move the 20 numbered prompts (1.1–4.5) to an appropriate reviewed home; they do not appear in the chapter pages. Item 3.4 has an original and a rough revised version, so choose the canonical prompt before publishing. Keep the four additional topic ideas (cognitive load, moral growth, ADHD Tier 1, and mental health/positive psychology) as candidates, not approved items.
- **Faculty-facing material:** Find a private home for the course alignment calendar, unit descriptions and outcomes, and chapter study-guide map of major/minor topics and misconceptions. The textbook repository and site are public. The scan found faculty alignment and outcomes material, but no explicitly named accreditation framework; confirm whether that material is in another tab or file.
- **Review before retiring:** The recorded-lecture list includes Spring 2025 notes and Canvas links; check what is still current before deciding what to archive or omit. Triage the day/image map and the loose planning notes at the end rather than migrating them automatically.

**Status:** Planned; complete after destinations are chosen, migrated material is verified, and the Google Doc is retired.

### Priority 2 companion — AP Psychology as an EDCOR 310 rigor benchmark

**Status:** Research and alignment first; secondary reference, not the EDCOR instructional blueprint.

Review the current [AP Psychology course framework](https://apcentral.collegeboard.org/courses/ap-psychology), public practice questions, scoring rubrics, and especially its **Article Analysis Question (AAQ)** and **Evidence-Based Question (EBQ)** formats. Use these as benchmarks for precise psychological vocabulary, conceptual discrimination, research literacy, interpretation of evidence, and rigorous argumentation. Map each candidate skill or topic to EDCOR 310 outcomes; do not import unrelated AP units or make EDCOR an AP test-preparation course.

**EDCOR extension:** Convert relevant scientific reasoning into authentic classroom practice: diagnose a teaching/learning problem, evaluate the strength and limits of evidence, select and justify an instructional response, anticipate tradeoffs or unintended consequences, and reflect on professional judgment, leadership, and discipleship. The aim is not simply knowing psychology, but becoming a wiser, evidence-informed educator.

**First deliverable:** Compare AP Psychology AAQ/EBQ examples with several EDCOR classroom decision-making cases and propose reusable higher-order practice patterns. Respect College Board copyright and restrictions on secure assessment materials.

### Priority 2 companion — Practice and learning design

Treat practice design as a high-impact but still exploratory workstream. Keep the canonical cross-book brainstorming, pilots, and open questions in the [Precise Practice design notebook](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/PRECISE-PRACTICE-DESIGN.md). It is not a mandatory chapter protocol, and practice/learning design remains tentative and unscored until the system is defined and tested.

The [reader and practice analytics brainstorm](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/PRECISE-PRACTICE-DESIGN.md#textbook-reader-and-practice-analytics-brainstorm) records possible reading and practice signals, a proposed first capture, and questions to study across both books. Reading activity is proposed as descriptive evidence. Homework completion rules and collection scope are still open.

Current working direction: explore student-choice practice with optional test-out, concept-level Tier 1/Tier 2/Tier 3 possibilities, and distinct Econ/EDCOR applications. Leave the Econ 15 Tayleigh pilot and Econ 16 Benjamin pilot untouched while they are being tested.

The immediate goal is not to standardize every chapter. It is to learn from a few careful pilots, then decide what deserves to scale.

### Priority 2 companion — Retrieval practice and misconception callouts (both books, decided December 5, 2026; callouts revised December 10)

**Benjamin's decision:** replaces the November 9 draft ("Standard retrieval practice"). The full standard, with examples and the research behind it, is in the [retrieval and misconception standard](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/RETRIEVAL-AND-MISCONCEPTION-STANDARD.md). Per-chapter status is in the [master chapter tracker](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/TEXTBOOK-CHAPTER-QUALITY-TRACKER.md#retrieval-boxes-and-misconception-cards).

1. **Fold the Retrieval Practice boxes into the chapter practice.** A chapter's boxes come off the page only when its Tier 1 practice includes deliberate retrieval, where students come up with the answer before they see it. Matching and recognition alone aren't enough. Typed recall and think-first are in the engine (practice-engines #176, December 12, 2026).
2. **Rebuild the misconception boxes as slim callouts** (revised December 10, 2026): the prose names and refutes the mistake; a three-line, always-open callout follows with **Misconception** (red), **Fact** (blue, heavier type), and a **Rule of thumb**, about 30–40 words, at most one per concept, with a "Practice this" link; the practice takes the mistake through Tier 1 (tap the mistake, built as **Blunder or Fact?**, practice-engines #177), Tier 2 (fix it in a case), and Tier 3 (catch it unlabeled in a realistic case). Mistake first, because the old idea needs to be active when the correction arrives; tested head to head, correction order mattered little, and the one difference found favored myth-first.
3. **Roll out chapter by chapter, as chapters are revised.** Learning Chapters 1–2 converted December 14, 2026 (Learning #303, #304). Econ Chapters 1–2 are in progress (started December 22, 2026). Per-chapter status is in the master chapter tracker.

#### Cover what's worth remembering in every chapter (both books, Benjamin, December 28, 2026)

Every chapter's practice should bring back its core ideas, Key Aphorisms, hook, thinkers, main stories, and teaching or analytic move. Each aphorism needs a Tier 1 question that recalls it and a Tier 2 question that uses it in a new situation. The list, the rules and the status by chapter are in the [practice-engines priorities](https://github.com/bpacini-alt/practice-engines/blob/main/docs/PRIORITIES.md#cover-whats-worth-remembering-in-every-chapter-benjamin-december-28-2026).

- **Status:** Chapters 5–8 are live and are the model, except for two hooks (Chapters 6 and 7). Chapters 1–4 have drafts waiting (practice-engines #329, #330, #331). Chapters 9–26 haven't been started.
- **People need to try it in Winter 2027.** AI wrote and checked nearly all of the practice, and no chapter has been signed off by a person. Start with Chapters 5–8, and record checks in `docs/PRACTICE-VERIFICATION-TRACKER.md`. Benjamin decides who tests (TAs, students or both), when, and how.

### Priority 2 companion — Key Thinker cards (both books, December 12, 2026)

- A new callout that teaches a name the first time a chapter leans on it: a pencil-sketch portrait, the big idea in one sentence, any Nobel and what it was for, a few facts, the terms, and a "How to remember" mental anchor. Econ cards add a small pro-market to market-critical map.
- Essentials only: a card goes to someone big in the field whose idea the chapter teaches, so many chapters have none. The picks, portrait status, and the portrait workflow are in Econ 150's [`docs/KEY-THINKER-PROGRAM.md`](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/KEY-THINKER-PROGRAM.md). The design is the prototype in Econ 150's `docs/textbook-box-previews/key-thinker-box.html` (Econ #307).
- Next: Benjamin confirms the picks; ChatGPT makes the portraits in one consistent style; Claude converts them and builds the cards chapter by chapter, as chapters are revised.
- Status (December 15, 2026): EDCOR 310's Unit 1 cards are live: Bloom (Ch 1), Kahneman (Ch 2), Hattie (Ch 4), Seligman (Ch 8) ([Learning #316](https://github.com/bpacini-alt/edcor-310-textbook/pull/316), [Econ #323](https://github.com/bpacini-alt/Econ-150-textbook/pull/323)). Cards are split: the idea and the sketch show, the rest opens from **More about …**. The card's styles and script are the shared `thinker/` files. Next: the remaining Learning picks as their portraits arrive; Econ cards once its build links the shared files.
- Status (December 16, 2026): eight more EDCOR 310 cards are live: Piaget (Ch 10), Bruner (Ch 11), Bandura and Vygotsky (Ch 12), Kohlberg and Haidt (Ch 13), Erikson (Ch 14), Dweck (Ch 16) ([Learning #319](https://github.com/bpacini-alt/edcor-310-textbook/pull/319)). The big-idea line now says who the person is and what they're known for (all 12 cards; [Learning #320](https://github.com/bpacini-alt/edcor-310-textbook/pull/320)). Remaining portraits come in through `thinker/PORTRAIT-QUEUE.md`.
- **Learning next actions (December 23, 2026, from the close-out of the Key Thinker cards chat):**
  - **Done January 2, 2027:** the last four cards, Baumrind (Ch 9), Skinner (Ch 19), Maslow (Ch 20), and Sweller (Ch 22), are live: [#561](https://github.com/bpacini-alt/edcor-310-textbook/pull/561). That completes all 16 planned Learning cards.
  - **When Chapters 10–16 move onto the reader:** turn their cards' plain term chips into links to `#concept-N` (Chapters 1–8 already link).

### Priority 2 — Make every chapter practice-rich

Over time, make chapters more active and practice-rich through retrieval, explanation, application, feedback, and transfer. The exact design remains an open question; see the [Precise Practice design notebook](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/PRECISE-PRACTICE-DESIGN.md) for deliberate brainstorming and prototype ideas.

### Priority 2 — Make every chapter practice-heavy

Revise both books chapter by chapter so students regularly retrieve, predict, explain, apply, and receive feedback—not merely read and then answer a few questions at the end.

- Build frequent, purposeful practice into the chapter flow rather than treating practice as an appendix.
- Use a mix of recognition, understanding, prediction, explanation, application, and simple transfer, with difficulty increasing as the chapter develops.
- Use practice to surface common misconceptions, not just to reward recall.
- Provide answers, explanations, or feedback where appropriate so students can learn from the attempt.
- Prefer a manageable number of high-quality tasks over busywork or question volume for its own sake.
- Keep the practice aligned with the chapter's central ideas and learning outcomes.
- For EDCOR 310, design the practice system before scaling up chapter-by-chapter implementation. The goal is not simply to imitate AP question formats: EDCOR 310 is meant to help students become disciples, leaders, and evidence-based practitioners. Write a short practice specification, create several representative examples, and identify a repeatable framework that gives the course an AP-like scaffold without reducing the course to test preparation. The design should include:
  - a progression from retrieval and explanation to evidence interpretation, judgment, application to teaching and discipleship, and transfer to real practice;
  - recurring task types and feedback expectations so students know what good practice looks like from chapter to chapter;
  - prompts that surface misconceptions and require students to explain why an answer is right, not merely select it;
  - opportunities to choose a meaningful application or presentation, adapting the strongest parts of the Joy of Econ choice-based, high-level assignment model where appropriate;
  - a clear distinction between low-stakes learning practice, preparation for course assessments, and formative work that develops professional judgment;
  - sample items from several chapters, plus a rubric or checklist for evaluating whether a proposed activity builds understanding, leadership, discipleship, or evidence-based practice.

  A useful first draft of the recurring practice arc is a five-move framework:

  1. **Understand the tool:** retrieve, define, explain, and distinguish the idea; identify relevant evidence and limits.
  2. **Perform the tool:** use it in a relatively clear, blocked example with feedback.
  3. **Choose the tool:** use mixed, spiral, and interleaved practice to decide which framework or strategy fits a new situation.
  4. **Judge the use:** evaluate whether the tool is being used appropriately, proportionately, and in an evidence-aligned way. Ask what it helps us see, what it leaves out, and what unintended consequences might follow. For theories and frameworks, treat them as evidence-informed interpretive lenses—not definitive explanations or guaranteed prescriptions.
  5. **Transfer and act:** adapt the tool to an unfamiliar classroom, leadership, discipleship, or professional situation; propose a modest next step and identify what evidence would show whether it helped.

  The central distinction is: **choosing asks, “Is this the right tool?” Judging asks, “Is this a good use of the tool?”**

  The [Read the Research format](docs/SHORT-FRQ-STANDARD.md) is approved for authoring the first 10–15 minute chapter-end Evidence-Based Practice Response. Use the same four prompts and 3/2/2/3 point split each time. Every article includes a p-value and Cohen's *d* or Pearson's *r* for the focal result, a specific limitation, and a separate nuance in the results. Use the [scored examples](docs/SHORT-FRQ-EXAMPLES.md) to pilot timing and scoring agreement. Draft new forms from the template and obtain instructor approval for each scenario and scoring guide before student use.

  Treat this as a design hypothesis to test, not a decision that prevents a better framework.

**Why this is high priority:** Practice is where students turn exposure into durable understanding. A practice-heavy chapter can improve learning more directly than adding another presentation feature.

### Priority 3 — Add a small number of high-yield interactives/manipulatives

Build simple, reusable interactives that let students see a concept change when they change an input.

Start with concepts where a visual or manipulable model is substantially better than static prose or a graph alone.

- Prefer small, fast, maintainable components over ambitious applications.
- Build reusable patterns rather than one-off experiments.
- Pair every interactive with a clear learning question or prediction task.
- Include a static explanation or fallback so the chapter remains useful if the interactive fails.
- Measure success by whether the interactive helps students reason, not merely whether it looks impressive.

**Why this comes before larger AI features:** A well-designed manipulative can directly improve conceptual understanding with modest technical complexity.

### Priority 4 — Add author-led video explanations

Create a more prominent, purposeful role for videos made by the author so students can see Benjamin explain the ideas in the book and engage with the material in another format.

Begin with an inventory of the existing Ed Psych recorded lectures and other unlisted videos:

- Identify which videos fit specific chapters, sections, concepts, or review points.
- Evaluate their relevance, clarity, length, production quality, and likely student value.
- Prefer using existing recordings—and, where useful, cutting them into shorter chapter-specific segments—before creating substantial new material.
- Identify the small number of missing explanations where new recording would genuinely add value.
- Determine whether videos should be embedded directly in the chapter, placed in a prominent “Watch Benjamin explain this” feature, or both.
- Develop a practical workflow for transcripts, captions, chapter links, and permissions.
- Decide deliberately whether any unlisted videos should become public; public visibility should follow the content review, not precede it.

**Why this matters:** Author-led video can make the books feel more personal and interactive while giving students another way to encounter difficult ideas. Its cost and value should be established by auditing the existing recordings before committing to a large new production effort.

**Near-term new-video pilot (November 2, 2026):** Record one short, author-led worked-example video for Econ 150 Chapter 15 on price elasticity of demand. Demonstrate a few common calculation forms (given percentage changes, midpoint changes, and a missing-variable/reverse problem) and embed it at the point of need beside the chapter's practice. Keep worked steps available in text; check captions/transcript, mobile playback, and no-autoplay behavior. Evaluate the recording/hosting/embedding workflow with this one pilot before expanding to additional chapters. This is a specific, immediately actionable slice of Priority 4, not a commitment to a large video library.


### Priority 4 companion — Pilot short-form chapter video series

**Status:** Interesting and potentially high-value, but deferred until the higher-priority textbook work is in good shape. Pilot in a small number of chapters before committing to a full production workflow.

Create a series of short, clear, chapter-linked videos that complement the main text rather than duplicate or replace it. Use a range of lengths—roughly 30 seconds, 2 minutes, and 7 minutes—so each video has one focused job: explain an interesting study, clarify a disputed claim, demonstrate an evidence-based practice, walk through a policy debate, or model how to think with a disciplinary tool.

Possible recurring formats include:

- **Econ 150:** *Study of the Day*, *Policy Debates*, and *How to Think Like an Economist*.
- **EDCOR 310 / Joy of Learning:** *Tool Time* and *Ed Psych Bites*, including short “true, false, or in between” treatments of claims students encounter online and practical evidence-based teaching moves students can use tomorrow.

Test the format in a few chapters, paying attention to student interest, completion, comprehension, production time, accessibility, and maintenance. Explore whether students can create candidate videos as part of meaningful coursework, with especially strong student-created pieces reviewed for possible inclusion in the books. Establish a repeatable workflow for captions, transcripts, chapter placement, permissions, and links before scaling.

**Why this matters:** Short-form video can improve access, readability, engagement, and the sense that the books are alive and useful without making the main text harder to navigate. A small pilot can reveal whether the student value justifies the ongoing production and maintenance cost.

### Priority 5 — Add chapter audio

Continue the audio work already underway, beginning with the chapters where audio will most help students.

- Use the author's voice when practical and pedagogically appropriate.
- Prioritize clear introductions, summaries, difficult explanations, and review sections before recording every word.
- Keep audio associated with the relevant chapter location.
- Provide transcripts or preserve the text as the primary accessible form.
- Establish a repeatable recording, editing, naming, and publishing workflow.

**Why this matters:** Audio improves access and gives students another way to review, but it should not outrank core content repair or the highest-value interactives.

### Priority 6 — Build a reliable PDF export/compiler

Create a polished way for students to download or print a coherent PDF of a book or selected chapters.

- Preserve headings, figures, equations, links, page breaks, and accessibility as well as possible.
- Support both complete-book and chapter-level export if feasible.
- Test output on desktop, mobile, and common PDF readers.
- Automate the process so PDF output stays synchronized with the source.

**Why this matters:** A dependable PDF gives students a familiar, portable, printable format and may be relatively high leverage if the existing publishing system supports it cleanly.

### Priority 7 — Add an AI/notebook export workflow

Investigate an export that lets students use approved chapter materials in an AI notebook or study environment—for example, to summarize, ask questions, review vocabulary, and quiz themselves.

The first version should be simple and controlled:

- Export clean chapter text and supporting materials in a predictable format.
- Include clear instructions and suggested study prompts.
- Preserve citations or links back to the relevant chapter.
- Make the workflow work with more than one service if possible rather than locking the textbook to a single vendor.
- Be explicit about what the AI can and cannot guarantee.

**Why this is not first:** It could be powerful, but its value depends on clean content, stable exports, and careful attention to student privacy, accuracy, and platform changes.

### Priority 8 — Develop real-time policy analysis practice

Explore a later-stage system in which students analyze a policy in real time, using their notes while responding to probing questions.

Possible components include:

- A policy case with relevant evidence and constraints.
- Student-written analysis rather than simple recall.
- Adaptive follow-up questions.
- Rubric-based feedback.
- A transparent record of sources and reasoning.
- Academic-integrity safeguards appropriate to the course.

**Why this is downstream:** It is potentially the most educationally distinctive idea, but it requires reliable content, assessment design, privacy decisions, platform integration, and careful technical development. It should follow—not displace—the work that makes the books solid and usable.

## Provisional ranking of the current ideas

| Rank | Initiative | Immediate student value | Effort/risk | Recommended posture |
|---:|---|---|---|---|
| 0 | Fix core apps, builds, navigation, and access | Very high | Low–medium | Do first and continuously |
| 1 | Polish and standardize each book | Very high | Medium | Main ongoing focus |
| 2 | Practice-heavy chapters | Very high | Medium–high | Build into every chapter |
| 3 | Small, high-yield interactives/manipulables | High | Medium | Build selectively |
| 4 | Author-led video explanations | High | Low–high, depending on reuse | Audit existing recordings first; build selectively |\n| 5 | Chapter audio | Medium–high | Medium | Continue in a repeatable workflow |
| 6 | PDF compiler/export | Medium–high | Low–medium | Build once the pipeline is understood |
| 7 | AI/notebook export | Potentially high | Medium–high | Prototype after content/export foundations |
| 8 | Real-time policy analysis coach | Potentially very high | Very high | Strategic later project |

This ranking is provisional. A concrete task can move upward if it solves an urgent student problem, unlocks several other projects, or is dramatically easier than expected.

## How book-level priorities should work

The two books should not automatically receive equal attention. Each should be evaluated using:

- number of students affected;
- severity and frequency of current student problems;
- alignment with course outcomes;
- quality and completeness of the current content;
- readiness for improvements;
- reuse across the other book;
- cost of postponing the work.

The default strategy should be to focus on the book, chapter, or feature with the highest combination of student reach and learning impact—not simply the one that is most fun to build.

## Known problems to fix

These are broken now, so they count as Priority 0. Fix them in the GitHub copies when the chapters move to the new site. Leave the EdTechBooks copies alone for now.

### Found October 23, 2026 (resolved December 22, 2026, except one Canvas check)

1. **Econ 150 Chapter 13 missing figure shapes (High).** Fifteen shapes in the callback-rate, earnings-by-education, and pay-gap charts still have no width or height. They were left alone because open drafts edit Chapter 13 (Econ 150 #40 and #55). Fix them once those drafts are merged or closed: size each shape from points already drawn in its figure, then render and compare with the caption. Chapter 11's two drag-the-curve homework graphs contain size-less shapes, but the homework code redraws those graphs when the page loads, so they need no fix.
   **Done December 22, 2026:** Econ #378 merged; the 15 bars now draw.

2. **Remaining unit-label decisions.** Chapters 13 and 14 in both books still need their title-card labels settled: EDCOR 310 in its next Chapters 13–14 pass (see Deferred structural revisions), Econ 150 after its current drafts (#40 and #55). Econ 150's Canvas course card also still says "Tradeoffs" and should match the approved subtitle, "The Science of Choice, **Incentives**, and Human Flourishing."
   **Done December 22, 2026:** Benjamin confirmed the labels now on the title cards (Econ 150 Chapters 13–14: "Unit 2 · The Logic of Competition"; EDCOR 310 Chapter 13: "Unit 2 · Developmental Psychology", Chapter 14: "Unit 3 · The Developing Learner"). **Still open:** check the Econ 150 Canvas course card and change "Tradeoffs" to "Incentives" if it hasn't been.

3. **Save the old Google Site's images (`benjaminpacini-site`).** The archive in `archive/google-site-2026-10-20/` has every page's HTML and every embedded Drive file, but not the pictures shown on the pages. About 40 pages still load their images from Google's servers, so the archive would lose them if the Google Site were deleted. Download the images into the archive, using a browser (Claude's shell can't reach Google Sites), and point the archived pages, or the manifest, at the local copies. **Don't delete the Google Site until this is done.**
   **Moved December 22, 2026** to the `benjaminpacini-site` README ("Open tasks"), where the archive lives. Still not done: the archive has the pages and Drive files but no images.

### Waiting on Benjamin's review (recorded October 29, 2026)

**No Learning chapters are waiting (January 2, 2027).** All 26 revised chapters are live and approved. Chapters 21 and 22 were the last two ([#553](https://github.com/bpacini-alt/edcor-310-textbook/pull/553)). The review notes for Chapters 17–26 are in `docs/drafts/`. What's left for the book is elsewhere in this file: classroom stories, semantic search, written questions for Chapters 17–26, and a person's check of the practice.

**Added January 1, 2027 (Claude, chapter-art merge close-out chat):**

- **Keep the live art: done.** Chapters 21–26 were published January 1 and 2, 2027, with the carved-stone pictures in place.
- **Chapter 23 ideas: settled when the chapter was published January 1, 2027** (#526 and #550). Binet and the admission-test research (Friedman et al., 2025) are in the chapter. "IQ predicts, but it doesn’t decide" did not become a card. Two unused image ideas, the lantern and one birthday apart, are saved in the [art notes](https://github.com/bpacini-alt/course-team/blob/main/projects/learning-chapter-art.md).

**Added December 27, 2026 (Claude, aphorisms and opening images close-out chat):**

- **Chapter 14's image question is settled.** Still on the First Date opens the live chapter. Nora's story follows the "Who am I?" paragraph.
- **Aphorisms are finished in both books** (62 cards here, 54 in Econ 150), and the open revision drafts for Chapters 14–26 already carry the live cards. One check is left: confirm the *Make It Stick* page number (p. 3) on the Chapter 22 card against the book.
- **Chapter 16’s paper-cut worksheet and mastery tracker are approved and live.** The 70% worksheet opens the chapter; the mastery tracker appears in Concept 5. The paper-cut Three Dogs and math-drill figures are live too, merged December 31, 2026, in [PR #533](https://github.com/bpacini-alt/edcor-310-textbook/pull/533).

These items are paused on purpose. Each needs a careful read or a decision, not a quick merge. Leave the pull requests open. Don't close, rewrite, or work around them.

1. **EDCOR 310 Chapters 13–14: moved to "Deferred structural revisions" (November 2, 2026).** Pull requests #34 (editorial pass) and #53 (practice bank) were closed without merging on October 31. What they and the reader reports settled is now under "EDCOR 310: Next pass on Chapters 13–14" below.

**Both books:**

- **Practice and assessment documentation (Econ #69/#63; EDCOR #58).** These are being reorganized into one deliberate-brainstorming design notebook plus a separate candidate reading-check workflow. Leave the Econ 15 Tayleigh and Econ 16 Benjamin pilots unchanged.
  **Update November 10, 2026:** the reading-check workflow is no longer a candidate. Benjamin set a ten-question class quiz standard for Top Hat in both courses (`READING-CHECK-QUIZ-QTI-WORKFLOW.md`, builder in `quizzes/top-hat/`). First pilot: Econ 150 Session 17.
- **Read answers aloud after a pause** (under Deferred structural revisions below). Benjamin likes the direction but sees it as a bigger change to think through before approving wording and pause lengths.

## Deferred structural revisions

### Econ 150 — Reorder the firm-behavior sequence

When we next revise the Econ 150 textbook's firm-behavior unit, change the chapter order to:

9. **Production Decisions**
10. **Costs**
11. **Profit Maximization in the Short Run**
12. **Profit Maximization in the Long Run**

The reasoning is that students should first understand how firms turn inputs into output and make production decisions, then derive and interpret costs, and only afterward apply those ideas to short-run and long-run profit maximization.

**Status:** Record for later; do not implement yet. When this becomes active work, create a GitHub issue to track the structural revision, then use a pull request for the actual chapter and navigation changes.

### Both books: Add recorded narration in Benjamin's voice (ElevenLabs)

Right now every chapter is read aloud by the student's own device voice. That's a stopgap while chapters are still being edited, so no money is spent on audio that would have to be regenerated. Once editing is done, replace it with narration in Benjamin's cloned voice.

**How to do it:**

1. Set up the voice: an ElevenLabs plan with Professional Voice Cloning (Creator or higher), then record clean voice samples and create the clone.
2. Write the generation script. It should take each chapter's text from the player's own reading rules, so the recording says exactly what the device voice says. It generates one file per section, and it keeps a fingerprint of each section's text so later edits only regenerate the sections that changed. Save at 64 kbps mono.
3. For each chapter, after its final edit pass, generate the audio and add the MP3s and section list to that book's repo. The player switches that chapter from the device voice to the recording on its own.

Full details, costs, and file-size limits are in `audio/README.md` under "Stage 2: recordings."

**Status:** Record for later; do not start until the chapters are done being edited. Then go chapter by chapter, starting with the chapters students will be assigned first.

### EDCOR 310: Next pass on Chapters 13–14 (recorded November 2, 2026)

Benjamin will do one more pass on Chapters 13 and 14 later; it isn't scheduled yet. Do this list then, all in that pass. The reader reports behind it are closed, so this list is the record.

1. **Rewrite the Chapter 14 opening hook (Benjamin will write it).** Reader report [textbook-feedback#28](https://github.com/bpacini-alt/textbook-feedback/issues/28): the book's chapter openings are hooks, not content, and this one teaches. Keep paragraph 1 (the "Who am I?" question). Paragraphs 2 and 3 walk through Erikson's Stage 5, Marcia, Cooley, and Steele; replace them with something that draws the reader in, such as one concrete classroom moment (one student, one Monday morning). Let each researcher appear first in their own concept section. Closed pull request #34's shorter opening still previewed the frameworks, so it doesn't settle this.
2. **Keep the October 30 wording and citations in Chapter 14** (pull request #79, merged): "not a philosophical or political position" (reader report textbook-feedback#31); "sponsors BYU–Idaho, where I teach" rather than "my employer"; and a linked citation for each Church quote (reader report textbook-feedback#32): "The Family: A Proclamation to the World" (1995) and Dallin H. Oaks, "Stand for Truth" (worldwide devotional for young adults, May 21, 2023). If any of #34's rewrite is reused, note that it dropped both citations and "where I teach."
3. **Reuse from the closed drafts, if wanted.** #34's readable red/green comment shows every proposed Chapter 13–14 edit (separating empirical findings from interpretive frameworks, labeling the author's faith perspective, trimming about 1,500 words). #53 held provisional practice questions for both chapters. Both branches still exist; start from current `main` and copy what's useful.
4. **Settle the Chapters 13–14 title-card labels** (see "Remaining unit-label decisions" under Known problems).

**Status (December 24, 2026):** mostly overtaken. Chapter 13's revision is live, and Chapter 14's new version ([#423](https://github.com/bpacini-alt/edcor-310-textbook/pull/423)) answers items 1 and 2: it opens with one student and keeps the Church citations and "where I teach." The title-card labels (item 4) were settled December 22. **Finished December 27, 2026:** Benjamin handed Chapter 14 to Claude ("You can tackle 14 for me"). The new version opens with Nora and her index card, keeps Concept 4 in his first person, and adds the card "Take the group seriously. Never mistake it for the person." The practice was matched to it in practice-engines #328. **Superseded December 30, 2026:** this chapter became Chapter 13. In the regroup, Nora's story and the "Take the group seriously" card came out in Benjamin's second pass, and Concept 4 moved to Chapter 10. What's left (Week 7 Canvas questions, slides, Top Hat) is under "Chapter 13 follow-ups," item 7.

### EDCOR 310: Chapter 9 follow-ups (recorded December 24, 2026)

The revised Chapter 9, built on Mayleigh's draft (#401) with Benjamin's notes, has five concepts instead of six. Its practice was matched to the new text in practice-engines.

1. **Opening image: done December 25, 2026.** Two Men Named Jim is live ([#447](https://github.com/bpacini-alt/edcor-310-textbook/pull/447)). *Earlier note:* Chapter 9 has never had one. The Jim twins idea is selected, with details to check first. It's "not started" on the chapter-anchor list in Econ 150's `docs/CHAPTER-ANCHOR-HANDOFF.md`.
2. **Blunder or Fact? sets** for the two Misconception callouts (attachment styles and involved families). Until then, "Practice this" opens the concept's practice.
3. **Tier 2 and Tier 3 practice:** rewritten December 24 and waiting for Benjamin (practice-engines [#308](https://github.com/bpacini-alt/practice-engines/pull/308), then [#435](https://github.com/bpacini-alt/edcor-310-textbook/pull/435)). It still needs a sharpening round.
4. **Check Benjamin's Chapter 9 slides and Top Hat quiz** against the new text. Epstein's six types and Lorenz are gone.
5. ~~Copy the `learning:9` line to Econ 150.~~ Done December 24; the shared reader files are identical in both books.
6. **The dark opening is off** until Benjamin says the chapter is ready for it.

### EDCOR 310: Chapter 10 follow-ups (recorded December 24, 2026)

The revised Chapter 10, built on Mayleigh's draft (#403) with two rounds of Benjamin's notes, is the live chapter. Benjamin chose to put the text up first and do the practice later.

1. **Practice: rewritten December 24, waiting for Benjamin** (practice-engines [#301](https://github.com/bpacini-alt/practice-engines/pull/301), then [#428](https://github.com/bpacini-alt/edcor-310-textbook/pull/428)). **Until both merge, about 30 questions on the live page contradict the chapter. Merge before students are assigned Chapter 10 (Week 5).** It still needs a sharpening round. One wording question for Benjamin: the practice uses "guided play," and the chapter never defines it. Claude recommends adding a sentence.
2. ~~Two Week 5 quiz items with the old roots line.~~ Done December 24; both now quote Elder Maxwell.
3. **Check Benjamin's Chapter 10 slides and Top Hat quiz** against the new text.
4. **Chapter 11 has the other half of one change.** Piaget's "Every time we teach a child something" line moved to its discovery learning section, which is now live.
5. ~~Copy the `learning:10` line to Econ 150.~~ Done December 24.
6. **The dark opening is off** until Benjamin says the chapter is ready for it.
7. **Unit 2 essay (Item 2.5, Gender Development and Socialization)** (recorded December 29, 2026).
   - ~~Change Petra's "gender agnosticism" to "post-genderism" in the study guide Google Doc.~~ Done December 29. **Canvas still has to be changed by hand;** it's on the Winter 2027 launch list in `course-team`.
   - ~~Decide what to do with the essay's questions on gender complementarity and Gilligan's androgyny.~~ Decided December 29: both are out of the essay, which now asks about roots and room (done in the Google Doc). Androgyny in psychology is Sandra Bem's term (1974), and it isn't being added to the book.
   - The chapter refinements that go with it are live ([#486](https://github.com/bpacini-alt/edcor-310-textbook/pull/486), merged December 29).
8. ~~**The gender complementarity paragraph:** check the wording and the two sources.~~ Settled December 29, 2026, when Benjamin reviewed it. The belief now cites Elder Bednar (June 2006 *Ensign*). Jeynes (2016) and Biblarz and Stacey (2010) came out: they answer different questions, so they don't show scholars disagreeing, and Jeynes's full text is paywalled. Van der Storm et al. (2022, open access) replaced them, because it compares mothers and fathers in the same families.

### EDCOR 310: Chapter 11 follow-ups (recorded December 24, 2026)

The revised Chapter 11 is built on Mayleigh's draft (#404) with two rounds of Benjamin's notes. Its practice has Best Example First, Blunder or Fact? and readiness questions (practice-engines #285).

1. **Judge the older Tier 2 and Tier 3 questions** one by one: practice-engines, `docs/ta-projects/practice-quality/chapters/ch11.md`. The new questions need a person's review too.
2. **Check Benjamin's Chapter 11 slides and Top Hat quiz** against the new text.
3. **Recheck the Week 6 quiz items** against the live chapter before students take them. They went into Canvas on December 24, shortly before the revised Chapter 11 went live, so they were checked against the older text. A quick search found the key terms still match. Next action: ask Claude to read them one by one.
4. **More Research Side-Quests.** Benjamin loves them. Two that would fit here: whether kids learn more by discovering, and why the first example sticks.
5. **The dark opening is off** until Benjamin says the chapter is ready for it.

### EDCOR 310: Chapter 12 follow-ups (updated December 25, 2026)

Chapter 12 is final. Benjamin approved Mayleigh's revision (#409) on December 24 and the second version, with his notes, on December 25 (#422, with practice-engines #297). The Week 6 Canvas items were checked against the final text.

1. **A TA should check the new practice** before students are assigned Chapter 12 (Week 6): 50 questions on games, heroes, "I do, we do, you do," think-alouds, and the Baldwin and Vygotsky lines. Claude wrote them, and no one else has checked them. Mayleigh hasn't reviewed the 24 readiness questions yet either.
2. **Canvas item `e310-0487`** counts scaffolding as a key concept in Vygotsky's theory. The chapter credits the term to Wood, Bruner and Ross (1976). Benjamin wants it fixed the next time someone is in Canvas; the suggested wording is in practice-engines `docs/PRIORITIES.md`, under "Canvas banks: what's left."
3. **Citations:** the studies on video games and heroes were checked mostly at the abstract or summary level. Still to confirm: Hamilton (2013), Tudge et al. (2009), and Wood et al. (1976).
4. **Check Benjamin's Chapter 12 slides and Top Hat quiz** against the new text. The table of four processes is gone, and there are new sections on video games and heroes.

### EDCOR 310: Chapter 13 follow-ups (recorded December 24, 2026)

The revised Chapter 13, built on Mayleigh's draft (#410), went live December 24, including the use of John 13:15, 17. On December 30 its moral development half became Chapter 14 (item 7). Readiness questions R-08, R-12 and R-15 were corrected first (practice-engines #293).

1. **Practice that contradicts the new text:** rewritten December 24 for the second-pass chapter, and live December 30 with the regrouped chapters (#515).
2. ~~Canvas item `e310-0549`.~~ Fixed in Canvas December 24.
3. ~~Reader format and Mastery Tracker.~~ Done December 24 (#438).
4. **Citations to confirm** are marked in `docs/drafts/chapter13-draft-source.md`. The statement that empathy comes more easily for people like us now cites Cikara et al. (2011). The strategy tracker's 24% to 64% for wise feedback should be 27% to 64%, for the 22 African American students only.
5. ~~**Add practice for the two aphorism lines,** now in Chapter 14, Concept 5.~~ Done December 30.
6. **Check Benjamin's Chapter 13 slides and Top Hat quiz** against the new text.
7. ~~**Regroup Chapters 13 and 14.**~~ Live December 30, 2026 ([#511](https://github.com/bpacini-alt/edcor-310-textbook/pull/511), [#514](https://github.com/bpacini-alt/edcor-310-textbook/pull/514), [#515](https://github.com/bpacini-alt/edcor-310-textbook/pull/515)). **Chapter 13 is Adolescence and Identity, and Chapter 14 is Moral Development.** Sex and gender, with "Conviction and Dignity," is in Chapter 10.
   - **Winter semester 2027: improve the quality of the questions** (Benjamin, December 30). For Chapter 14, start with Concepts 4 and 5, which are still easy to guess. The list is in practice-engines, `docs/ta-projects/practice-quality/chapters/ch14.md`. No person has reviewed the new questions in Chapters 10, 13, or 14.
   - **Before Week 7:** check Canvas items `e310-0543`, `e310-0551`, and `e310-1312`, and the stereotype threat items `e310-1309`, `e310-1321`, and `e310-1645`, against the new chapters. The first three ask about sex, gender, and orientation, which Chapter 10 now teaches, so they probably belong in Week 5's banks (Benjamin decides). `e310-1309` marks an outdated claim as correct, and its replacement wording is in its review note. Then check the slides and Top Hat quizzes; no one has opened them since the split changed. The printed workbook needs nothing: its pages are blank organizers labeled by week and unit, with no chapter topics (checked December 30).
   - [x] **Opening image for Chapter 14:** the crochet capuchins are live in [PR #533](https://github.com/bpacini-alt/edcor-310-textbook/pull/533).
   - ~~Close #428, #436, and #509.~~ Closed December 30, after checking that nothing good was lost.
8. ~~**New classroom box in the older chapters.**~~ Done January 2, 2027. All 26 chapters have it.

### EDCOR 310: Chapters 17–18 rewrite follow-ups (recorded November 9, 2026)

Revised versions of both chapters went live at the end of December 2026. These items are still open:

- **Egoistic and altruistic belonging (Chapters 13 and 18).** Benjamin wants a deeper look. *Updated December 30, 2026: the chapter is now 13. It calls these "this book's term," cites Prilleltensky (2020), and says no study has tested which kind is sturdier, so what's left is whether to keep the two names.* Earlier note: Chapter 14 names no source for these terms, a search found no established use of the pair, and Durkheim used "egoistic" and "altruistic" differently. The closest published idea is Prilleltensky's mattering ("feeling valued" and "adding value"). Chapter 14's claim that being needed is sturdier than being seen also has no citation.
- **Video links.** Confirm the six Learn More videos in Chapters 17 and 18 still match their titles. Their addresses are unchanged from the earlier versions.
- **Record for later.** Chapter 18's interdependence advice leans on Robbers Cave and the contact research. Classroom evidence on the jigsaw method could strengthen it.
- **Chapter 17 recap line.** The end-of-chapter recap still reads "Sometimes. Examine it, then keep the good ones on purpose." The same line in Concept 1 now uses Benjamin's newer wording. Decide whether the recap should match.
- **Retrieval practice.** Settled for both books on December 5, 2026. See "Retrieval practice and misconception cards" above.
- **Two phrasing issues in Chapter 18.** Benjamin approved the revised chapter December 31, 2026. If the two fixes still matter to him, he will say which.

### EDCOR 310: Chapters 19–20 rewrite (recorded November 15, 2026)

Revised versions of both chapters are live and approved (December 31, 2026, and January 1, 2027). Chapter 19 makes the case *for* behaviorism, and Chapter 20 gives the critics their full hearing.

- **Audio skips the inside of collapsed boxes (both books).** The player reads only the title of a click-to-open box, then pauses. That now covers Chapter 19's strategy cards, as well as every Go Deeper and Common Misconception box in the books. Decide whether listeners should hear the inside of these boxes. If so, change the shared player (`audio/player/etb-audio.js`) in matching pull requests, not chapter by chapter.

### EDCOR 310: Shorten the longest Big Pictures (Benjamin, January 2, 2027; for later)

Benjamin likes this as a goal but doesn’t want it worked on now. The [chapter standard](docs/REWRITTEN-CHAPTER-REVIEW.md) is one bold sentence, then about 100 words. Suggested limit: 130, which is about one phone screen. On January 2, 2027, these were over 130 words, not counting the headline: Chapters 2 (153), 3 (140), 7 (178), 8 (152), 12 (136), 16 (182), 17 (133), 18 (153), 19 (149), 20 (158), 21 (230), 22 (173), 23 (174), 24 (157), and 25 (227). Chapter 24’s curb-cut story moved to its hook the same day ([#568](https://github.com/bpacini-alt/edcor-310-textbook/pull/568)).

### EDCOR 310: Add classroom stories (Benjamin, January 2, 2027)

Benjamin loves the classroom stories and wants more of them, from him and Mayleigh. The plan: find where a story would help, especially where a chapter runs thin, ask the two of them for stories that fit, and then put them in. A couple of rough sentences is enough to start from.

- **Photos: done January 2, 2027.** Both are in `etb-live/images/authors/`. A new story box uses `<img class="etb-box__face" src="/images/authors/NAME.jpg" alt="" width="116" height="116">`.
- **Story boxes now:** Chapter 16 (Mayleigh, "You're Just an NPC") and Chapter 21 (Benjamin, 2 Peter 2:5).
- **Authors' stories already told in the prose:** the openings of Chapters 3, 7, and 24, and Mayleigh's short quotation in Chapter 10. Leave these as they are.
- **Places to look first** (Claude's suggestions, not yet checked with Benjamin): 12, helping a student just enough; 17, a class routine that worked; 18, a student who didn't belong and then did; 19, a reward or consequence that backfired; 20, a student who got hooked on something; 22, learning the cube; 23, a student a test score got wrong; 25, a popular idea they believed and gave up.
- **Rules:** true stories only, told by the person they happened to. Change names and details that would identify a student. One story does one job in the concept it sits in.

### EDCOR 310: Chapters 21–22 follow-ups (updated January 2, 2027)

Both chapters were reordered together and went live January 2, 2027 (#553, with practice-engines #410). The decisions are in `docs/drafts/chapter21-22-reorder.md`. This replaces the November 2026 order.

- **Chapter 21, Part I · Lend Them Your Systems:** 1 A Map of How We Learn, 2 Executive Function, 3 Executive Dysfunction and ADHD, 4 Building and Supporting Executive Function, 5 Perception and Attention, 6 Working Memory.
- **Chapter 22, Part II · Clear Their Path, but Make Them Climb:** 1 Cognitive Load Theory, 2 Encoding, 3 Long-Term Memory, 4 Desirable Difficulties, 5 Metacognition, 6 Transfer.

Quizzes pair the two chapters, so the moves between them don't change which quiz covers what. Still to do:

- **Course materials keyed to concept numbers:** Canvas item-bank concept labels, Top Hat quizzes, and slides for both chapters.
- **New practice needs a second reader:** the sets for the map, Working Memory, and Transfer, and nine questions that filled gaps (IDs `L21-C6`, `L21-C7`, `L22-C7`).
- **Chapter 26's "Plan, Check, Look Back" box** could move to Metacognition in Chapter 22. Mayleigh left that to Benjamin.
- **Key Thinker:** John Sweller's card is built in Concept 1 ([#561](https://github.com/bpacini-alt/edcor-310-textbook/pull/561)).
- **Two sources to check against the originals:** the page number for the *Make It Stick* line (p. 3), and the recall numbers in Bransford and Johnson (1972).
- **Chapter 22 recorded audio** (`audio/ch22/`, a preview only, not live) was made from old text. Regenerate it when narration reaches Chapter 22.

### EDCOR 310: Left over from the Chapters 16–26 revisions (close-out, January 2, 2027)

None of these holds up a chapter. All of them are live.

- **Written questions:** Chapters 17–26 have none, so a student can reach Mastered without writing. Next action: decide on the Chapter 19 draft (#383) first, then use it as the model.
- **Learn More videos:** all three in Chapter 25 are John Hattie. Next action: pick one or two to replace.
- **Sources not rechecked:** the older sources in Chapters 17–26, plus Canter (2006), Travers and Tincani (2025), Goyer et al. (2019), and three page ranges in Chapter 22 (Sweller and Cooper, 1985; Rosenshine and Meister, 1994; Sundararajan and Adesope, 2020). Each review sheet in `docs/drafts/` lists its own. Next action: one source-checking pass, chapter by chapter.
- **Old branches: done January 2, 2027.** Benjamin deleted the twelve draft branches for Chapters 17–26, and Claude checked that they are gone. Their work is in the live chapters. Each closed pull request below still has its changes and a **Restore branch** button. Branch, last commit, pull request: `draft/ch17-revision` 1a6a565051 #431; `draft/ch18-revision` 1003501dff #432; `draft/ch19-revision` de6740d70b #433; `draft/ch20-revision` 8c02689102 #434; `draft/ch21-revision` 0782d49532 #453; `draft/ch21-combined` d80ed8eb63 #524; `draft/ch22-revision` a7f0c2cd6c #454; `draft/ch22-combined` 763cb3f97a #525; `draft/ch23-revision` f168c9c72f #455; `draft/ch24-revision` 441d6cd97b #456; `draft/ch25-revision` 501439cb8c #457; `draft/ch26-revision` 86c45c3531 #458.

### EDCOR 310: Chapters 25–26 revision follow-ups (recorded November 29, 2026)

Mayleigh's drafts, revised with Benjamin's feedback and a research pass, replaced Chapters 25 and 26 (PRs #199 and #201). The review notes and research log are in `docs/CHAPTERS-25-26-DRAFT-REVIEW.md` and `docs/CHAPTERS-25-26-RESEARCH-LOG.md`. Chapter 25 now has six concepts and Chapter 26 has four, so course materials built on the old concept lists need checking. Benjamin will handle these himself; they're recorded here because two of them live in repositories:

- **Exam item banks.** Items and concept labels for Chapters 25–26 need checking against the new concepts. The bank tracker is in the private `practice-engines` repository.
- **Top Hat reading-check quizzes.** Check any Chapter 25–26 quizzes against the new text (process: `docs/READING-CHECK-QUIZ-QTI-WORKFLOW.md`; tools in `quizzes/top-hat/`).
- **Class slides.** Benjamin's Google Slides, outside the repositories.
- **Still open in the chapters:** the doctrine checks flagged in the review notes (James 1:22, D&C 88:118, Elder Maxwell's "hyphenated words" quote, *Teaching in the Savior's Way*, Luke 22:32, D&C 88:78 and 50:22), the Learn More videos (Chapter 25's are all Hattie; one Chapter 26 video is about teacher expectations), and the references marked "confirm" in the review notes.

### EDCOR 310: Chapters 15 and 16 after their rewrites (December 27, 2026)

**Chapter 15** went live December 27 (#416). Still to do:

- **Text: done.** Benjamin read the live chapter December 30, 2026, and has no notes.
- **Canvas, before the Week 8 quiz:** `e310-0047` keys adolescence as when building conscientiousness works best, which the chapter no longer says. `e310-0045` says research shows warmth alone doesn't work; the chapter calls that a reasonable argument. `e310-0019` calls oxytocin the "cuddle hormone."
- **Practice, before students are assigned the chapter:** five recall terms aren't named in the chapter (rank-order stability, mean-level change, person–environment fit, flexible grouping, multi-source observation). Mayleigh would rather change the questions than add terms.
- **Source:** Pittenger (2005) still needs a library copy. It supports the five-week retest claim about Myers-Briggs types.
- **Done December 27, 2026:** the box "About That Subtitle" is in Concept 1 of Chapter 15, in Benjamin's own words (#469).

**Chapter 16** (#430): Benjamin approved these on December 27: the 70% worksheet as the opening image, the mastery tracker moved to Concept 5, Austin's Butterfly (Promising), "The Confidence Wall," and cutting the Milgram paragraph. "Line upon line" (2 Nephi 28:30) stays. Still to do:

- **Opening worksheet and mastery tracker:** Both paper-cut images are approved and live. The worksheet opens the chapter; the tracker returns in Concept 5.
- **Final pass: done December 31, 2026 (#538).** Benjamin has read the whole chapter and approved it.
- [x] **Great Plateau illustration for Concept 5:** the [published paper-cut figure](https://learning.benjaminpacini.com/chapter16#ch16-plateau-mastery-experiences) and the approved *Breath of the Wild* caption are live in [PR #543](https://github.com/bpacini-alt/edcor-310-textbook/pull/543).
- **Locus of control and persistence: resolved.** A search found no strong source, so the final pass takes the persistence and passivity claims out. The achievement claim stays (Findley & Cooper, 1983).
- **Canvas, before the Week 8 quiz:** `e310-0022` still treats praising innate qualities as the wrong choice, and `e310-0030` says there is significant evidence that a growth mindset helps. Concept 4 is more careful about both.

### EDCOR 310: Chapter 16 rewrite (recorded October 30, 2026)

Benjamin and Claude rewrote Chapter 16 as **Agency and Self-Belief · What Actually Builds It?** (rev. 4, October 30), opening with the self-esteem movement, around six concepts: Self-Esteem, Determinism, Learned Helplessness, Attribution (which now includes feedback and praise), Efficacy Engineering, and Autonomy Support. It replaced the old Chapter 16 ("Agency vs. Determinism") on October 30, after Mayleigh's review.

1. **Mayleigh reviewed the draft (October 30).** Her suggestion, one card per failed claim with a verdict label, went in with rev. 4.
2. **Swapped in (October 30).** The draft's text replaced `etb-live/chapter16.html`. `chapter16a.html` and its `DRAFTS` entry were removed (Benjamin approved), and the manifest title is now "Chapter 16: Agency and Self-Belief." The old `/chapter16a.html` address no longer works.
3. **Matching edits in other chapters: done with the swap,** so the book doesn't contradict itself. The checklist is in [`docs/CHAPTER-16-MATCHING-EDITS.md`](docs/CHAPTER-16-MATCHING-EDITS.md). Must-fix: Ch 19 (effort-vs.-ability praise in three places; the old learned-helplessness account), Ch 20 (growth mindset card, "Mastery requires a growth mindset," autonomy list, template answer), Ch 22 and Ch 24 (the "paradox of choice" stated as settled), Ch 12 (social persuasion row). Should-fix: Ch 1 (Pygmalion "most replicated") and Ch 26 (wrong chapter number). Optional pointers: Ch 9, 4, 3, 8. All were made; the final wording is in the pages.
4. **Citation spot-checks: done October 30.** Choice blindness (people caught only 26% of swapped photos), the Finn, Miele & Wigfield (2024) study details, the Patall et al. (2024) title and authors, and the California task force report all check out. Finn and Patall are cited by DOI because their final volume and page numbers couldn't be confirmed; add them when available.
5. **Chapter Quality Manual pass (October 30):** "Ready after small fixes," about 74/90. The small fixes went in with rev. 4: a softer Self-Esteem card, a shorter "Also know" list (14 to 8 terms), fewer researcher names in Concepts 2 and 4, and a shorter praise-history passage (about 65 to 60 minutes). Still open, book-wide: the pop-up definitions only open on mouse hover, so phone and keyboard users can't reach them (now its own item: "Both books: Pop-up definitions can't be opened by tap or keyboard").
6. **"Worth remembering" aphorisms:** Benjamin chose two on October 30: "Agency is a gift, but using it well is learned." (Concept 3, after the learned-helplessness reversal) and "Praise says you can. Success shows you can." (Concept 5, after the evidence that performance builds belief), both recapped after the synthesis. Any others wait for the separate aphorism pass (see "Both books: 'Worth remembering' aphorism boxes" below).
7. **The *Doonesbury* strip in the hook** (February 17, 1987, © G. B. Trudeau) is used under fair use for educational commentary, captioned as excluded from the book's Creative Commons license. Optional, for extra safety: request permission from Andrews McMeel Syndication, which now handles *Doonesbury* licensing.
8. **PR #64** retitled the old Chapter 16's concepts. Its Chapter 16 changes were removed; it still carries Chapter 15's retitles for Benjamin's review.

**Status:** Done. Remaining optional items: the *Doonesbury* permission request, and the Finn and Patall volume and page numbers.

### Both books: "Worth remembering" aphorism boxes (recorded October 24, 2026)

**Archived December 22, 2026 (Benjamin, close-out).** Superseded: the boxes are now **Key aphorism** cards, with no recap lists, and that work lives in the cross-book aphorism program (`docs/APHORISM-EDITORIAL-PROGRAM.md` and `docs/APHORISM-CANDIDATE-BANK.md` in Econ 150). The old record is kept below for history.

<details>
<summary>Old record (October 24 to December 6, 2026)</summary>

**Benjamin's view:** a clever turn of phrase makes a real difference to what students remember. Each chapter's big ideas should get a short, memorable line, shown in a "Worth remembering" box right where the idea is taught, with a recap of all of them after the chapter synthesis.

**The model:** EDCOR 310 Chapter 11 (Constructivism), added in EDCOR 310 pull request #35. It has six aphorisms, such as "Your brain thinks in examples, not definitions" and "To change a mind, change the schema," each with a one- or two-sentence follow-up, and a recap of all six at the end. The look is the `etb-aphorism` style, which for now lives only in Chapter 11's own style block.

**How to do it:**

1. Move the `etb-aphorism` styles somewhere both books can share, so every chapter uses one design.
2. Go chapter by chapter with Benjamin. Draft three to six candidate aphorisms from each chapter's major concepts; Benjamin chooses and rewords them. They have to sound like him, and each one has to stay true to the evidence in the chapter.
3. Place each box where its idea is taught and add the recap after the synthesis. Use the same wording in the slides and any other course materials, so students meet the same phrase every time.

**Priority:** Medium. Useful for students, but a big lift across two books, because the wording has to be drafted and approved chapter by chapter.

**Status:** Record for later; start when there is time. EDCOR 310 Chapter 11 is done (once #35 is merged).

**Update, November 15, 2026 (Benjamin):** the label is **Key aphorism** everywhere (**Key aphorisms** for a recap list of several), replacing "Worth remembering" in Chapters 16–19 and "A principle worth keeping" in Chapter 24. Step 1 is done in both books: the box styles live in `aphorism/etb-aphorism.css`, shared and linked by each build, and `aphorism/check_aphorisms.py` warns about wrong labels, recaps that don't match their cards, and leftover per-chapter styles. The cross-book program in the Econ 150 repository is the record of approved lines. Benjamin will review all current aphorisms with Claude next.

**Update, December 6, 2026 (Benjamin):** Keep the individual **Key aphorism** cards; do not add a separate end-of-chapter **Key aphorisms** recap list. This supersedes the earlier direction to add recap lists after the chapter synthesis. Existing recap lists are being removed, with Learning Chapters 1–2 held for Benjamin's follow-up.

</details>

### Both books: Read answers aloud after a pause (recorded October 28, 2026)

**The problem:** the audio player never reads the answers to Retrieval Practice or Quick Checks, even when a student has opened them. Right now it reads a Retrieval Practice question and says "Pause and try answering on your own before you go on." For a Quick Check, it reads the question and then leaves four seconds of quiet. In both cases it moves on without giving the answer. A student who listens instead of reading never hears the answers (reader reports [textbook-feedback#24](https://github.com/bpacini-alt/textbook-feedback/issues/24), [#25](https://github.com/bpacini-alt/textbook-feedback/issues/25), and [#26](https://github.com/bpacini-alt/textbook-feedback/issues/26), all in Econ 150 Chapter 14).

**Benjamin's direction:** keep the retrieval attempt, then give the answer. The narration should ask the student to try first, pause, and then read the answer. For example: "For this retrieval practice, pause and try to come up with the answer. I'll give it in five seconds. … The answer is …"

**How to do it:**

1. Do it in the player's reading rules (`audio/player/etb-audio.js`), not chapter by chapter, so every Retrieval Practice and Quick Check in both books works the same way. The recorded narration in Benjamin's voice (above) takes its script from these same rules, so it will pick this up too.
2. Settle one standard wording for each kind of box, and how long each pause lasts. A definition or recall question may need about five seconds. A calculation needs longer, or a line telling the student to pause the audio and press play when ready.
3. Change both books' copies of the player in matching pull requests, and update the table in `audio/README.md` that says answers aren't read.

**Priority:** Medium. It matters for students who study by listening, but the wording and timing are a design decision, and the change has to land in both books at once.

**Status:** On hold (October 29, 2026). Benjamin likes the direction but wants to think the change through before approving the wording and pause lengths.
**Archived January 2, 2027 (Benjamin, close-out).** No longer needed: the Retrieval Practice boxes were folded into the chapter practice, and neither book has Quick Checks left, so there are no boxes whose answers the narrator skips.

**Update (December 5, 2026):** Retrieval Practice boxes are being folded into the chapter practice as chapters are revised (see "Retrieval practice and misconception cards" above), so this item will mostly apply to Quick Checks. The new misconception cards are always open; the player should read them in full.

### Both books: Pop-up definitions can't be opened by tap or keyboard (recorded October 30, 2026)

**The problem:** the dotted-underlined terms in chapter text (`data-tip`) show their definition only when a mouse hovers over them.
- **EDCOR 310:** only Chapter 4 has a tap-to-open script, so on phones about 200 pop-ups across the other chapters (plus 15 in the Chapter 16 draft) can't be opened at all.
- **Econ 150:** its chapters already open pop-ups on tap (the `tip-open` script).
- **Both books:** the terms can't be reached or opened from the keyboard, and screen readers don't get the definition.

**The fix:** add Econ 150's tap-to-open behavior to EDCOR 310, ideally once in the build instead of page by page. Then add keyboard access to both books in matching pull requests: terms can be focused, open with Enter, Space, or focus, and close with Escape.

**Priority:** Medium-low (Benjamin, October 30). Found by the Chapter Quality Manual pass on the Chapter 16 draft.

**Status: done October 30** in both books. EDCOR 310's `build/build_site.py` and Econ 150's `build/wrap_pages.py` add the same short script and styles to every chapter. Tap a term to open or close it, Tab to a term to open it, press Escape to close it, and press Enter or Space to open an "Also know" term. Still open, low: screen readers announce the term but not its definition.

### Remaining loose ends from the move to the new sites (recorded October 20, 2026)

The original numbering is retained for traceability. Completed migration items are recorded above. Items marked **(Benjamin)** need his decision or his account first.


2. **Switching students to the new sites (Benjamin).** Decide when students move over (a unit boundary or next semester), make the old-to-new address list for updating I-Learn links, and decide what happens to the EdTechBooks versions afterward.
   **Archived January 2, 2027 (Benjamin, close-out).** Econ 150 students have read only on the new site since November. On January 2 Claude found no EdTechBooks links anywhere in either published site or in the GitHub copies of both Canvas courses (refreshed January 1). Benjamin is checking live Canvas with CES ChatGPT and handling the old EdTechBooks copies himself.


5. **Leftover branches (Benjamin).** About 29 branches across both repositories belong to pull requests that are already merged or closed. Delete them once Benjamin approves. One of them, `docs/collaborator-coordination` (in both repositories), is the broken version that deleted nearly every file. It must never be merged.
   **Approved and checked October 20, 2026; deletion still to do (Benjamin).** Benjamin approved deleting every branch whose pull request is merged or closed. 26 qualify: 13 in each repository, listed in EDCOR 310 #16 and Econ 150 #15. Each one's last commit is already in `main` or belongs to a closed pull request. Claude's GitHub access in that session couldn't delete branches, so delete them from each repository's **Branches** page. Keep `main`, any branch with an open pull request, and `docs/collaborator-coordination-clean-20261021` (no pull request; ask Benjamin).
6. **Econ 150 `site/` folder (Benjamin).** It holds an old placeholder page that Cloudflare does not serve. Keep or remove.
7. **Protect `main` (Benjamin).** In each repository's Settings → Branches, add a rule for `main` that requires a pull request and blocks deletion and force-pushes.
   **Archived January 2, 2027 (Benjamin, close-out).** Done: `main` rulesets were turned on November 2, 2026 (see "Completed priorities").

9. **The professional website (Benjamin).** benjaminpacini.com is registered, and the old Google Site is archived in the `benjaminpacini-site` repository, but the new site isn't built or connected to Cloudflare yet. benpacini.com, the short version to redirect, is not registered yet.
10. **Renew the report button's GitHub token (Benjamin), by October 2027.** See "Report a problem button" in `AGENTS.md`.
11. **One image rule for each whole book.** An image with no width limit spills past the text column and gets cut off, worst on phones. EDCOR 310 Chapter 2 and Econ 150 Chapter 1 now carry their own fix (`:where(.etb) img{max-width:100%;height:auto}` at the start of the chapter's styles), but an image added to any other chapter will have the same problem. Move the rule into each book's page wrapper: `wrap_chapter_page()` in EDCOR 310's `build/build_site.py`, and the page header in Econ 150's `build/wrap_pages.py`. The Econ 150 change rewrites every chapter's header, so rerun the script and commit all the pages. Then remove the two per-chapter copies and check a few chapters with images at phone width.
12. **Small content fixes.**
    - ~~**EDCOR 310 Chapter 7:** the title card ran the chapter number and the time together.~~ Done December 5, 2026, with the reading-time standard (Econ 150 Chapter 16 had the same slip and was fixed too).
    - **Econ 150 empty unit pages (Benjamin):** `cvjsuukrox.html` (Unit 1: Markets in Perfect Competition), `PartII.html` (Unit II: The Firm in Perfect Competition), `PartIII.html` (Part II: The Critique of the Market), and `PartIV.html` (Unit IV: The Firm in Imperfect Competition) are empty files, so each shows a blank page on the live site. They were empty on EdTechBooks too, and nothing on the site links to them. Decide whether to write these unit pages (`PartI.html` is the model) or remove them and their `manifest.json` entries.
13. ~~**EDCOR 310 reading times.**~~ Done December 5, 2026: both books now use one standard. `build/reading_time.py` (shared, identical in both repositories) counts the text the Listen button reads, divides by 180 words a minute, rounds to the nearest 5 minutes, and rewrites each title card's "~ N min read" when the build runs. The contents pages read the cards. Benjamin chose 180 words a minute (the Rice/Wake Forest workload estimator's rate for reading to understand a text with some new concepts) over 238 (average silent reading), 155 (the Listen button's speaking rate), and 130. Once the ElevenLabs recordings exist, the player can show their real lengths as listening time; the title card stays a reading time. See "Reading times" in `AGENTS.md`.

### The series look and front matter (recorded October 22, 2026)

**Benjamin's decision:** the two books should look like two books in a series. They don't have to be identical, but the front matter, the page framing, and the navigation should be built the same way in both unless a real student need calls for a difference. Students who take both courses will know what to expect, and so will anyone working on either book. This settles part of the "Open decision" in each `AGENTS.md`: front matter and page framing will be shared. Whether the chapters themselves are built the same way is still open.

The mockups are in Benjamin's Claude canvas "BenjaminPacini.com Landing Page": the hub, plus a cover page and a contents page for each book. Ask Benjamin for access; it is private.

**Ready to build (Priority 1: navigation and access)**

*Status, October 31, 2026: the basic cover/contents architecture is complete; see Completed priorities above. Still open: item 3 (the shared top bar on chapter pages), Econ 150's unit hooks, and EDCOR 310's opening material.

1. **A cover page for each book.** The cover art, title, subtitle, authors, and course, with an "Open the book" button (to the contents) and one quick-start button. EDCOR 310's current home page becomes this page. Econ 150 has no cover page yet; its cover is `build/cover-web.png`.
2. **A contents page for each book, in the same design.** A "Start here" group of front matter numbered i, ii, iii. Then each unit with its Roman-numeral badge, a one- or two-sentence hook, and its chapters (number, title, subtitle, reading time). Then back matter, such as EDCOR 310's quick references. Keep EDCOR 310's unit outcomes as a collapsible line under each unit.
3. **The same top bar on every page of both books:** "Benjamin Pacini" (a link to benjaminpacini.com) / the book's title / Contents. Students should always have a way back.
4. **Each book takes its accent color from its cover:** EDCOR 310 uses the cover's blue (#145d90). Econ 150 uses the cover's night navy (#1b2430) with gold numerals (#a87d32). Everything else follows the styles the chapters already use (Georgia, white title cards, the uppercase labels), as in EDCOR 310's `site/assets/book.css`.
5. **Build the front matter from one template,** kept identical in both repositories and changed in matching pull requests, the same way as the audio player.


**Writing for Benjamin to do later (Priority 1: content)**

6. **"How to Get the Most Out of This Book," the opening chapter of both books.** Benjamin wants to keep this idea. It sits at ii in "Start here."
7. **An Introduction for EDCOR 310,** at iii in "Start here." Econ 150 already has one ("The Wealth of Nations").
8. **An "About this book" page for each book,** at i in "Start here". EDCOR 310 has a simple version now (`about.html`, built October 23). Benjamin wants it built deliberately, later, as one page with four sections: the book (how it was made), **the authors** (a photo and short bio for each: Benjamin and Mayleigh Barth for EDCOR 310, Benjamin for Econ 150), acknowledgments, and license and how to cite. **Waiting on:** bios (Benjamin's can start from his BYU-Idaho directory bio; Mayleigh's from her), photos, Econ 150's license choice, and a few sentences on how Econ 150 came to be. Build it together with item 3, the shared top bar on chapter pages, which Benjamin approved October 23, and give the About pages the Previous / Contents / Next bar.
9. **One- or two-sentence hooks for Econ 150's four units,** for the contents page. This connects to loose end 12 (Econ 150's empty unit pages).

**Decisions and quick fixes (Benjamin decides; Priority 1)**

10. **Econ 150 chapter titles disagree** between the home page and the chapters' own title cards in Chapters 7, 11, 12, 14, 19, and 26. Chapter 24's title card says "Imperfect Competition I" instead of II, and Chapter 10's subtitle says "fim" for "firm." Decide which titles win, then make the two match. Pull request #22 (the TA's updates to Chapters 13–26) may change some of these, so check after it is settled.
11. ~~**Econ 150 reading times.**~~ Done December 5, 2026, with the standard in loose end 13. Econ 150's contents page now shows each chapter's time. Chapters 17–26 come out at 10 to 35 minutes, much shorter than their old hand-typed cards (40–56) and than Chapters 1–15. Whether those chapters need more depth is a content question, not a reading-time one.
12. **Econ 150's license and cover credit** aren't stated on the new site. EDCOR 310 uses CC BY-SA 4.0.

**The hub at benjaminpacini.com (Priority 0: student access)**

13. **A simple landing page at benjaminpacini.com,** so Benjamin can tell students "go to benjaminpacini.com" and they find their textbook right away. It has his photo, a card for each book, and a short "More from me" list (professional site, Substack, LinkedIn). It belongs in the `benjaminpacini-site` repository and connects to loose end 9. **Waiting on:** Benjamin's photo.

### The Joy reading menus (recorded October 22, 2026)

The Joy of Learning and Joy of Econ menus moved from Word into `menus/` (see `menus/README.md`). These items are deliberately low on the list.

14. **Uneven weeks (Benjamin, later).** Some weeks offer far more than others. Joy of Econ: Weeks 9 and 12 have 2 readings each and Week 5 has 3, while Week 13 has 32. Joy of Learning, now that bundles are split: Week 1 has 3 readings and Week 12 has 19. Students choose from the whole unit, so no one is short of options, but a 32-reading week is a wall to scroll through. No good answer yet. Ideas to weigh: move some Week 13 pieces into earlier weeks, group Week 13 by subtopic (inequality, capitalism debates, debt, happiness), or leave it.
15. **Readings whose links need a look (Benjamin).**
    - *Emotional intelligence* (Joy of Learning, Week 12): the YouTube video is gone. It was dropped from the menu and needs a replacement.
    - *How to Think About Trade Deficits* (Joy of Econ, Week 3): the link is a 33-second clip, but the menu promises a ~25-minute EconTalk segment.
    - *The Moral Obligation of Self Worth* (Joy of Learning, Week 8): the link is a 7-minute clip ("Rule 2," JBProbe), but the menu says ~50 minutes.
    - *The Success Paradox* (Joy of Learning, Week 8): the link plays Veritasium's "Why Being Delusional Is a Superpower." Confirm it's the intended video.
    - *The Scandal That Shook Psychology to Its Core* (Joy of Learning, Week 3): the video runs about 30 minutes. The menu keeps ~10 as a stop point.
    - Nine YouTube videos, mostly John List's UChicago series, don't allow embedding. They play fine on YouTube. This matters only if the menus ever embed videos.
16. **One rating scale (decided October 22, 2026).** Reading ratings use the Reading Return four-point scale: 4 · Celebrate (S-tier), 3 · Keep, 2 · Reconsider, 1 · Replace (F-tier). The Joy of Econ instructions now say so. Every menu reading has a permanent `id` the ratings can attach to.

17. **Audit Joy reading times and clarify recommended stopping points (both books).** Make a pass through every Joy of Econ and Joy of Learning entry to distinguish (a) the source's actual length, (b) a realistic estimate of the student's total reading/listening/viewing time, and (c) the amount we recommend before switching to something else. Correct plainly wrong estimates—for example, never label a 15-minute video as 5 minutes. When a long podcast or video has a useful stopping point, say so directly (for example, “Feel free to listen to the first 30 minutes”) rather than hiding that advice inside an ambiguous “~25 minutes.” A time such as “~25 minutes” should clearly communicate a recommended stopping point based on diminishing returns, not a claim that the source ends there. Use consistent wording across both menus.
## Cool ideas for later

### Consider — An "Alongside the lesson" side rail (from Tayleigh's prototype)

Tayleigh's Chapter 17 redesign ([Econ issue #269](https://github.com/bpacini-alt/Econ-150-textbook/issues/269), closed December 10, 2026) put a rail beside the reading on wide screens with short cards that follow the section being read: a video, a "Remember" card, and an "Everyday example" card. Everything else from her prototype that we wanted is now in the reader (full-book search, the Progress drawer and its homework guide, Night mode fixes, reader settings).

Worth weighing during the Christmas conversion: does a side rail help students connect the reading to examples and video, or does it compete with the text and the Progress drawer for attention? Questions to settle first: what earns a card, how it collapses on phones (where there's no room for a rail), and whether it fights the outline on the left and the drawer on the right.

**Status:** Consider, not implement. Benjamin asked that this be kept as an idea to weigh, not a planned build.

### Student chapter feedback and ratings

Explore a lightweight way for students to rate individual chapters and report what they found useful, confusing, memorable, or unnecessary. The goal would be to gather chapter-level evidence about student experience—not to turn the textbook into a popularity contest or create another grading system.

Possible feedback prompts:

- What was most useful in this chapter?
- What was confusing or difficult to follow?
- What helped you understand the idea?
- What felt unnecessary or too long?
- How useful was this chapter overall?

A first version could use a short, optional end-of-chapter form with a four-point usefulness scale and one or two open-response questions. Aggregate results could help identify chapters for the Chapter Quality Manual, while preserving the distinction between student preference and evidence about learning.

**Status:** Interesting but deferrable; revisit after the core chapter workflow is stable. Protect student privacy, avoid collecting unnecessary identifying information, and do not let ratings replace direct review of accuracy or learning outcomes.

### Low priority — Make the textbook databases inspectable

Identify the Cloudflare-backed databases used by the two textbooks and make it straightforward to see what they contain. Confirm which database stores chapter-rating data, inspect its schema and records through a simple private owner-facing view, and document how to retrieve the ratings for review. Keep student-identifying information protected.

**Status:** Low priority; revisit after higher-impact textbook work.

These are promising possibilities, but they are intentionally near the bottom of the backlog. They should not displace the current work on content quality, practice, accessibility, interactives, author-led video, audio, exports, or the series/front-matter system.

### Unit opener art (recorded October 26, 2026)

The [Learning unit review plan](docs/unit-overview-art/README.md) has the current direction (January 2, 2027): the pages are named Unit 1 Review, Unit 2 Review, and Unit 3 Review, and each one leads into the next unit. Nothing is built yet. The four-style chapter art pass is complete.

### Found October 24, 2026

1. **EDCOR 310: Add the forgetting curve (Benjamin asked October 24). Done November 22, 2026, in PR #160** (Chapter 22, Concept 4: explanation, figure, and the tie to the warm-up and 48-hour check; after the November 2026 reorganization into How the Brain Learns, Parts I and II, it sits in Chapter 22, Concept 1, Long-Term Memory). The book doesn't mention Ebbinghaus or the forgetting curve anywhere, though retrieval practice and spacing come up in nearly every chapter. The new course workbook's example Class Notes page is built around it, so students will meet it there first. Add it to Chapter 22 (Attention, Memory, and Cognitive Load): a short explanation, a simple figure showing memory falling quickly without review and the curve flattening with each review, and a sentence tying it to the workbook's warm-up and 48-hour check. Verify the claims against the original research and current replications before writing, since popular versions often overstate the exact percentages.

### EDCOR 310: Supplemental essay, "The Intuitionist Approach to Education" (recorded October 24, 2026)

**The idea:** a supplemental essay that takes Haidt's elephant and rider seriously and asks what follows for teachers if intuition drives most learning. The thesis is Benjamin's line: we used to think the rider's job was to steer the elephant; the rider's real job is building a better elephant. The goal is not a new method. It is showing that many methods we already know work trace back to schemas, using studied, everyday classroom examples.

**Outline agreed so far:**

1. Opening scene: a student marks "learning styles are a myth" correctly on the exam, then plans a lesson around visual learners two years later.
2. The account: the elephant and rider, and why the elephant runs on schemas and prototypes. Treat "95 percent" as a premise, not a measured fact; the figure traces to a marketing estimate.
3. What most teaching assumes: we teach the rider.
4. Build the elephant right the first time (prototypes; examples and non-examples; fractions, the equal sign, triangles, the natural selection storybook).
5. Retraining the elephant is a different job (conceptual change; red carpet, then tug; predict before the demo).
6. The elephant is lazy, so shape the path (Willingham; AI and take-home work; in-class drills).
7. Possible section: teachers have elephants too (apprenticeship of observation, expert blind spot).
8. What's left for the rider: intuitionism favors explicit instruction and practice, not discovery for its own sake.
9. Close.

**Related:** Chapter 2 already covers the elephant and rider and Hendrick's argument, so the essay should extend Chapter 2, not repeat it. Chapter 11 now carries the six aphorisms the essay should reuse word for word.

**Open questions for Benjamin:** who the audience is (EDCOR 310 students, or a broader "Psychology of…" post); whether the conference-talk examples belong in the essay; whether to include the "teachers have elephants too" section.

**Status:** Snoozed. Pick up when Benjamin is ready to draft.

### Student sign-in and lightweight progress tracking

Explore a simple Google sign-in system for students, ideally restricted to verified `@byui.edu` accounts. The first useful version would not attempt to replace Canvas or become a full learning-management system. It would provide a shared identity across both books and optionally record low-stakes activity such as reading-check scores, practice scores, and completion dates.

A student dashboard could eventually show a student's own progress, but that is secondary. Instructor dashboards, grade passback, homework management, roster synchronization, and Canvas integration are explicitly out of scope for the first experiment.

**What happened (December 2026):** the sign-in experiment was built on benjaminpacini.com (Google sign-in for `@byui.edu`, a student record, a hidden test page at `/signin/test/`, privacy and terms pages). BYU-Idaho's Google settings block outside sites from signing in (`admin_policy_enforced`), and IT declined to approve it because of FERPA: they want student data tied to a system the university has a contract with. The sign-in stays live but unused, and the Google project is kept, in case IT approves later.

**Current direction: students keep their own data (My Data, live in both books December 2026).** Progress stays in the student's browser. The **My Data** panel on the Mastery Tracker page exports one sealed file (summary, practice log, progress), combines one or more files chapter by chapter, and deletes. Students upload their file to a weekly Canvas assignment, which keeps student data in the university's own system. Benjamin and TAs check a class's files at benjaminpacini.com/check/: seals, week-to-week consistency, answers or devices shared between students, and work from before the semester. See `mydata/README.md`.

### Playful fluency-drill arcade mode (recorded November 2, 2026)

**Status:** Funny/silly someday idea only; **very bottom of the priorities list**, below substantive chapter practice, accessibility, content repair, and video work. No implementation commitment.

Explore a tiny, optional, browser-native game in the spirit of the offline dinosaur runner, wrapping existing rapid-response fluency drills. Correct answers earn points or advance a simple character; later rounds mix more eligible problem *types* while keeping the interface and controls simple. Themes, characters, and satirical scenarios can change by chapter (for example, Milton Friedman versus the Fabian socialists in one economics context, or Daron Acemoglu versus MAGA-style populism in another); do not bake a single character or political message into the shared practice engine. Reuse the established question-bank/feedback infrastructure, make the theme cosmetic, preserve a non-game alternative, and do not compromise learning quality, accessibility, or performance.

## The standing decision protocol

When the author proposes a task, classify it as one of four things:

1. **Critical:** Broken access, broken builds, missing core content, or a problem blocking students now.
2. **High-impact:** A change likely to improve understanding or use for many students.
3. **Strategic infrastructure:** A reusable system that enables several high-impact improvements.
4. **Interesting but deferrable:** Valuable or exciting, but not the best use of current effort.

Before starting a task, report briefly:

- what priority it appears to have;
- what it would displace;
- why it helps students;
- whether it unlocks future work;
- the recommended next action.

If a proposed task is not the highest-value next move, say so plainly and ask whether to proceed anyway.

## Initial operating rhythm

- Maintain one prioritized backlog across both books.
- Keep a short list of the next three highest-value tasks.
- Re-rank when new evidence appears: student confusion, usage data, instructor feedback, failed builds, or new technical constraints.
- Finish small slices before opening too many parallel projects.
- Prefer one working, student-tested feature over several impressive prototypes.
- Review priorities at the beginning and end of each meaningful work session.

## Immediate next steps after GitHub connection

1. Inspect both repositories and identify the actual source/build/publishing structure.
2. Determine which book is currently closer to student-ready and which has the larger urgent need.
3. Inventory broken workflows, unfinished chapters, existing audio, current interactives, and export capabilities.
4. Create the first evidence-based top-three backlog.
5. Choose one student-facing improvement and one enabling infrastructure improvement.
6. Revisit this document whenever a new project is proposed.

## North-star test

The goal is not to build the most technologically elaborate textbook. The goal is to give students a clearer, more useful, more engaging way to understand difficult ideas—and to keep improving the parts that matter most.

## Small follow-ups (recorded October 30, 2026)

- **EDCOR 310 Chapter 6: Figure 6.2 shows the wrong graphic (found December 28, 2026).** The caption is about Pearson's *r*, and the picture is a repeat of the Cohen's *d* curves from Figure 6.1. **Next action:** put the right graphic there, or redraw it.
- **EDCOR 310 Chapter 16: *Doonesbury* permission (optional).** The February 17, 1987 strip in the hook is used under fair use for educational commentary, with a caption saying it isn't covered by the book's Creative Commons license. For extra safety, ask Andrews McMeel Syndication, which handles *Doonesbury* licensing, for permission.
- **EDCOR 310 Chapter 16: two citations to complete.** Finn, Miele & Wigfield (2024, *Journal of Educational Psychology*) and Patall et al. (2024, *Educational Psychologist*, 59(1)) are cited by DOI because their final volume and page numbers couldn't be confirmed. Add the volume, issue, and pages when they're available.
- **EDCOR 310 Chapters 9 and 19: PCIT research placement (recorded December 21, 2026; from this chat, “PCIT research → textbook placement”).** Draft [PR #385](https://github.com/bpacini-alt/edcor-310-textbook/pull/385) contains the Chapter 9 Research Study and Chapter 19 callback. **Next action:** run `python3 build/build_site.py` in a local checkout; reconcile any generated-file changes, then mark PR #385 ready for Benjamin’s review.
