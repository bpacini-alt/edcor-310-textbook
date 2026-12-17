# Chapter 5: The Two-Headed Coin (animated)

- **Book:** Joy of Learning (EDCOR 310)
- **Chapter:** 5, “Statistical Significance”
- **Anchor:** The Two-Headed Coin
- **Status:** Concept selected by Benjamin on December 16, 2026. No image exists yet. Benjamin will generate the artwork with Gemini or ChatGPT. Claude adds the chalk tally and assembles the GIF.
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

## Production plan (Gemini or ChatGPT)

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

## Draft caption (needs Benjamin's approval)

“The Two-Headed Coin: With a fair coin, ten heads in a row happens about once in a thousand tries. When a result would be that surprising if nothing were going on, researchers reject the idea that nothing is going on.”
