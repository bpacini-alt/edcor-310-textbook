# Aphorism Bank

Aphorisms are load-bearing sentences: they compress a chapter’s central insight into a few memorable words. They should not become decorative slogans or recurring section furniture.

> **December 6, 2026:** Keep individual cards; separate end-of-chapter recap lists are no longer part of standard design and existing lists are being removed. This supersedes older notes below that call for or describe recaps. Learning Chapters 1–2 are held for Benjamin's follow-up.

> **November 15, 2026:** the label is now **Key aphorism** (or **Key aphorisms** for a recap list), book-wide. Box styles live in `aphorism/etb-aphorism.css`; see AGENTS.md. The cross-book aphorism program and 52-chapter tracker in the Econ 150 repository (`docs/APHORISM-EDITORIAL-PROGRAM.md`, `docs/APHORISM-CANDIDATE-BANK.md`) is the official record; this file will be folded into it once Econ 150 pull request #178 is settled.

## One format for every card, December 24, 2026

Benjamin's direction: every card has a short explanation and a **Learn more**, "even if it's one of our own phrases." Every card in Learning now has both, and new cards should follow the format below. (Chapter 3's three cards, revised the same day in #412, use “Its limit” in place of “Why it matters.”)

1. **Label:** Key aphorism
2. **The line**
3. **Short explanation:** one or two short sentences. If the line is someone else's, start with the name ("Daniel Willingham."). Titles, dates and pages go in Learn more.
4. **Learn more**, collapsed, as a list with these labels in this order:
   - **Source:** the work, with a link and page when we have them. Say when a line is adapted or paraphrased. For our own lines, write "Written for this book."
   - **Meaning:** what the line says, in plain words.
   - **Why it matters:** what a teacher does with it.
   - **Keep in mind** (only when needed): where the line stops being true.

Each card has an id (`aph-learningNN-name`), and its Learn more has the same id plus `-about`. This replaces older notes below that say a card needs no Learn more. Econ 150 hasn't been changed to match.

## Chapters 9, 11, 22, and 23: main-point cards, December 26, 2026

Benjamin approved these lines after a check of every chapter's main points against its cards.

| Chapter | Line | Where it goes | Source | What it replaces |
|---|---|---|---|---|
| 9 | “All parents are environmentalists until they have their second child.” | Concept 1, after the paragraph on Harris and Plomin | Marvin Zuckerman, title of a 1987 commentary, *Behavioral and Brain Sciences*, 10(1), 42–44 | Nothing; the chapter's other two cards were both about nurture |
| 11 | “Nobody picks up algebra on the playground.” | Concept 5, after Geary's distinction | Written for this book, from David Geary's idea | “We build our understanding,” now a plain sentence in Concept 1 |
| 22 | “Learning that’s easy is like writing in sand, here today and gone tomorrow.” | Concept 2, after the first paragraph | Brown, Roediger, and McDaniel, *Make It Stick* (2014), p. 3. Seen in secondary sources that agree; not yet checked against the book | Willingham's “The brain is not designed for thinking…,” now quoted in the Concept 3 prose |

- **Practice:** the Chapter 11, 22, and 23 practice banks still ask about the three replaced lines, so all three stay in the chapter text. **To do in `practice-engines`:** write items for the new lines, then retire the old ones.
- **Rewrite drafts:** the Chapter 22 card is also in draft #454, and the Chapter 15 pencil card is in draft #416, at the end of “When a Label Sets Like Concrete.”
- **Chapter 23:** no third card. Benjamin chose to pair “If IQ isn’t real, nothing in psychology is.” (Concept 1) with Hawking’s “People who boast about their I.Q. are losers.” (Concept 2): the score is real, and bragging about it is foolish. The new line paraphrases Jordan Peterson, whose wording varies by source ([The Walrus](https://thewalrus.ca/the-professor-of-piffle/); [captions, about 31:45](https://peterson-jordan.github.io/videos/vqRFxulvRC7I.html)). It replaces Boring’s “Intelligence is whatever intelligence tests are testing,” now a sentence in Concept 1 because the practice bank quotes it. Also in the Chapter 23 rewrite draft (#455).

## Chapter 15: “Describe your students in pencil,” December 26, 2026

Approved by Benjamin December 26, 2026, and placed in Concept 6 of the live chapter, before the trait table. Written for this book. It covers the chapter's other main point, that traits can change and a label shouldn't be permanent; the Forer card covers weak tests. **Before the Chapter 15 revision draft (#416) goes live, copy this card into it.** It fits the draft's section “When a Label Sets Like Concrete.”

## Chapters 9, 10, 12 and 13: seven new cards, December 24, 2026

Approved by Benjamin December 24, 2026, and placed in the live chapters in the pull request that updates this note. Every chapter now has at least one card. Published in [#407](https://github.com/bpacini-alt/edcor-310-textbook/pull/407); the Maxwell, Vygotsky and Aristotle cards were revised in [#415](https://github.com/bpacini-alt/edcor-310-textbook/pull/415). The cross-book record in Econ 150 was updated the same day.

**Baldwin, December 24:** the Chapter 12 card now carries his full sentence, supplied by Benjamin, in place of the half-paraphrase.

**Review drafts, December 24:** the revised Chapters 9–13 are live with their cards. If a live card changes before a draft goes live, copy the change into the draft.

| Ch. | Line | Placement | Source |
|---|---|---|---|
| 9 | Every child needs at least one adult who is irrationally crazy about him or her. | Concept 4, after “Teachers are PACE factors” | **Paraphrase** of Urie Bronfenbrenner, Benjamin's choice of wording. Documented version: “Somebody’s got to be crazy about that kid,” quoted without a source by the National Scientific Council on the Developing Child (2004), p. 1. |
| 10 | Patience stoutly resists pulling up the daisies to see how the roots are doing. (Replaced “Don’t pull up the roots to check on the flower,” December 24) | Concept 1, after the gardener paragraph | Neal A. Maxwell, “Patience,” BYU devotional, November 27, 1979 (wording checked). Not original to him: the image appears in *The Parlor Gardener* (Boston, 1861). |
| 10 | “That’s normal for his age” is an explanation. You still need a plan. | End of Concept 5 | Mayleigh's draft (#403) |
| 12 | Children have never been very good at listening to their elders, but they have never failed to imitate them. | Observational Learning, after the 1961 Bobo doll study | James Baldwin, “Fifth Avenue, Uptown,” *Esquire*, July 1960; reprinted in *Nobody Knows My Name* (1961). |
| 12 | What the child can do in cooperation today he can do alone tomorrow. | Zone of Proximal Development, after the definition | Vygotsky, *Thought and Language* (1962 translation), p. 104; 1986 edition, p. 188. Pages confirmed in secondary sources. Replaces the longer *Mind in Society* version that was in the prose. |
| 13 | Morality is caught more than taught. | Concept 5, after the thesis | Common saying. Lickona goes underneath: *Educating for Character* (1991), p. 51. |
| 13 | We become just by doing just acts. | Concept 5, after the six levers | Aristotle, *Nicomachean Ethics*, Book II, ch. 1 (Ross) |

**Parked:** Stuart Shanker, “See a child differently and you see a different child” (*Reframed*); Vygotsky, “a head taller than himself”; David Elkind, “Development is not and should not be a race”; “‘Not yet’ doesn’t mean ‘not capable.’”; Haidt, “Morality binds and blinds.”

## Learning 24 — Packer moves from card to quotation, November 28, 2026

With the Chapter 24 revision in [Learning #194](https://github.com/bpacini-alt/edcor-310-textbook/pull/194), the chapter keeps two cards: “Good differentiated teaching starts with good teaching.” (Concept 1, Tier 1) and Hattie and Yates’s “We are all visual learners.” (Concept 3, learning styles). Packer’s “The superb teacher also studies the students—studies them seriously and intently” stays in the chapter as a quotation in Concept 4’s “Know the student, not just the file,” not as a card. The recap keeps the id `aph-learning24-recap` and lists the two cards.

## Learning 23 — Boring card reworded as a paraphrase, November 28, 2026

Benjamin replaced the Boring excerpt with his own plain-language paraphrase: “Intelligence is whatever intelligence tests are testing.” The card's sub-line labels it as paraphrased from Edwin G. Boring, “Intelligence as the Tests Test It” (1923), p. 35, and its Learn more toggle quotes Boring's full sentence, including “until further scientific observation allows us to extend the definition.” The card keeps the id `aph-learning23-boring`, opens Concept 1 (“The case for g”), and Hawking stays in Concept 2. It went live with the Chapter 23 revision in [Learning #194](https://github.com/bpacini-alt/edcor-310-textbook/pull/194).

## Additional approvals — Boring and Boser/McDaniels, November 22, 2026

Benjamin explicitly requested these two additions. Both exact excerpts were checked against the original works and are implemented in the existing [Learning #171](https://github.com/bpacini-alt/edcor-310-textbook/pull/171), which now covers Chapters 23 and 25. [Econ #216](https://github.com/bpacini-alt/Econ-150-textbook/pull/216) updates the cross-book approval and coverage records. All new cards remain pending merge.

- **Chapter 23 — Boring:** [card and explanation](../etb-live/chapter23.html#aph-learning23-boring). Source: Edwin G. Boring, “Intelligence as the Tests Test It,” *The New Republic* 36 (1923), 35–37, p. 35 ([original essay, reproduced by Brock University’s Mead Project](https://brocku.ca/MeadProject/sup/Boring_1923.html)). The selected words are a continuous excerpt, capitalized and punctuated as a standalone card. The source continues by allowing further scientific observation to extend the definition. Explain this as an operational starting point, with validity and the broader construct requiring evidence; do not turn it into a dismissal of psychometrics or adopt the essay’s outdated developmental claims. Placement: Concept 1, after the first paragraph; About the Aphorism after the later teacher-implication paragraphs. Hawking remains unchanged in Concept 4.
- **Chapter 25 — Boser and McDaniels:** [card and explanation](../etb-live/chapter25.html#aph-learning25-research-practice). Source: Ulrich Boser and Abel McDaniels, *Addressing the Gap Between Education Research and Practice: The Need for State Education Capacity Centers*, Center for American Progress, June 20, 2018, p. 1 ([original report, ERIC mirror](https://files.eric.ed.gov/fulltext/ED592773.pdf)). The selected line is the report’s exact opening sentence. Its argument concerns collaboration and practical capacity to use research; it is not a claim that research is useless or an endorsement here of every policy proposal in the report. Placement: end of Concept 1’s structural explanation; About the Aphorism after Concept 2’s broker-role note. Feynman remains unchanged in Concept 6.

Each chapter now has two selected cards and a matching two-line recap after its synthesis: Boring / Hawking in 23, Boser–McDaniels / Feynman in 25. This fills the two-card selection target for both chapters, without claiming a full chapter audit. Learning 26 still needs a companion to Palmer.

## Learning 23 approved placement — November 22, 2026

Benjamin approved Hawking's IQ-boasting remark for Chapter 23, after reviewing the exact wording and source. Use the shared Key aphorism card after the score-interpretation discussion, then a separate About the Aphorism explanation of the interview and the limits of the joke. Source: Deborah Solomon's December 12, 2004 *New York Times Magazine* interview ([original](https://www.nytimes.com/2004/12/12/magazine/12QUESTIONS.html); [contemporaneous excerpt used for verification](https://3quarksdaily.com/3quarksdaily/2004/12/questions_for_s.html)). The original NYT page was not directly accessible. The companion Econ PR records Chamberlin's Chapter 23 approval and the cross-book coverage. The first card is placed after Concept 4’s opening definition and measurement limits, outside the body-text container so it retains the shared typography. Its separate About the Aphorism accordion follows the “Holding the data honestly” note. [Learning #171](https://github.com/bpacini-alt/edcor-310-textbook/pull/171) includes source and regenerated HTML, pending merge; the companion [Econ #216](https://github.com/bpacini-alt/Econ-150-textbook/pull/216) refreshes cross-book coverage. The subsequent Boring approval above fills the second Learning 23 slot, and the matching pair recap is now included.

## Learning 25 placement pass — November 22, 2026

Benjamin approved Richard Feynman's “The first principle is that you must not fool yourself—and you are the easiest person to fool.” for Chapter 25's discussion of resistance to evidence. Source: [“Cargo Cult Science,” Caltech commencement address (1974)](https://calteches.library.caltech.edu/51/2/CargoCult.htm). The paired Econ placement PR records the cross-book selections. The card is placed after the Soft-Adjust explanation in Concept 6, with a separate source/context accordion after the following discussion. Source and generated HTML are included in [Learning #170](https://github.com/bpacini-alt/edcor-310-textbook/pull/170), pending merge. This was the chapter’s first card; the subsequent Boser–McDaniels addition in #171 fills its second slot and adds the matching pair recap. The existing Semmelweis anchor from merged #169 is preserved. The canonical [cross-book coverage tracker](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/APHORISM-COVERAGE-TRACKER.md) records the 20–26 status alongside [Econ #215](https://github.com/bpacini-alt/Econ-150-textbook/pull/215).

## Working rule

Aim for one or two well-fitting aphorisms per chapter, with three as the maximum. Count existing aphorisms first; do not force additions to meet a quota. Add one only when it:

- expresses an important idea in unusually compact language;
- remains accurate when separated from the surrounding explanation;
- gives students or teachers something useful to remember;
- does not merely repeat a heading, definition, or application paragraph.

When a good aphorism does not fit the current chapter, keep it here with a note about where it belongs rather than forcing it into the wrong unit.

## Placement and presentation

- Put each aphorism card inside the chapter prose, after students have encountered the idea it condenses. Do not place one in a title card or at the beginning of a chapter before the relevant explanation.
- Use the live Chapter 11 card structure: a label, one aphorism line, and a short explanatory subtext. For this placement pass, use **Key aphorism** as the label.
- Every card also has a collapsed **Learn more** toggle inside it, as its last child, in the format above ("One format for every card"): `<details class="etb-aphorism-more" id="aph-…-about" data-narrate="skip"><summary>Learn more</summary><div class="etb-aphorism-more-body"><ul><li><strong>Source: </strong>…</li><li><strong>Meaning: </strong>…</li><li><strong>Why it matters: </strong>…</li></ul></div></details>`.

## Current Chapter 11 aphorisms

1. **We build our understanding.** (Card replaced December 26, 2026; see above.)

   Constructivism’s central idea: learners actively build understanding as they connect and revise ideas.

2. **Your brain is associative; it thinks in examples, not definitions.**

   A compact way to express the role of prototypes and exemplars in category learning.

3. **To change a schema, roll out the red carpet. Then yank on it.**

   Learners need to articulate and temporarily stand on an existing idea before instruction can help that idea give way to a better one.

The chapter’s final recap now repeats these three ideas rather than introducing a longer list of aphorisms.

## Newly approved placements — November 9, 2026

These exact lines are approved for the current placement pass:

- **EDCOR 12:** “Students learn more than what we teach; they learn what we model.” This is an author-written teaching implication of Bandura's social learning theory, not a direct quotation.
- **EDCOR 24:** “We are all visual learners.” This is a short excerpt from Hattie and Yates (2014, p. 115). Its meaning is shared human capacity for visual and auditory learning, not fixed learning-style types or matched instruction.
- **EDCOR 26:** “We teach who we are.” This is Parker Palmer's wording from *The Courage to Teach* (1998), chapter 1, “The Heart of a Teacher.”

## Approved for Chapter 19 — November 15, 2026

Benjamin approved three for EDCOR 19, one over the usual two because each covers a different idea. None is a direct quotation; the third is adapted from Elder Renlund.

- **Concept 1:** “You are going to use behaviorism, so use it skillfully.” Replaces the draft's “You are always using behaviorism. The only question is whether you're using it on purpose.”
- **Concept 5, after Planned ignoring:** “Attention is a reward. Spend it on purpose.”
- **Ending thought, in its own card after the synthesis and again last in the recap:** “The goal isn't students who obey, but students who choose well.” Attributed as adapted from Elder Dale G. Renlund, “Choose You This Day” (October 2018): it condenses his point in the synthesis closing but is not his wording. Benjamin chose the card even though the recap repeats it right after.

All now labeled “Key aphorism” (November 15).

Unselected Chapter 19 candidates, **To Review**: “‘Sometimes’ is the strongest schedule there is.” (Concept 3), “Students learn the room before they learn the lesson.” (Concept 2), “Giving in at the peak teaches the peak.” (Concept 3), “Every reward system needs an exit plan.” (Concept 4), and “Every stubborn behavior is getting something. Find out what.” (Concept 6).

## To Review — November 9, 2026

These are pending decisions, not rejections. The EDCOR 15 line remains in the live chapter while it is under review.

- **EDCOR 15:** “Feeling seen is not the same as being measured.”
- Other unselected candidates from this aphorism harvest remain **To Review**, including EDCOR 9 “Nature via Nurture,” EDCOR 17 “The Water We Swim In,” and EDCOR 20 “The Fire, Not the Pail.” Earlier explicit yes/no decisions remain unchanged.

## Approved for Chapter 20 — November 15, 2026

Benjamin approved two for EDCOR 20, both labeled “Key aphorism” and listed together in the recap after the synthesis.

- **Concept 5, “First, do no harm”:** “First, do no (motivational) harm.” Replaces the draft's “You can't make a student care. You can stop making it harder for them to.” An About the Aphorism box explains that the phrase comes from the Hippocratic *Epidemics* (“to help, or at least to do no harm”), not the Oath, and why removing obstacles to motivation is the cheapest win.
- **Concept 5, after “Hand responsibility back as students grow”:** “The greatest sign of success for a teacher … is to be able to say, ‘The children are now working as if I did not exist.’” A direct quotation from Maria Montessori, *The Absorbent Mind* (1949), chapter 27 (Claremont translation).

Unselected Chapter 20 candidates, **To Review**: “Control leads to compliance; autonomy leads to engagement.” (Daniel Pink, *Drive*, 2009, p. 108; Concept 4), “Don't motivate students. Create the conditions where they motivate themselves.” (adapted from Edward Deci; Concept 1), “Teach it, don't preach it.” (title of Canning & Harackiewicz, 2015; Concept 5), “Interest often follows skill.” (Concept 2), and “Behaviorism builds the house. Intrinsic motivation makes students want to live in it.” (synthesis).

## Approved for Chapters 21 and 22 — November 19, 2026

Benjamin approved these with Mayleigh’s Chapter 21 revision (issue #141) and the Chapter 22 update, merged in pull request #150. Each is labeled “Key aphorism,” and each chapter lists its pair in the recap after the synthesis.

**EDCOR 21, Executive Function & ADHD**

- **Concept 1, after the development table:** “Kids do well if they can.” Ross Greene, *Lost at School* (2008), title of Chapter 2. It was To Review for catchiness; Benjamin chose it once it sat beside the chapter’s “can’t or won’t?” question. An About the Aphorism box says the book borrows Greene’s starting assumption, not his case for replacing rewards and consequences, because the chapter’s strongest evidence (point systems, the Daily Report Card) is behavioral.
- **Concept 4, after self-monitoring:** “Lend them your systems until they can run their own.” Original to the book, from Mayleigh’s draft. No About box (Benjamin cut it as thin).
- **Not a card:** “Can’t or won’t?” stays the chapter’s running question in the prose (hook, big picture, Concept 1, closing). Mayleigh’s card version, “Before you decide what to do, ask: can’t, or won’t?”, was not used.

**EDCOR 22, Attention, Memory & Cognitive Load**

- **Concept 4 opener:** “The brain is not designed for thinking. It’s designed to save you from having to think.” Daniel Willingham, *Why Don’t Students Like School?* (2009), exact book wording (his 2009 *American Educator* article title says “mind”). Replaces the old paraphrase “the brain, given the choice, prefers not to think hard,” followed by a short applying paragraph.
- **Concept 4, next:** “Memory is the residue of thought.” Willingham. The existing prose occurrence became the card, so the line is not repeated. An About the Aphorism box cites his *American Educator* column “What Will Improve a Student’s Memory?” (Winter 2008–2009) and notes the limit: retrieval, spacing, and prior knowledge also shape what lasts.
- **In the text only, not cards:**
  - “Practice until you are perfect and you will be perfect only briefly.” Willingham, “Practice Makes Perfect—But Only If You Practice beyond the Point of Perfection,” *American Educator*, Spring 2004 (source verified). It sits in the Spaced Practice section. Chapter 11’s spiral curriculum section was considered and declined; use the line in one chapter only.
  - “Feeling familiar isn’t the same as knowing it.” Benjamin’s idea, tightened from “Learning doesn’t feel like familiarity; it feels like work.” “Feels like work” was dropped because it can read as “harder is always better,” which conflicts with the chapter’s cognitive load section. It sits in Concept 4 after the rereading sentence.

Unselected Chapter 21 candidates, **To Review**: “A behavior is a clue, not a diagnosis.”, “Look for the missing skill before blaming the will.”, and “A student who can’t plan may need a plan, not another warning.” Benjamin likes “Nets are greater than poles” and “Routines eat willpower for breakfast” but wants them in other chapters. The Willingham deferral below (“Your brain avoids thinking…”) is now covered in Chapter 22 by Willingham’s exact line; keep the deferred wording only if another chapter needs a teacher-facing version.

## New candidate — December 10, 2026

> Culture eats pedagogy for breakfast.

This is Benjamin's original line; preserve it as his. He considers it a particularly strong aphorism. EDCOR 19 (Behaviorism) is a possible home, but placement is undecided and Benjamin wants to revisit it later.

## Deferred candidates

### Cognition / Willingham

> Your brain avoids thinking, so make the right decision once.
>
> For teachers: build it right the first time.

This was removed from Chapter 11. It fits better in the final cognition unit with Daniel Willingham, where it can be developed alongside cognitive effort, habits, fluency, and the value of well-designed defaults. The wording may need refinement before publication because “the brain avoids thinking” is memorable but broader than the evidence supports.

### Background knowledge

> What you already know decides what you can learn.

This was removed from Chapter 11. It belongs with the later treatment of background knowledge and prior knowledge, where the wording can be qualified: accurate and relevant knowledge supports learning, while incomplete or misleading knowledge can interfere. The aphorism is powerful, but “decides” may overstate the relationship.

## Review prompt

When adding or revising aphorisms, ask:

> If this sentence disappeared, would the chapter lose a useful mental handle—or only a nice-looking line?
