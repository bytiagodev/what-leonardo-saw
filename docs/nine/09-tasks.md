# 09. Tasks

The build in order. One task is one sitting of work and ends in a commit. Do them in order: later tasks depend on earlier ones. Each has a test. If the test does not pass, the task is not done, and the report to Tiago says so.

Tiago's instruction that shaped this list: plan before building, build in working phases, and never report something as done after looking only at the first screen.

## Before any task

1. Read `README.md`, `01-concept.md`, `11-pitfalls.md` in this folder, and `CLAUDE.md`.
2. `npm install`. If `originals/` is empty: `npm run images`, then `npm run sheets`, then `npm run writing`.
3. `node scripts/research/richter.mjs fetch`.
4. `npm run dev` and read the existing site from the first screen to the last. You are replacing its structure and keeping its text.
5. Work on a new branch from `build/step-1`. Commit after each task. No attribution lines in commits.

## Stage A: foundations

### Task 1. Find the pointer bug

Tiago: "the mouse disappears often in the pages."

- Reproduce it in the existing site with a real mouse, on Windows, in Chrome and in Edge. Move slowly over every sheet, the canvas in chapter 6, and the text.
- Find the cause by removing suspects one at a time: `mix-blend-mode` on large layers, the full-width canvas, `will-change`.
- Write the cause and the fix into `11-pitfalls.md`.
- **Done when:** the cause is named, or, if it cannot be reproduced after an honest hour, that is written down with what was tried, and the question is put to Tiago: which page, which browser. Do not skip this silently.

### Task 2. One document, new order

- Reorder `src/content/index.js` to the order in `02-story.md`. Add `after.js` as an empty chapter.
- Replace the per-chapter pages with one book rendered at `/` and at each chapter address (`04-interface.md`, "One document"). Keep `/sources` and `/sheet/<id>` working.
- Hinge leaves and chapter marks as plain styled text for now.
- Update `export-script.mjs` so `docs/script.md` follows the new order.
- **Done when:** every address opens the same book at the right chapter with no visible jump; scrolling from the top reaches the end of chapter VI through every chapter in the new order; reload keeps the place; `npm run build` passes; with JavaScript off the whole book reads in order.

### Task 3. Scenes and moments in the content

- Convert `src/content/*.js` from blocks to scenes and moments (`05-engine-stage.md`, "Data"), using only the existing text. Follow the "Keep" rows in `08-chapters/`. No new prose yet. Views are `'whole'` everywhere for now.
- Render each scene as a sticky stage with its moments beneath. No camera, no marks.
- **Done when:** every sheet pins while its text passes under it and releases at the end of its scene, at 390, 768, 1024, 1440 and 1920 wide; no text shows through any stage; `docs/script.md` regenerates and contains every sentence the third script had, in the new order (compare word counts).

### Task 4. Paper

- Fix the tile repeat (`03-design.md`, "Paper"). Match the tone of each tile to the lower edge of its scan.
- Build the dissolve under the stage and test it on the three darkest and the two blue sheets.
- **Done when:** a bare text leaf at 1920 wide, shrunk to 25%, shows no repeat for any paper; a screenshot of each stage's lower edge shows no band; no flat colour touches a scan anywhere.

## Stage B: guided looking

### Task 5. The camera

- Write `viewFor` as a pure function with unit tests. Add the reading-line logic and the transition.
- Build the three image widths per sheet. Add the development assertion for the 1.5 cap.
- Convert the third version's marks to original pixels and check each on a grid (`07-sheets.md` lists them as "converted").
- Wire chapter I only: the armoured vehicle and the diving gear, with real rectangles measured on grids.
- **Done when:** `05-engine-stage.md`, "Done when", for those two scenes, at 1440 by 900 and 390 by 844. Send Tiago a contact sheet of every moment of the two scenes. This is the first checkpoint: stop for his view before measuring the other sheets.

### Task 6. Chalk marks

- The mark layer, the ring generator, draw-on and removal, `keep`.
- **Done when:** on the two scenes from task 5 every mark lands round the thing the text names, at both widths; fast scrolling up and down leaves no mark stuck; marks are steady at every zoom (constant stroke width).

### Task 7. Measure every sheet

- For every sheet in `07-sheets.md`, measure the "to measure" items on grids and write the moments' rectangles and marks for all chapters.
- Add the three unused scans if they pass the checks in `07-sheets.md`.
- **Done when:** a contact sheet per chapter, one frame per moment, at both widths, has been looked at frame by frame, and no frame shows the wrong place, a cut-off subject, or a scan above the cap.

## Stage C: the sheet draws itself

### Task 8. Blank paper

- The ink mask and pyramid inpainting (`06-engine-drawing.md`, build steps 1 and 2), as `scripts/build-blank.mjs`, run by `npm run sheets` or its own command.
- Start with `water-sheet`, `armoured-vehicle`, `vitruvian-man`. Then all drawing sheets. Record each sheet's method in `data/sheets.json`.
- **Done when:** for each sheet, the blank at stage size passes the guess test (the drawing cannot be made out), or the sheet is on `tile` and passes, or it is on `none`. `water-sheet` must pass on `inpaint` or `tile`. Send Tiago the blank and the full of the three first sheets side by side as one image. Second checkpoint.

### Task 9. Order maps

- Build step 3. Write the `draw` regions for each sheet.
- **Done when:** stills at 25%, 50% and 75% for each sheet look like a drawing in progress (`06-engine-drawing.md`, "Done when").

### Task 10. The player

- `src/scripts/draw.js`, the triggers, once-per-visit, skip-on-move, reduced motion, the no-WebGL path, `?draw=`.
- Move chapter VI's written page onto the same player. Remove `Writing.astro`'s controls.
- **Done when:** watched live in a visible browser from a cold load on a throttled connection, every drawing sheet goes from blank to drawn with no flash of the finished sheet and no stall; with WebGL off every sheet is simply there; a performance recording of the opening shows no long frames.

### Task 11. The opening

- Build `08-chapters/0-opening.md` in full, including the timed first screen and the first mirror block.
- **Done when:** that file's "Done when". Third checkpoint: Tiago sees the opening running, not a screenshot.

## Stage D: the interface

### Task 12. The rail, the year line, the keyboard

- `04-interface.md`: rail on desktop, corner mark and contents leaf on phones, the year line, all keys, address updates, the reading mark.
- **Done when:** the whole book can be read with the keyboard alone and with one thumb alone; from any moment any chapter is two actions away; back, reload and a pasted link return to the same moment; the pointer is visible everywhere.

### Task 13. A hand on the sheet

- Whole-sheet view. Mirror blocks, for every block of handwriting that has a checked translation. Deep passages as `<details>`.
- **Done when:** whole-sheet view opens and returns to the same moment and view on every sheet, with drag, wheel and pinch, never above the cap; every mirror block turns in place and shows its English; every deep passage opens without moving the reader's place on the page.

## Stage E: the content

Do these one chapter per task, in reading order. For each: do the "Research" rows first, then write the "New" rows, then add the deep passages, then audit.

### Tasks 14 to 20. Chapters I to VI and the epilogue

One task each: `1-inventions.md`, `2-unnoticed.md`, `3-unfinished.md`, `4-advanced.md`, `5-best-and-worst.md`, `6-his-words.md`, `7-after.md`.

For each chapter:

1. Open every source named in a "Research" row. If the fact is not there, cut the moment.
2. Write the new moments. Put a source key on every factual sentence in `sources-by-page.js`.
3. Pull every quotation and deep passage with `richter.mjs clean`, compare with `show`, check by eye.
4. **Audit:** read the chapter as text in `docs/script.md`. For every sentence ask: which opened page says this? Any sentence with no answer is cut or reworded. Any sentence that says what he felt or intended, and is not his, is cut. Search for em dashes.
5. Check the verdict's numbers against the scenes.
6. Look at the whole chapter at 390 and 1440, every moment.

- **Done when:** the chapter file's own "Done when", plus the audit above, plus `npm run links`.

### Task 21. The about page, credits, sources

- `/about` as in `7-after.md`. `npm run credits`. The sources page regrouped in the new order, with the new sources.
- **Done when:** every image on the site is in `CREDITS.md` with institution and licence tag; every source key used in the content appears on the sources page; no link is broken.

## Stage F: finish

### Task 22. The whole thing, five widths

- Read the site from first screen to last at 390, 768, 1024, 1440 and 1920, in a visible browser, with a real mouse and keyboard. Then with reduced motion. Then with JavaScript off.
- Fix what is found. Repeat until a full pass finds nothing.
- **Done when:** one complete pass at each width with no fault found.

### Task 23. Speed

- Opening: blank paper on screen within 1.5 seconds on a fast 3G profile; nothing shifts after it appears.
- No image file larger than it needs to be for the largest view that uses it.
- Fonts preloaded, two files only.
- **Done when:** a Lighthouse run on `/` scores at least 90 for performance on mobile, and scrolling a whole chapter shows no dropped frames in a performance recording on a mid-range laptop.

### Task 24. Score it

- Go through `10-rubric.md` line by line, with the site open. Write the score for each of the six parts, with the lines that failed.
- **Done when:** the scores are written into `docs/plan.md` honestly. If any part is under 8, list what would raise it and do that before asking Tiago to look.

### Task 25. Hand over

- Update `docs/plan.md` (state of the build) and the "Current status" and question order in `CLAUDE.md`.
- Send Tiago: the address to open, the scores, what is not done, and the open decisions (below).
- **Done when:** Tiago has everything he needs to judge it without asking a question.

## Decisions that are Tiago's

Collect these and put them to him at the checkpoints. Do not block on them: build the recommended option.

| Decision | Recommended | Alternative |
| --- | --- | --- |
| Typeface | IM Fell Double Pica | EB Garamond. Show one screen in each |
| The last line, "Something was." | Decided 24 November 2026: cut. End on the phrase alone | |
| The dissolve under the stage | Keep if it passes the band test | A clean cut at the sheet's own lower edge |
| Order of chapters | Life order, as here | The original order |
| His name and link on the about page | Ask him for the wording | |
| Deployment | Not decided anywhere | |

## If you run short

Cut in this order, and say what was cut:

1. The reverse drawing at the very end.
2. The year line.
3. The reading mark.
4. Mirror blocks, except on the opening and the Vitruvian page.
5. Self-drawing on sheets that needed the `tile` fallback.

Never cut: the camera, the marks, the rail, the new answers, the hinges, the Giacomo story, the epilogue, the audit.
