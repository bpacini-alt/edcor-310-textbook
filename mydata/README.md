# My Data

Students keep their own progress. It is saved only in their browser, and the **My Data** panel on the Mastery Tracker page (`/tracker/#my-data`) lets them:

- **Export** one file (`Learning progress - Name 2026-12-19.json`) with a readable summary, the practice log, the saved progress, and a seal. They upload it to Canvas when an assignment asks for it.
- **Import** a file, for example on another device. For each chapter, whichever side has the more recent activity wins that chapter whole; the practice logs are combined. Students see the list of changes and select **Apply** before anything is saved.
- **Delete** this book's progress from the browser (reader settings stay).

Nothing is sent anywhere. The progress drawer in each chapter links here too.

## Files

`my-data.js` and `my-data.css` are identical in both textbook repositories and change in matching pull requests. Each book's build copies them into the published assets folder; never edit those copies. `frontmatter/frontmatter.py` puts the panel on the Mastery Tracker page.

## What counts as progress

Saved items whose names start with `etb:`, `textbook-reader-progress:`, `pp:` (except `pp:session`), or `joy-of-`. Reader settings, audio positions, and open or closed panels stay on each device. Each item belongs to a chapter by its name (`etb:…:<book>:<chapter>`, `textbook-reader-progress:<book>:<chapter>`, or a practice bank named `…ch<chapter>`); anything else is book-wide.

The practice log (`etb:log:<book>:v1`, written by `reader/chapter-mastery.js`) records each answer: time, chapter, concept, tier, question, right, first try, and kind (`p` practice, `q` Practice Quiz, `s` spiral review, `f` written self-check).

## The seal

The file's `seal` is a SHA-256 of everything else in the file (keys sorted) with a fixed salt. A file edited by hand shows as edited. Someone who reads the code could rebuild a seal; it only has to cost more than doing the practice. Exams are the real check.

Importing a file whose seal is broken (or that already says it includes an edited import) marks the browser's progress with `etb:edited-import:<book>`. Every later export carries `includesEditedImport`, so editing, importing, and re-exporting can't wash a file clean. **Delete** clears the mark along with everything else.

If the file format changes, raise `VERSION` and keep reading older versions.
