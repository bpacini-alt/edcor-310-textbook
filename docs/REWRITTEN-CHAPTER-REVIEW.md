# Reviewing a Rewritten Chapter

Use this when a revised chapter comes in as a pull request, before it replaces the live one. Rewrites usually bring better structure, better evidence, and easier reading. This list is about keeping what a rewrite can lose without anyone noticing. Read the live chapter and the draft side by side, all the way through, before editing either one.

## Each time a draft comes in: the comparison

Benjamin asked for this on December 28, 2026: read the draft for its strengths, keep the best of both versions, and show him what is being cut and whether each cut helps or hurts. Do it for every draft Mayleigh sends, before asking him to publish.

1. **Confirm which draft is newest.** Check open and closed pull requests and the draft branch. Say its number and date.
2. **Read all of the live chapter and all of the draft.** Write down what the draft does better and what it loses.
3. **Build the combined version** on its own branch. Start from the stronger structure, which has usually been the draft's, and put the live chapter's best lines and ideas back in.
4. **Compare in both directions.** List every sentence in the live chapter that is missing from the combined version, then every sentence in the draft that is missing. The second list is easy to forget, and it's where a contributor's good lines disappear. A sentence match only finds candidates. Read each one to see whether the idea survives in other words.
5. **Fill in the scorecard,** measuring all three versions the same way:

   | | Live | Draft | Combined |
   |---|---:|---:|---:|
   | Reading level (Flesch-Kincaid grade, prose only) | | | |
   | Words | | | |
   | Reading time (from the build; most chapters run 25 to 50 minutes) | | | |
   | Sources cited | | | |

   Reading level is only one goal. If a line Benjamin wrote raises the grade a little and is clear and memorable, keep it and say so.
6. **Sort the cuts** into a short table with the line, why it was cut, and whether the cut helps or hurts:
   - **Cut because it was wrong or unsupported.** Quote it anyway. He may want a corrected version of the line.
   - **Cut for length, clutter, or level.** Say what the chapter gains.
   - **Good writing that was lost.** Put it back if it is true and it fits. If it can't go back, say why.
7. **Show Benjamin** the strengths, the weaknesses, the scorecard, and the cuts that matter, with a preview link. Ten lines he should look at are more useful than a full list. Keep the full list in the pull request.
8. **Fix the practice** the new text contradicts, then ask to publish.

**Worked example, Chapter 14 (#413 is the draft, #423 is the combined version).** The draft brought the grade from about 10 to 7 and added more than 20 sources, and it corrected claims about stereotype threat and foreclosure. It also dropped Benjamin's first-person passage and several of his best lines. A second comparison found four more lines worth restoring, including "a professional lexicon, not a creed" from the live chapter and "Holding a conviction never excuses withholding kindness" from the draft.

## What must survive

1. **The author's voice.** List the live chapter's best lines, jokes, and first-person stories, and check each one. A simpler sentence isn't better if the memorable one was already clear. First-person stories stay in the author's own words.
2. **Titles, subtitles, and eyebrows, and the text that pays them off.** Keeping a subtitle isn't enough. If the hook no longer earns it, the title is stranded. (Chapter 10's "Adventures in Toddler Psychopathy" needs the psychopathy joke.)
3. **Key ideas.** Run `python3 build/check_lost_text.py`, and compare named people, studies, and terms. Every loss should be a choice someone made.
4. **Wording the exams use.** Search the Canvas banks for that week in practice-engines (`canvas-banks/edcor-310/banks/`). If an item quotes a line or tests a term, the chapter has to teach it.
5. **Threads between chapters.** Keep the lines that link one chapter to the last one and carry the book's running ideas (the gardener, the elephant and the rider, "how was this evidence gathered?").
6. **What to do on Monday.** Lines a teacher can act on ("What happened to them?" before "What's wrong with them?") are easy to trim and hard to replace.

## What to watch for in the new text

7. **Caveats.** One honest limit per claim is enough. Gospel passages don't get caveats.
8. **Boxes.** Fold notes into the prose. A box is for one study, a gospel lens, or a teaching strategy.
9. **Cuts made because a source wasn't found.** Look once more before accepting them. Some quotations and details turn out to be documented.
10. **New claims.** Check the ones that carry an argument, and anything the draft marks as unconfirmed.
11. **Flat, even prose.** A lower reading level should still sound like a person talking.

## Bring it up to the current platform

12. Reader format, Mastery Tracker, Big Picture banner, shared boxes and tables, Misconception callouts with practice behind them, a final reasoning task, a source list, and a Key Thinker card if one is planned. The dark opening waits until Benjamin has read the whole chapter.

## Standard pieces (from Benjamin's Chapter 9 and 11 notes, December 24, 2026)

- **Opening image caption:** one bold sentence, then one or two plain ones, 40 words at most. Study details belong in the chapter. (Proposed; older captions run from 9 to about 80 words.)
- **Big Picture:** one bold sentence with the thesis, then about 100 words on what the chapter argues, ending with “The chapter works through N ideas: …” (Chapters 1–3, 10 and 11 do this; Chapter 9’s draft doesn’t yet.)
- **Vocabulary:** six cards. Every term this chapter introduces also gets an "Also know" pill, including terms folded into a card.
- **Quotations:** a quotation set apart from the prose uses `<blockquote class="etb-quote">`, with the name in bold and the source and year after it. (Proposed; Chapter 11's draft is the model. If approved, move the style into the shared stylesheet.)
- **Aphorism practice** goes in the concept that teaches the line, with no separate whole-chapter panel.

## Before it goes live

13. **Practice first.** Fix the practice items the new text contradicts, and merge practice-engines before the textbook.
14. **Record what else changes:** Canvas items, Top Hat quizzes, slides, the workbook, and any open pull request that touches the same chapter.
15. **Tell the contributor what changed and why,** so the next draft starts closer.
