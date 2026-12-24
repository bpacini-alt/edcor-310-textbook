# Reviewing a Rewritten Chapter

Use this when a revised chapter comes in as a pull request, before it replaces the live one. Rewrites usually bring better structure, better evidence, and easier reading. This list is about keeping what a rewrite can lose without anyone noticing. Read the live chapter and the draft side by side, all the way through, before editing either one.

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
