# Chapters 25–26 draft review

Benjamin asked for review pages on November 29, 2026, built from Mayleigh's complete Chapter 25 and Chapter 26 drafts (sent as issues, pasted into the session). He'll tweak them after the build.

The drafts are separate review pages, `chapter25a.html` and `chapter26a.html`, registered in `DRAFTS`. The current numbered chapters remain the published versions.

## Revision 2 (Nov 29, 2026, later the same day)

After reading Mayleigh's drafts, Benjamin gave feedback and approved a research pass; he left it to Claude to decide what went in and where. The research, with full references, is in `docs/CHAPTERS-25-26-RESEARCH-LOG.md`. The markdown sources the pages are built from are in `docs/drafts/`.

**Chapter 25 now has six concepts:**
1. Research-to-Practice Gap: adds a bar chart and stat card from The Learning Agency's 2019 educator survey, plus the NCTQ textbook finding; the Spain stat card is gone; the Semmelweis hook is simplified.
2. Conceptual Change (new): "Being right takes skill." Semmelweis had the evidence but not the skill to share it; Posner's conditions become four skills students practice; the "Semmelweis reflex."
3. Settled vs. Contested Evidence: absorbs a short callback to positive/normative questions (Ch 3) and adds the contextual type. Mayleigh's old Concept 2 (debate-type table, two retrieval questions) is cut because Chapters 3, 4, and 11 already teach it.
4. Three Failure Modes: adds Lortie's apprenticeship of observation, the washout effect, a neutral framing of Voss & Kunter (socialization pulls toward whatever the school does), and Thompson et al.'s finding that 8 of 26 new teachers kept the language and lost the practice.
5. What Keeps Teachers in the Evidence (new): your people (peer effects, plus a box of evidence-based researchers, teachers, and organizations to follow), your identity ("your facts will change; your identity can carry you through the updates"), coaching, and the school environment.
6. Career Paths: unchanged apart from a closing Semmelweis callback.

New vocabulary: Apprenticeship of Observation (card); Semmelweis Reflex, Washout Effect, Intellectual Humility (pills). Removed: the Empirical, Contextual, and Normative Debates card.

**Chapter 26:** the big picture is rewritten (no "three moves," tied to Chapter 25 and the scholar-practitioner identity); Concept 1 opens with the 2014 study, then "It did," then the stat cards, and drops the "small effect" framing and the 0.82-point card; "you may be evaluated"; Concept 4 adds Bryan & Walbek (example beats preaching), Rushton's nuance, Hartshorne & May, the Child Development Project, and Berkowitz & Bier; new pills for Moral Community, Character Education, and Apprenticeship of Observation.

Still open from Revision 1: doctrine checks, the closing image pair, the Learn More videos, and the reference items to confirm. Not yet re-verified: Sun, Loeb & Grissom page numbers; the Education Week survey article's author.

## What was built

Both pages follow Mayleigh's drafts section for section, in the components her markup names. Her text is used as written. Her notes to Benjamin, the `*(unchanged)*`-style annotations, and the bracketed `[DOCTRINE CHECK?]` flags are left out of the pages and listed below instead.

| Draft | Concepts, in order |
|---|---|
| `chapter25a.html` · The Research-to-Practice Gap | 1. Research-to-Practice Gap; 2. Empirical, Contextual, and Normative Debates; 3. Settled vs. Contested Evidence; 4. Three Failure Modes of Evidence-Based Practice; 5. Career Paths in Education |
| `chapter26a.html` · The Grand Adventure, Reprise | 1. Teacher Value-Added; 2. Habituation; 3. Bildung; 4. Hidden Curriculum; 5. Vocation |

Concepts have `#concept-1` through `#concept-5` anchors for review.

Kept unchanged from the live chapters: the anchor images, the aphorism boxes and their "About the Aphorism" notes (her text matched the live text word for word), the aphorism recaps, and the video links and thumbnails.

## Build decisions beyond the drafts

- Bold Tier 1 terms carry a tooltip taken from the first sentence of their vocabulary card, per her markup key.
- The Chapter 26 "What value-added can't tell you" box uses the book's **Go deeper** component, and the reference lists use the collapsed "Sources behind the chapter" component from Chapters 21–24.
- Two boxes in the markdown run straight on into ordinary prose. In the page, the box ends where its topic ends: the 17-year note ends after the irony paragraph, and the value-added box ends after "A scholar-practitioner holds both."
- The closing image pair in Chapter 26 (her visual suggestion) is built so it can be judged on the page. It reuses Chapter 1's two Hercules figures and captions, with her caption below them. Easy to remove.
- "See the supplement on the Hero's Journey" links to `/sup1.html`.
- Chapter 26's reference list is put in alphabetical order (Aristotle had been last).
- Both pages keep "~40 min read" from the drafts; recheck once the text settles.

## Left out of the pages, for Benjamin

- **Reference notes:** Chapter 25's Boser & McDaniels subtitle is marked "Confirm subtitle." The Semmelweis sources (Britannica; Carson & Toodayan, 2018) are not in the list; add one if the hook should be sourced. Chapter 26 asks to confirm the Apollodorus and Aristotle editions.
- **Doctrine checks:** James 1:22 (Ch 25, Concept 4 callout); D&C 88:118 (Ch 25, Concept 3); *Teaching in the Savior's Way* on becoming through action (Ch 26, Concept 2); Luke 22:32 (Ch 26, Concept 5 callout); D&C 88:78 and 50:22 read together (Ch 26, Concept 3; kept from the live chapter).
- **Failure-card examples:** the live Chapter 25 ends each failure card with a gray example box (the VARK credential program, the homework team, the "honor how students like to receive information" sentence). The draft has none, and her notes don't mention cutting them.

## Open decisions (from Mayleigh's notes)

Chapter 25: the title (contents-page name vs. "The Scholar-Practitioner Comes Full Circle"); the reality-shock framing (Voss & Kunter measured *constructivist* beliefs, and the card still reads as losing good practice); cutting Effect Size / Hinge Point; Tier 1 vs. Tier 2 for *scholar-practitioner*; the Learn More videos.

Chapter 26: the shift of the closing answer from "the expansion of human freedom" to Chapter 1's "becoming"; cutting the "co-opted by ideologies" line; cutting Eudaimonia; the reworded AI claim; the closing image pair; the Learn More video on teacher expectations; the Chapter 1 "became divine" line for a later pass.

## Validation

- `python3 build/build_site.py` completes; its aphorism check reports no problems.
- Every sentence of both drafts' chapter text appears on the built pages (checked by script against the markdown).
- Only the two draft sources, their generated pages, the `DRAFTS` registration, and this note change. The current chapters and contents are unchanged.
- No duplicate HTML IDs; no leftover markdown. Pages checked at desktop and phone widths.

## At the eventual chapter swap

Replace the numbered chapters, update the Chapter 25 manifest title if it changes, and update the concept title/eyebrow tracker, item-bank concept labels, Top Hat and slides, and any narration for the new concept order.

## Revision 4 (Nov 29, 2026, evening)

Benjamin's Chapter 25 notes, applied:
- Hook: Semmelweis likely died of the kind of infection his methods could have prevented (one sentence).
- Big picture: "The key idea of this chapter is simply this..." Students' *understanding* will keep growing and should; even this book will need to improve. Concept 5's identity section and the synthesis now say the same.
- A pass for AI-sounding phrasing across the chapter ("Go back to Semmelweis," "Now look at the doctors in Vienna," and about two dozen similar spots).
- "About the aphorism" boxes are now the "Learn more" dropdowns used in Chapters 23–24 (Source / Meaning / Why it matters), in both draft chapters.
- Concept 3 explains the two hyphenated terms (scholar-practitioner, disciple-scholar) and quotes Elder Maxwell (1994): "Though I have spoken of the disciple-scholar, in the end all the hyphenated words come off." Doctrine check flagged.
- Concept 5's "voices worth following" box adds Benjamin under "Someone you can actually email." Benjamin chose not to list an address; the line tells students his email is one quick search away.
- Synthesis adds a short Semmelweis walk-through, one sentence per concept.

Still open: caption styling across chapters (options given to Benjamin; not changed here).

## Revision 5 (Nov 29, 2026, evening): Chapter 26 notes

- Big picture states the point directly, with no chapter references.
- Concept 1 describes the per-student effects as modest (1 SD better teacher for one year: a little under 1 percentage point more college attendance; about 1.3% higher earnings at 28, about $39,000 over a lifetime per Chetty et al.), then compounds them over a career: about 25 students × 30 years ≈ 750 students → ≈ $29 million in added lifetime earnings and about 6 more students in college. The $250,000 card is explained as a related but different comparison (bottom-5% teacher replaced by an average one). The $39,000 figure is Chetty et al.'s undiscounted cumulative estimate.
- Habituation and Bildung merged into one concept ("Habituation and Bildung," eyebrow "The labors change the one who does them"); the chapter now has four concepts. Easy to split again if Benjamin prefers.
- Vocation eyebrow shortened to "Why you, in this room?"

## Promoted (Nov 29, 2026)

Benjamin approved both drafts ("Let's put them in the real chapter 25 and 26"). The draft text replaced `etb-live/chapter25.html` and `etb-live/chapter26.html`, the `DRAFTS` entries were removed, and the concept title/eyebrow tracker now lists the new concepts (Ch 25: six; Ch 26: four). Benjamin then okayed deleting `etb-live/chapter25a.html`, `chapter26a.html`, and their `site/` copies; they were removed in a follow-up PR. Course-material follow-ups are recorded in `PROJECT-PRIORITIES.md`.

Follow-ups outside this repository's pages: EDCOR 310 item-bank concept labels, Top Hat quizzes, and class slides for Chapters 25–26 should be checked against the new concept lists; Ch 26 narration (if any) needs regenerating.
