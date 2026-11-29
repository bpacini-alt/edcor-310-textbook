# Learning conceptual foundations: browser preview

Status: preview delivery for Benjamin, November 29, 2026.

- **Location:** standalone `/learning-foundations-demo.html`, outside the chapter contents and navigation.
- **Change:** serve the existing practice pilot as a web page so it can be reviewed in Cloud Browser without downloading a ZIP.
- **Reason:** Cloud Browser opens HTTP/HTTPS pages; local files are not supported.
- **Content source:** practice-engines PR #134, commit `847a2c0a35fd65d9d31b370aea24cd4b5cc09e80`, `previews/learning-foundations/index.html`. That repository remains the editable source.
- **Before:** review requires extracting a ZIP and opening an HTML file locally.
- **After:** the same eight example sets, 32 fresh yes/no cases and sixteen misconception clarifiers load from a direct preview link.
- **Words:** no new textbook prose; this is a copy of the existing pilot with a noindex/nofollow meta tag.
- **Build:** add the page to the existing standalone demo copy list, run `python3 build/build_site.py`, and commit its generated `site/` copy.
- **Approval boundary:** this review page does not add practice panels to Chapter 19 or change Canvas. It remains an interaction/content pilot.
- **Review check:** open the deployed page, complete a rule judgment and a fresh case, then switch to Clarify the distinction and check an answer. Feedback and Next must work in both formats.
- **Direct preview:** use this pull request's Cloudflare deployment origin followed by `/learning-foundations-demo.html`; the final response will include the verified URL.

To refresh this snapshot, rebuild the canonical pilot in practice-engines, copy the generated HTML to `etb-live/learning-foundations-demo.html`, add the noindex/nofollow meta tag, and rebuild this book. Do not maintain another renderer here.

## Validation

- `python3 build/build_site.py`: passed (4 units, 26 chapters, 2 supplements; aphorism check clean).
- The source and generated demo HTML match byte for byte. Removing only the noindex/nofollow meta tag reproduces the canonical pilot snapshot exactly.
- The build changed only its standalone-demo copy list and added the new source/generated page.
