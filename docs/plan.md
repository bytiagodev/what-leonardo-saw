# Dimmi: state of the build

**13 November 2026: this version was scored 3 out of 10 and is being rebuilt.** The brief for the rebuild, approved by Tiago, is in `docs/nine/`. Start at `docs/nine/README.md`. Nothing in `docs/nine/` has been built yet. What follows describes the third version, which is the starting point.

Updated 11 November 2026. The site is defined by its own text in `src/content/`, which `npm run script` writes out as `docs/script.md`.

## What exists

- **The opening** (`/`): a sheet of his as the hero, with the title and the phrase in its open paper; what that sheet shows and says; who he was; the six questions, each above its own drawing.
- **Six chapters,** each an essay in one reading column with drawings between the paragraphs: `/advanced`, `/inventions`, `/best-and-worst`, `/unnoticed`, `/unfinished`, `/his-words`.
- **The written page** in chapter 6: the Vitruvian page's handwriting appears line by line, right to left, with the English keeping pace.
- **Sources** (`/sources`) and a page for every whole sheet (`/sheet/<id>`).

## Commands

- `npm run images`: fetch originals from Wikimedia Commons into `originals/` (not in git).
- `npm run sheets`: cut web images and paper tiles from `originals/` into `public/sheets/`.
- `npm run writing`: make the blank strips and line positions for the written page (after `sheets`).
- `npm run script`: write `docs/script.md` from `src/content/`.
- `npm run links`: check that every cited source still answers.
- `node scripts/shoot.mjs <dir> <path> <name> [height] [widths]`: screenshot a page of the running site.

## Rules the build follows

- One reading column on every screen. Nothing is set side by side.
- A drawing runs edge to edge on its own paper; our words go under it, never on it. The one exception is the opening's hero, where the title and phrase sit in open paper.
- A painting is a picture on the page with its own edges. It never sets the colour of the page.
- Every factual claim rests on a page that was opened. `src/content/sources-by-page.js` lists them per page.
- No games. A visitor can mirror his writing, open a whole sheet, and run the written page.

## Checked on 11 November 2026

- Every chapter and the opening seen top to bottom at 1440 and 390 wide.
- The written page captured at four points: blank, part of the first block, part of the second, and finished. Its three controls were clicked.
- On phones the six machines, and the map, use closer crops with their own chalk marks.
- `npm run links`: no broken links. Some sites refuse automated requests but are live.

## Not done

- The written page has not been watched running in a visible browser from start to finish. It was checked as stills.
- Widths between phone and 1440, and above 1440, were not re-checked after the rewrite.
- The water sheet in chapter 6 is not written out: only the Vitruvian page is.
- The word *Dimmi* in his own hand is not shown anywhere: the one scan of it is too small to read.
- The typeface (IM Fell Double Pica) has not been reviewed by Tiago as a decision.
- Nothing is deployed.
