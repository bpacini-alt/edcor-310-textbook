# Chapter 6: The Ten-Day Pill (animated)

- **Book:** Joy of Learning (EDCOR 310)
- **Chapter:** 6, “Practical Significance”
- **Anchor:** The Ten-Day Pill
- **Status:** Concept selected by Benjamin on December 16, 2026 (“erlotinib is perfect”), in place of the juice-press idea. He wants it animated. No image exists yet. Benjamin will generate the artwork with Gemini or ChatGPT; Claude assembles and places it.
- **Core idea:** A result can be real and still too small to be worth its cost. Statistical significance says an effect is probably real; practical significance asks whether it's big enough to matter.
- **Chapter source:** `etb-live/chapter6.html`, the opening hook and Concept 1, Statistical vs. Practical Significance (the paragraph beginning “Picture a cancer drug that lengthens patients’ lives … but only by a few days”) and its Key aphorism, “Real is not the same as important.” Reviewed on Learning main `845f229`.
- **Placement:** Opening image after the title card and before the verdict hook.

## The real case

Erlotinib (brand name Tarceva) added to gemcitabine for advanced pancreatic cancer, tested in the NCIC Clinical Trials Group PA.3 trial (569 patients). The FDA approved the combination in 2005.

- Median survival: **6.24 months** with erlotinib vs. **5.91 months** without, a gain of about **10 days**.
- Statistically significant: hazard ratio 0.82, **p = .038**. One-year survival was 23% vs. 17%.
- An informal 2007 estimate put the cost at about **$410,000 per year of life gained**. Side effects, especially rash and diarrhea, were more common with the drug.

Sources: Moore et al. (2007), [“Erlotinib plus gemcitabine compared with gemcitabine alone in patients with advanced pancreatic cancer”](https://pubmed.ncbi.nlm.nih.gov/17452677/), *Journal of Clinical Oncology*, 25(15), 1960–1966; the cost estimate comes from Miksad, Schnipper, and Goldstein (2007), [“Does a statistically significant survival benefit of erlotinib plus gemcitabine for advanced pancreatic cancer translate into clinical significance and value?”](https://doi.org/10.1200/JCO.2007.13.0401), *Journal of Clinical Oncology*, 25(28), 4506–4507, a letter whose title is this chapter’s question. The $410,000 figure is as reported by Faller and Burtness’s review in *Biologics: Targets and Therapy*, which cites that letter; the letter itself is paywalled and hasn’t been read directly; a benefit–risk analysis of the same trial is in the [*British Journal of Cancer* (2015)](https://www.nature.com/articles/bjc201555).

**Fairness note:** The average gain was small, but some patients did better (those who developed a rash lived noticeably longer). The anchor's point is that significance alone didn't settle whether the drug was worth it, not that the drug helped no one.

## How the scene maps to the idea

| What students see | What it stands for |
| --- | --- |
| A tiny pill bottle labeled “+10 days” | The effect size: real, but small |
| A gold starburst sticker on the bottle: “Statistically significant!” | The verdict that the effect is real, worn as a selling point |
| A receipt that keeps printing, across the counter, onto the floor, out the door | The cost |
| The customer's eyes following the receipt | The practical question: is it worth it? |

**Misconception to avoid:** “Significant” does not mean “big” or “worth it.” The sticker should look proud and official; the joke is that it's true and still beside the point.

The scene shows no illness and no patient in distress. It happens at an ordinary pharmacy counter.

## Storyboard

| Frame | What happens |
| --- | --- |
| 1 | Pharmacist slides a small bottle across the counter. The register has just started printing; a few inches of receipt. Customer looks pleased. |
| 2 | Receipt drapes over the edge of the counter. Customer glances at it. |
| 3 | Receipt piles on the floor. Customer's smile fades. |
| 4 | Receipt snakes across the floor toward the open door. Customer stares, bottle in hand. |
| 5 (hold) | Receipt runs out the door and out of sight. Customer looks from the receipt to the tiny bottle. |

Hold the last frame about twice as long as the others. A loop of about 8 seconds is plenty.

## Production plan (Gemini or ChatGPT)

1. **Base scene.** Generate frame 1.
2. **Four edits.** Edit that same image for frames 2–5, changing only the receipt's length and the customer's expression. Keep the pharmacist, counter, bottle, and lighting identical.
3. **Lettering.** The bottle label (“+10 days”) and the sticker (“Statistically significant!”) are author-requested lettering. If the generator garbles them, generate without lettering and Claude will add it cleanly.
4. **Hand off.** Put the files in `docs/chapter-anchors/drafts/` (not under `etb-live/`, so drafts never get published) (or attach them in a chat). Claude builds the GIF, makes the reduced-motion still, and opens the placement PR.

Suggested file names: `ch06-pill-frame-1.png` … `ch06-pill-frame-5.png`. Final assets: `ch06-ten-day-pill.gif` and `ch06-ten-day-pill-still.png`.

### Prompt for the base scene

> Use the warm, painterly realism of the Joy of Learning illustrations (the Slinky demonstration, the hallway routine, the elephant and rider): believable people, natural proportions, expressive faces, soft light. Show a clean, ordinary neighborhood pharmacy counter. A friendly pharmacist slides a very small amber pill bottle across the counter to a hopeful middle-aged customer. The bottle's white label reads “+10 days” and has a shiny gold starburst sticker reading “Statistically significant!” Beside the register, a paper receipt has just begun to print, only a few inches long. An open door is visible in the background. No illness, no hospital, no brand names or logos. Landscape, about 16:9.

### Prompt for each later frame

> Edit this exact image. Keep the pharmacist, customer, counter, bottle, lettering, lighting, and framing identical. Change only: [the receipt now drapes over the counter's edge and the customer glances at it / the receipt piles on the floor and the customer's smile fades / the receipt snakes across the floor toward the open door and the customer stares at it, bottle in hand / the receipt runs out the open door and out of sight, and the customer looks from the receipt to the tiny bottle].

## Draft caption (needs Benjamin's approval)

“The Ten-Day Pill: In 2005 a cancer drug was approved after a large trial found it really did extend life. The average gain was about ten days, at a cost later estimated at $410,000 per year of life. Real is not the same as important.”

## Open question for Benjamin

The chapter's Concept 1 paragraph describes a hypothetical drug (“Picture a cancer drug that lengthens patients’ lives in study after study, but only by a few days”). It could name erlotinib and use the real numbers so the image and text match. Not changed yet.
