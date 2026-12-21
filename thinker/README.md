# Key Thinker cards

A Key Thinker card introduces a person the first time a chapter leans on them: who they were, the one idea to remember them by, an honor, a few facts, the terms that come from them, and a "How to remember" sketch.

- `etb-thinker.css` and `etb-thinker.js` are the one place to style and animate the cards. Both textbook repositories carry identical copies; change them in matching pull requests. The build copies them into `site/assets/` and links them only on pages that have a card. Never edit those copies.
- `portraits/` holds the finished portraits (`<slug>.webp`). The build copies them to `site/assets/thinkers/`.
- Portraits are made in the Econ 150 repository with `thinker/sketch_portrait.py`, and their sources and credits are recorded in its `thinker/photo-credits.json`. Copy the finished `.webp` here.

Which thinkers get a card, and where, is decided in Econ 150's `docs/KEY-THINKER-PROGRAM.md`. A card is earned, never assigned: most chapters have none.

The card is split (Benjamin, December 15, 2026): the portrait, name, big idea, and "How to remember" sketch always show; the honor, facts, and term chips sit behind a **More about …** button (`<details class="etb-thinker-more">`). A line that must stay next to the praise, such as Hattie's weak spot, goes in an always-visible `etb-thinker-catch` line under the idea.

Writing a card: copy an existing one (Chapter 1 has Bloom). Place it right after the paragraph that introduces the person, inside that concept. Keep `data-narrate="skip"` on the `<aside>` so the Listen button and the reading time pass over it. Give each card's sketch its own `id`s (`pencil-<slug>`, `hatch-<slug>`) so two cards on one page don't share them. The design master is Econ 150's `docs/textbook-box-previews/key-thinker-box.html`.
