# EDCOR 310: The Science of Learning

Source files for the EDCOR 310 open textbook by Benjamin Pacini.

The [shared textbook chapter quality tracker](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/TEXTBOOK-CHAPTER-QUALITY-TRACKER.md) owns chapter-level status for both EDCOR 310 and Econ 150, including component checks, quality ratings, Precise Practice, reading-level review, and human sign-off. The [Chapter Quality Manual](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/CHAPTER-QUALITY-PASS.md) is canonical for whole-chapter review. This repo’s [teaching-strategy tracker](docs/TEACHING-STRATEGY-TRACKER.md) keeps strategy candidates and evidence; chapter completion is reported in the shared tracker.

## Building the website

The live site is the `site/` folder, served by Cloudflare at learning.benjaminpacini.com.
The home page, table of contents, and published chapter pages are generated from the chapter snapshot in `etb-live/`. The build also installs the shared device-voice audio player from `audio/player/`:

    python3 build/build_site.py

Run it after any change to chapter titles, subtitles, unit pages, chapter content, or book order, and commit the updated `site/` files.

## Unit 1 illustrations

See the [Unit 1 colored-pencil standard](docs/UNIT-1-COLORED-PENCIL.md) for art direction and chapter examples.

## Research videos and book side quests

See [docs/RESEARCH-VIDEO-WORKFLOW.md](docs/RESEARCH-VIDEO-WORKFLOW.md) for the standard workflow for YouTube show notes, evidence calibration, and in-chapter Research Side-Quest boxes.
