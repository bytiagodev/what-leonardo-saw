# Dimmi: build plan

Approved by Tiago on 10 November 2026. The visual direction is "the sheet is the page" (see `CLAUDE.md`). Each phase ends with a usable page and a commit.

## Phases

1. **Foundations.** One reusable sheet piece: the scan, its paper grain, and chalk notes and marks placed in the sheet's own coordinates so they stay put at any screen size. Fonts served from the site. Sheet crops and paper tiles made by `npm run sheets`.
2. **Chapter 2, working.** The full ledger: bet, verdict, "did anyone learn it", six circles, end state. Works by keyboard and tap, on a phone, with reduced motion, and reads as plain text without JavaScript. **Tiago reviews this before anything else is built.**
3. **Opening and sources.** The six questions written on the sheet that carries *Dimmi* in his own hand, and the sources page with image credits.
4. **The painting question.** One design test on chapter 5 (unfinished works) for how painted colour enters and whether that chapter goes dark. **Tiago decides before it is rolled out.**
5. **The other chapters, one at a time:** 1, 3, 4, 5, then 6, which uses the ink-reveal engine from the old prototype.
6. **Finish.** Check the 48 source links, image weight and loading speed, credits on every page, then deploy.

## Decisions inside the plan

- **Typeface.** IM Fell is a stand-in. Settle it during phase 2 with two or three candidates shown on the real ledger page.
- **Placing the notes.** Every sheet needs its notes positioned by hand for each state. That is why chapter 2 goes first.
- **Small scans.** The Codex Leicester page for chapter 1 is 558 x 749. It may need a better file, as the aerial screw did.
- **Web images in git.** `originals/` stays out of git. The web-sized crops and paper tiles in `public/sheets/` are committed, because they are what the site ships.

## Status

- Phase 1: done on 10 November 2026. `/inventions` shows the armoured vehicle sheet at the moment of the bet, on desktop and phone. Nothing is clickable yet.
- Phase 2: next.

## Notes from phase 1

- On chapter 2 the ledger sheet sits directly under the question and answer, and the written evidence follows it. The script orders a chapter as answer, evidence, then the thing to do. Tiago to confirm at the phase 2 review.
- The paper tile is scattered, not mirrored: mirror-tiling the grain showed as a faint damask pattern.
