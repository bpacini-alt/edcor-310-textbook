# Concept title and eyebrow approval tracker

This tracker records the title/eyebrow pair for each numbered concept in the two live textbook sources, along with approval status, implementation state, and review batch. The unique key is book + chapter + concept.

## December 5, 2026: all approved pairs are live

Every approved title and eyebrow is now in place in both books: **269 concept pairs** (136 EDCOR, 133 Econ), checked against the live pages. The CSV's current and approved columns now match the live pages, and its source commits point to December 5.

- **EDCOR 8–9:** the approved pairs went live with PR #143. The CSV's Chapter 8 rows had the eyebrows shifted by one concept; they now match #143.
- **EDCOR 1–2:** the revised chapters (PRs #209, #210) changed two eyebrows on December 5: 1.2 is "Beyond the six-level pyramid" and 2.2 is "Certainty isn't evidence." In 2.1, 2.3 and 2.4, "rider" and "elephant" are lowercase, matching the rest of the book (Chapter 13 and 22 eyebrows, and all the prose).
- **EDCOR 23–24 and Econ 21:** these chapters were rewritten after the November 18 approvals (EDCOR, published November 28; Econ, Benjamin's November 27 revision). Their rows are rebuilt from the live chapters, so the counts changed (EDCOR 23 and 24 have 5 concepts each, Econ 21 has 4).
- **Econ 22.3 and 24.4:** their eyebrows changed in the November 27 chapter revisions and are recorded as live.
- **Econ 5.3** shows two eyebrow-like lines; see its row.

**History.** Every earlier wording, by chapter, is in [concept-title-history.md](concept-title-history.md), so any older title or eyebrow can be brought back.

**Next pass.** Benjamin is reviewing in chapter order, starting with Chapters 1 and 2 and going through 26. Changes he makes then are recorded here and in the history.

## Scope and source snapshot

- EDCOR 310: Chapters 1–26, `etb-live/chapterN.html`
- Econ 150: Chapters 1–26, `etb-live/ChapterN.html`
- This covers numbered concept sections. It excludes the Econ Chapter 0 math review and chapter-banner title/subtitle text.
- EDCOR source snapshot: `8cca054a79e5b2e4974f22e3cb0a069c3e2ce999`
- Econ source snapshot: `dc5c2adebddf7aa0c40caa655924ba2019d9f899`
- The source scan contains **275 concept pairs**: 140 EDCOR and 135 Econ.

## Capitalization standard

**The rule (Benjamin, December 5, 2026): titles and headings are capitalized.** Concept titles and every heading in a chapter (h2, h3, h4) use **Title Case**. `build/title_case_headings.py` applies it and checks for misses (see AGENTS.md).

**Eyebrows don't matter** in Learning: they display in all caps, so the case they're typed in never shows. In Econ, an eyebrow that sits in the italic line under the title (`etb-deck`) displays as typed; those stay in sentence case.

## Status meanings

- **Clearly approved**: you explicitly approved the pair, with evidence in a merged title-review PR or recorded decision. Chapter 16.3 is live from merged PR #146. Batch 2 edits are in open PR #147; Batch 3 and the Chapter 10 slate are in open PR #149; Econ 17.2 and 19.8 are in open PR #190.
- **Needs review**: an explicit proposal is waiting for your decision, the current pair conflicts with previously approved wording, or you specifically held it for another pass.
- **Unverified — assume okay**: no row-level approval evidence was located. Under your workflow, keep the current pair and count it as okay unless you flag it.

## Progress

| Status | Pairs |
| --- | ---: |
| Clearly approved | 275 |
| Needs review | 0 |
| Unverified — assume okay | 0 |
| **Total** | **275** |

By your default-to-okay rule, **275/275 (100%)** are complete; no pairs remain in the needs-review queue. Explicitly approved: **275/275 (100%)**.

## Batch 1 outcome

All 15 EDCOR pairs that had defaulted to okay were explicitly approved. Chapter 16.3 is live with the eyebrow “Agency grows when effort works” (merged PR #146). The five Chapter 10 pairs have since been approved; see the latest title-review slate below.

## Batch 2 outcome

All 20 EDCOR Batch 2 pairs are approved. Chapter 16.6 is “Autonomy Support — Choice needs structure,” and Chapter 2.2 is “Cognitive Biases — You cannot see a blind spot.” The capitalization changes and approved pair edits are in open PR #147.

## Batch 3 outcome

All 20 EDCOR Batch 3 pairs are approved. Chapter 23.5 is now “The Flynn Effect — Intelligence responds to environment.” The Batch 3 eyebrow updates and newly approved Chapter 10 and 23.5 pairs are in open PR #149.

## Current review queue

None. All 275 title/eyebrow pairs now have explicit approval.

## Remaining unverified pairs

None. All 275 pairs are explicitly approved.

## Latest slate outcome

All 22 pairs are now approved, including revised wording for Econ 18.3, 19.7, and 22.4.

## Batch 4 in progress

## Batch 5 in progress

## Batch 5 outcome

All 22 pairs from the final unverified slate are explicitly approved, completing the title/eyebrow review.

## Batch 4 outcome

Nineteen Batch 4 pairs are explicitly approved, including EDCOR 24.3’s finalized “Student Differences — Three ways to choose the right support.” Econ 18.3 was not explicitly approved and remains unverified/default okay; it is included in Batch 5.

## Batch 3 inventory

Batch 3 contains EDCOR Chapter 18 Concepts 1–5; Chapter 19 Concepts 1–6; Chapter 20 Concept 1; Chapter 21 Concepts 1–4; Chapter 23 Concepts 5–6; and Chapter 24 Concepts 1–2.

## Earlier aggregate count

An earlier chat mentioned 246 pairs and roughly 33 remaining, but no durable row-level list was found to map that estimate to current concepts. The current source scan has 275 pairs, so this tracker uses the current inventory and preserves that older estimate only as context.


## Next after title review

- Create an aphorism tracker for Econ 150 and the Learning book.
- Create a teaching-strategies tracker for the Learning book only.
