# Dimmi: build plan

Written 10 November 2026. Tiago's instruction: plan everything, build it, commit in working phases, report when done. The site is defined in `docs/script.md` (second version). This file is the order of work and its status.

## What "done" means for a page

- Every block the script lists for that page is on it.
- Seen top to bottom at 390, 1024, 1440 and 1920 wide (`node scripts/shoot.mjs`), not just the first screen.
- Every interaction clicked through to its end state, and usable by keyboard.
- Readable with JavaScript off.
- No source links in the body. No text of ours on top of his writing. No flat colour beside a scan. No visible repeat in the paper.

## Phases

Each phase ends with a working site and a commit.

1. **The system.** Paper tile that shows no pattern at any width. The four leaves (sheet, split, text, plate) as components. Type scale, chalk elements, the top line and the foot. `npm run sheets` cuts every window and passage.
2. **The opening.**
3. **Chapter 2**, the ledger.
4. **Chapter 4**, the unnoticed and the prophecies.
5. **Chapter 1**, the heart and the Flood.
6. **Chapter 3**, the ranking.
7. **Chapter 5**, his life down the page. Dark.
8. **Chapter 6**, reading over his shoulder.
9. **Sources, whole-sheet views, link check.**
10. **Final pass:** every page at four widths, credits, `CLAUDE.md` brought up to date.

## Status

- Phase 1, the system: done.
- Phase 2, the opening: done.
- Phase 3, chapter 2: done. Bets clicked through in the browser; score, focus and states verified.
- Phase 4, chapter 4: done.
- Phase 5, chapter 1: done.
- Phase 6, chapter 3: done. Ranking and comparison clicked through.
- Phase 7, chapter 5: done.
- Phase 8, chapter 6: done for the Vitruvian page (Richter 343, copied from the Gutenberg text). The water sheet is not built.
- Phase 9, sources and whole-sheet views: in progress.

## Decisions made while building

Recorded here so they can be overruled.

- **Typeface:** IM Fell Double Pica, served from the site. It is 17th-century English, not his world, but its inked, uneven letterforms sit on the scans better than any clean revival, and it is the face on the page Tiago liked.
- **No split leaves.** A drawing fading sideways into a field of paper read as gradient and blur. Crowded sheets use a strip leaf instead: our words on the sheet's paper, then the drawing edge to edge beneath them. Nothing ever sits beside a drawing.
- **Where two papers meet** the upper one fades into the lower over a short distance (at most 90 px).
- **Paper tone** is the colour of the emptiest patch of each sheet, not the median of the whole view, so his ink does not darken the paper around a crowded sheet.
