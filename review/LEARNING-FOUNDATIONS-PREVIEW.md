# Learning conceptual foundations: browser preview

Status: preview delivery for Benjamin, November 29, 2026.

- **Location:** standalone `/learning-foundations-demo.html`, outside the chapter contents and navigation.
- **Change:** serve the existing practice pilot as a web page so it can be reviewed in Cloud Browser without downloading a ZIP.
- **Reason:** Cloud Browser opens HTTP/HTTPS pages; local files are not supported.
- **Content source:** practice-engines PR #134, commit `ebe5faabec2829293a6cbc1a4eb0ede85e96b923`, `previews/learning-foundations/index.html`. That repository remains the editable source.
- **Before:** review requires extracting a ZIP and opening an HTML file locally.
- **After:** the same eight example sets, 32 fresh yes/no cases and sixteen misconception clarifiers load from a direct preview link.
- **Words:** no new textbook prose; this is a copy of the existing pilot with a noindex/nofollow meta tag.
- **Build:** add the page to the existing standalone demo copy list, run `python3 build/build_site.py`, and commit its generated `site/` copy.
- **Approval boundary:** this review page does not add practice panels to Chapter 19 or change Canvas. It remains an interaction/content pilot.
- **Review check:** open the deployed page, complete a rule judgment and a fresh case, then switch to Clarify the distinction and check an answer. Feedback and Next must work in both formats.
- **Direct preview:** [https://preview-learning-foundations-cloud-20261129-science-of-learning.bpacini.workers.dev/learning-foundations-demo](https://preview-learning-foundations-cloud-20261129-science-of-learning.bpacini.workers.dev/learning-foundations-demo).

To refresh this snapshot, rebuild the canonical pilot in practice-engines, copy the generated HTML to `etb-live/learning-foundations-demo.html`, add the noindex/nofollow meta tag, and rebuild this book. Do not maintain another renderer here.

## Validation

- `python3 build/build_site.py`: passed (4 units, 26 chapters, 2 supplements; aphorism check clean).
- The source and generated demo HTML match byte for byte. Removing only the noindex/nofollow meta tag reproduces the canonical pilot snapshot exactly.
- The build changed only its standalone-demo copy list and added the new source/generated page.

## Deployed browser check

The Cloudflare build for `50c219751d1fce9d1ccc5ce7a2645e434bccb199` completed successfully. Opened the direct preview in Cloud Browser and verified a rule judgment, a fresh yes/no case, switching styles, clarifier scoring, explanatory feedback, and manual Next. The live tab was retained for Benjamin to use.

## November 29 guided/staged revision

The revised page starts in **Tier 1: Learn the concept**, with sixteen explicitly guided misconception questions. **Tier 2: Reason with the concept** starts with eight staged yes/no sets: reveal a pair, eliminate rules contradicted by the evidence so far, reveal the next pair, then classify fresh cases. Both original activities remain in the Tier 2 practice-style menu for comparison.

The new inference mode retains still-plausible rules, explains premature elimination, supports a valid no-new-elimination decision, and hides future cases until revealed. The four evidence categories have been recorded in the canonical design documentation for later work.

Focused desktop/phone checks cover all new items and inference stages, with original comparison-mode regression checks retained. This snapshot still changes no chapter content or Canvas bank.
