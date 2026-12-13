# Converting Learning Chapters 24–25 to the reader and mastery model

December 12, 2026 · Claude, at Benjamin's request · For the Christmas-break conversion

Everything that has to be *written* for these two chapters is here or already in the book. What's left is placing it in the page and switching the chapters on. Benjamin decided on December 12 that both chapters get a free-response self-check, so they can reach "Chapter mastered."

## 1. What's already done

| Piece | Chapter 24 | Chapter 25 |
|---|---|---|
| Practice bank (Tier 1 retrieval, Tier 2–3, Key Aphorisms) | Live (practice-engines #192) | Live (practice-engines #192) |
| Final reasoning task (free-response self-check) | Written; in this PR | Written; in this PR |
| Opening image | `/images/chapter-anchors/ch24-curb-cut-access.png`, already on the page | Semmelweis image, already on the page |
| Hook and Big Picture | In the chapter | In the chapter |
| Refuting prose for each callout below | Already in the chapter (locations below) | Already in the chapter (locations below) |

The final reasoning tasks live in `practice-engines/tools/learning_final_tasks.py` (keys 24 and 25) and are embedded like Chapters 1–2: locked until five understood readiness answers, with an early-open button. Chapter 24's task is "One Class, Many Differences." Chapter 25's is "The New Teacher and the Old Packet."

## 2. Retrieval Practice boxes: safe to remove

Both chapters meet the condition in the [retrieval and misconception standard](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/RETRIEVAL-AND-MISCONCEPTION-STANDARD.md): every concept's Tier 1 opens with typed recall and think first, then choose. Each box's prompt already has a parallel in the bank, so removing the boxes loses nothing.

| Box (first words) | Where it lives in the bank |
|---|---|
| **24.1** "A school puts UDL into practice by giving every student a choice of three formats…" | L24-C1-T3-03 (nine-format choice board) |
| **24.2** "A teacher is frustrated: 'I've explained this three times…'" | L24-C2-T3-01, L24-C2-T3-02 |
| **24.2** "A fourth grader finishes her math practice in five minutes…" | L24-C2-T3-06 |
| **24.3** "You're the special education teacher at an IEP meeting…" | L24-C3-T3-01 (parallel: "visual learner: videos") |
| **24.3** "Your principal announces that every lesson plan must list which of Gardner's intelligences…" | L24-C3-T2-05 |
| **24.4** "Why is interest described as the individual difference a classroom teacher can most directly work with?" | L24-C4-TH-01, L24-C4-T2-05, L24-C4 recall |
| **24.5** "A student with a documented disability has a 504 plan…" | L24-C5-T3-01 |
| **24.5** "An eighth grader has an IEP for a specific learning disability in written expression…" | L24-C5-T3-02 (parallel: math disability, award-winning poems) |
| **25.1** "Using this concept, explain two reasons good evidence can fail…" | L25-C1-T2-04, L25-C1-T3-04, L25-C1-T3-15 |
| **25.2** "Using Posner's conditions for conceptual change, explain why Semmelweis's evidence failed…" | L25-C2-T2-04, L25-C2-T2-05, L25-C2-T3-04 |
| **25.3** "What specific mistake does a teacher make who treats everything as settled?" | L25-C3-T2-03, L25-C3-T2-04, L25-C3-T3-01 |
| **25.4** "Describe the soft-adjust and explain why it's the most dangerous…" | L25-C4-T2-03, L25-C4-T2-04, L25-C4-T3-01 |
| **25.5** "What four things help teachers keep research-based practices over a career?" | L25-C5-RC-08, L25-C5-T3-08 |
| **25.5** "You're in your first year teaching seventh-grade science…" | L25-C4-T3-02, and the Chapter 25 final task |
| **25.6** "Using at least three of the six career paths…" | L25-C6-T3-03 |
| **25.6** "You're a new elementary principal. A vendor gives an impressive presentation…" | L25-C6-T3-01 |

The "explain it in your own words" part of these boxes isn't in the bank, because explain-then-check is on hold (December 11). The final reasoning task carries that job for now.

## 3. Misconception callouts

At most one per concept, and only where students really hold the mistake. In every case the chapter's prose already names and refutes it, so the callout goes **right after** the paragraph listed. About 30–40 words each, labels exactly as below. Wording is a draft for Benjamin and Mayleigh.

**Tier 1 practice** for each one is a sort (tap the mistake isn't in the engine yet, and the standard allows the sort until it is). **Tier 2** is the listed item set.

### Chapter 24

**24.1 · After "UDL and cognitive load"**
- **Common mistake:** "UDL means giving every student lots of choices."
- **Fact:** UDL removes barriers that aren't the goal. A choice that removes nothing just adds load.
- **Rule of thumb:** Name the goal first. Keep an option only if it clears something in the way. (Ties to Chapter 22: extraneous load.)
- **Practice this:** the "Does the change keep the goal?" sort (third bin); L24-C1-T2-12, L24-C1-T3-03, L24-C1-T3-12

**24.2 · After "How strong is the evidence, and which stage gets skipped?"**
- **Common mistake:** "They can do it correctly, so they're ready to move on."
- **Fact:** Accurate isn't automatic. A skill that never gets fluent keeps eating working memory every time it's used.
- **Rule of thumb:** Correct but slow? Practice before you move on.
- **Practice this:** the stage sort (Fluency cards); L24-C2-T2-04, L24-C2-T3-02, L24-C2-T3-05

**24.3 · After the "Learning Styles" paragraph that ends "preferring something isn't the same as learning better from it"**
- **Common mistake:** "I'm a visual learner, so I learn best from pictures."
- **Fact:** Matching teaching to a learning style has been tested many times. It doesn't improve learning.
- **Rule of thumb:** Match the method to the content, not the student: maps for geography, sound for pronunciation, for everyone.
- **Practice this:** the "Supported by the evidence, or not?" sort; L24-C3-T2-01, L24-C3-T2-10, L24-C3-T3-07
- **Note:** this concept already has the "We are all visual learners" aphorism box. If the two feel redundant side by side, keep the callout and move it down to "Where It Hides."

**24.4** · No callout. Over-personalizing isn't a mistake students commonly hold, so the bank's wrong-answer feedback covers it.

**24.5 · After the English Learners paragraph that ends "it calls for teaching, not lowered expectations"**
- **Common mistake:** "English learners need special education."
- **Fact:** Learning English is not a disability. English learner services are their own legal support.
- **Rule of thumb:** Build the language and keep the thinking high. Before any referral, look at the home language and progress over time.
- **Practice this:** the "Which kind of support is it?" sort; L24-C5-T2-03, L24-C5-T2-08, L24-C5-T3-03, L24-C5-T3-10

### Chapter 25

**25.1 · After the paragraph ending "almost no one is paid to close it"**
- **Common mistake:** "The gap exists because teachers don't read the research."
- **Fact:** Good evidence stalls even when no one acts in bad faith. The system rarely rewards translating it.
- **Rule of thumb:** Pair a finding with the time, skill, and support to use it.
- **Practice this:** the causes sort ("Not a cause the chapter gives"); L25-C1-T2-09, L25-C1-T3-04

**25.2 · After "Sharing evidence is a skill" and its four skills**
- **Common mistake:** "If the evidence is strong enough, people will change."
- **Fact:** Semmelweis had strong evidence and still lost for twenty years. Changing minds takes skill.
- **Rule of thumb:** Start with a problem they feel, explain why it works, show it working, and leave their dignity intact.
- **Practice this:** the four-conditions sort; L25-C2-T2-12, L25-C2-T3-12, L25-C2-T3-16

**25.3 · After the "What 'settled' means, and what it doesn't" box**
- **Common mistake:** "Evidence-based means it works for every student."
- **Fact:** Settled means we know enough to act and the bar to drop it is high. It doesn't mean it works everywhere.
- **Rule of thumb:** Ask what kind of question it is, then match your confidence to the evidence. (Ties to Chapter 3: positive and normative claims.)
- **Practice this:** the "How sure should a teacher be?" sort (third bin); L25-C3-T2-02, L25-C3-T3-03, L25-C3-T3-07

**25.4 · After the soft-adjust paragraph about the 26 science teachers**
- **Common mistake:** "I stopped saying 'learning styles,' so I've changed."
- **Fact:** New words aren't new practice. Changing only the label is the soft-adjust.
- **Rule of thumb:** Ask whether the evidence changed what you do, not just how you talk.
- **Practice this:** the failure-mode sort (soft-adjust vs. real change); L25-C4-T2-03, L25-C4-T3-01, L25-C4-T3-10

**25.5 and 25.6** · No callouts. Neither concept centers on a mistake students commonly bring.

## 4. Switching the chapters to the reader and mastery model

1. `build/build_site.py`: add `24: "edcor-310-ch24", 25: "edcor-310-ch25"` to `MASTERY_BANKS`, and both pages to `READER_PILOT` with their previous and next pages.
2. `reader/chapter-mastery.js`: add `'learning:24'` and `'learning:25'` with their banks. The shared file is identical in both repositories, so change it in matching pull requests. Chapter 25's spiral review then draws from Chapter 24 automatically.
3. **Canvas links:** the Week 12 Quiz (Chapters 23–24) and Week 13 Quiz (Chapters 25–26) links are needed for the `canvas` entries. Chapter 23 has no practice yet, so Chapter 24's prep note should say Week 12 also covers Chapter 23.
4. Apply the reader markup (opening image card, fade-to-black hook, Big Picture alone), following Learning Chapter 2's page.
5. Remove the Retrieval Practice boxes (section 2) and add the callouts (section 3) in the same pull request. Use the shared callout stylesheet from the Chapter 1 pilot.
6. Rebuild; run `reading_time.py --check`, `search_index.py --check`, and `title_case_headings.py --check`; and record the conversion in the master tracker's retrieval-and-misconception table.

## 5. Decisions for Benjamin

- **Callout wording,** above. Mayleigh co-wrote Chapter 25 and may want to see its four.
- **24.3:** keep both the aphorism box and the callout, or move the callout down to "Where It Hides."
