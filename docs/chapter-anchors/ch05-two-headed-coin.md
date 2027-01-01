# Chapter 5: The Two-Headed Coin (animated)

- **Book:** Joy of Learning (EDCOR 310)
- **Chapter:** 5, “Statistical Significance”
- **Anchor:** The Two-Headed Coin
- **Status:** Animated image with percentage p-values accepted by Benjamin on December 16, 2026. The Chapter 5 placement and blurb are proposed in the companion PR.
- **Core idea:** A p-value asks how surprising a result would be if nothing were going on. When a result would be very surprising under that assumption (the null hypothesis), we reject the assumption.
- **Chapter source:** `etb-live/chapter5.html`, Concepts 1 and 3 (Hypothesis Testing; P-Values and Statistical Significance), reviewed on Learning main `845f229`.
- **Placement:** Opening image after the title card and before the jury hook, like the animated Rubik's Cube in Chapter 22 (still frame for reduced motion, play control if the file is large).

## How the scene maps to the idea

| What students see | What it stands for |
| --- | --- |
| A person flipping a coin they assume is fair | The null hypothesis: “nothing is going on” |
| The chalkboard tally of heads, with the chance of each streak | The p-value shrinking as the evidence piles up |
| A dashed chalk line at 1 in 20 | The .05 standard of evidence, set before the flips start |
| The streak crossing the line between flip 4 and flip 5 | The moment the result becomes “statistically significant” |
| The face growing more surprised | Our sense that the result is too unlikely to be chance |
| The coin turned over: heads on both sides | The null was false all along; rejecting it was right |

**Misconception to avoid:** The p-value is not “the chance the coin is fair.” It is the chance of a streak this long *if* the coin were fair. Keep the caption and any lettering consistent with that.

## Storyboard

A teacher or student stands at a classroom chalkboard, flipping a coin. The board has two columns: the flip number with an H, and the chance of that streak with a fair coin. A dashed horizontal chalk line labeled “1 in 20 (p = .05)” sits between rows 4 and 5.

| Frame | Board shows | Face |
| --- | --- | --- |
| 1 | Flip 1 · H · 1 in 2 | Relaxed, neutral |
| 2 | Flip 2 · H · 1 in 4 | Neutral |
| 3 | Flip 3 · H · 1 in 8 | One eyebrow up, curious |
| 4 | Flip 4 · H · 1 in 16 | Leaning in, puzzled |
| 5 | Flip 5 · H · 1 in 32 (now below the .05 line) | Clearly surprised |
| 6 | Flip 7 · H · 1 in 128 | Very surprised, wide eyes |
| 7 | Flip 10 · H · 1 in 1,024 | Jaw dropped |
| 8 (reveal) | Board unchanged | Turns the coin over; it has heads on both sides. A knowing laugh or “aha” |

Hold the last frame about twice as long as the others. A loop of about 8–10 seconds is plenty.

## Original production plan (completed with ChatGPT and ImageMagick)

Image generators garble numbers and drift between frames, so split the work:

1. **Base scene, board blank.** Generate one image of the person at the chalkboard with the coin, the board empty except for faint ruled rows.
2. **Six face edits.** Edit that same image six times, changing only the face (neutral, curious, puzzled, surprised, very surprised, jaw-dropped). Keep pose, clothes, lighting, and the board identical.
3. **Reveal.** One edit where the person holds the coin up and turns it so both sides show heads, with an amused, knowing expression.
4. **Hand off.** Put the files in `docs/chapter-anchors/drafts/` (not under `etb-live/`, so drafts never get published) with the names below (or attach them in a chat). Claude adds the chalk tally and the .05 line in a chalk-style hand, builds the GIF, makes the reduced-motion still, and opens the placement PR.

Suggested file names: `ch05-coin-base.png`, `ch05-coin-face-1.png` … `ch05-coin-face-6.png`, `ch05-coin-reveal.png`. Final assets: `ch05-two-headed-coin.gif` and `ch05-two-headed-coin-still.png`.

### Prompt for the base scene

> Use the warm, painterly realism of the Joy of Learning illustrations (the Slinky demonstration, the hallway routine, the elephant and rider): believable people, natural proportions, expressive faces, soft classroom light. Show a friendly young teacher standing beside a large green-black classroom chalkboard, mid coin-flip, a coin in the air above one hand. The chalkboard is empty except for faint horizontal ruled lines down the right two-thirds, leaving room for a written tally. The teacher faces three-quarters toward the viewer with a relaxed, neutral expression. Landscape, about 16:9. No text, numbers, logos, or brand names anywhere.

### Prompt for each face edit

> Edit this exact image. Change only the teacher's facial expression to: [curious, one eyebrow raised / puzzled, leaning slightly toward the coin / clearly surprised / very surprised, wide eyes / jaw dropped in disbelief]. Keep everything else identical: pose, hands, clothing, coin, chalkboard, lighting, and framing. No text.

### Prompt for the reveal

> Edit this exact image. The teacher now holds the coin up between thumb and finger toward the viewer, turning it so both faces are visible, and both faces show the same “heads” design (a simple profile portrait, not a real currency). The teacher has an amused, knowing smile. Keep the chalkboard, clothing, lighting, and framing identical. No text.

## Final assets and placement

The 1200 × 675 GIF has 13 frames and runs for 8.33 seconds on a loop. The chalkboard shows one-sided probabilities for a prespecified heads streak: 50%, 25%, 12.5%, 6.25%, 3.125%, 0.781%, and 0.098% at 1, 2, 3, 4, 5, 7, and 10 heads respectively. The 5% threshold falls between the fourth and fifth heads. The reduced-motion still is the final reveal frame. The text and exact numbers were composited over original generated character frames, rather than left to image generation.

The approved revision was saved as `ch05-two-headed-coin-preview.gif` (Library `libfile_ae468a795fc88191ab203ce4268e3f37`, version 1) and `ch05-two-headed-coin-still.png` (Library `libfile_32bca1aa01248191bce9c8860e828f03`, version 1). Repository copies retain those exact bytes under `etb-live/images/chapter-anchors/`, without the `-preview` suffix. Benjamin called the revised GIF excellent and asked for a blurb beside it in Chapter 5. The opening figure precedes the jury hook; its caption invites the student to watch the p-value fall without spoiling the reveal.

## December 17, 2026 revision

Benjamin approved two changes. The board's middle column now reads **Chance if fair** instead of "Odds if fair", because "1 in 2" is a probability, not odds. The new label is set in DejaVu Sans at the original size and color over board texture from the same frame, in all 13 frames and the still (script: `ch05-relabel-board.py`). The page now uses WebP files: `ch05-two-headed-coin.webp` (animated, 658 KB, frame timings unchanged) and `ch05-two-headed-coin-still.webp` (105 KB). The approved GIF and PNG stay in the repository as the archived originals.

## Unit 1 colored-pencil revision

The author approved using the current eight-frame colored-pencil animation (8.33 seconds) with its timed two-headed reveal. The board probabilities and 5% line are rendered separately from the pencil drawing.

**Follow-up:** After ten heads, have the teacher glance down and turn the coin slightly between her fingers. Keep the pose and hand scale natural, with the board held at 0.098% and the reverse face revealed only at the end. Preserve the existing animation until that revision is approved.

**Placement (December 27, 2026, PR #468):** The page uses `ch05-two-headed-coin-colored-pencil.webp` and, for reduced motion, `ch05-two-headed-coin-still-colored-pencil.webp`. Because the teacher doesn’t turn the coin yet, the caption now says “Keep watching to see both sides of the coin.” Revisit that line when the coin-turn motion is added.

**Coin turn (approved by Benjamin December 28, 2026, PR #474):** Claude animated the turn from the existing drawing, with no new generated art. After ten heads, the coin spins between her thumb and finger while a matching coin on the board turns from Side 1 to Side 2. The dashed 5% line now runs to its label, and the stray dash after it is gone. The loop is 23 frames and 10.95 seconds. The caption goes back to “Watch what happens when she turns the coin over.” Her face and pose don’t change; a glance down or a surprised look would need new drawings from an image generator. The colored-pencil GIF is the earlier version without the turn.

## Unit 1 soft clay revision (December 29, 2026)

- **Approval** — Benjamin approved staging this exact animation with the Chapter 2 soft clay opener in a draft PR.
- **Approved original** — [`ch05-two-headed-coin-soft-clay.gif`](../../etb-live/images/chapter-anchors/ch05-two-headed-coin-soft-clay.gif), 1200 × 675. SHA-256 `03b1ac50e385f1af3c762f55703be2ea18abc7ff48f9e899695c76b10a9afa91`.
- **Display and reduced motion** — The animated WebP preserves all 23 frames and their delays from the approved GIF, totaling 10.95 seconds. The final frame is the reduced-motion still.
- **Visual brief and production** — Rebuild the current scene as matte soft clay, with the teacher on the left and the broad chalkboard on the right. Generate a blank board and composite the exact existing column headings, tally, probabilities, and dashed cutoff. After ten heads, turn the small coin in the teacher's hand and the larger board coin together. Hold the final frame on both heads.
