# Dimmi: the build for a 9

Written 13 November 2026. These documents are the complete brief for rebuilding the site. They were approved by Tiago as a direction after he rejected three built versions. The author scored the third version 3 out of 10. The target here is 9, and `10-rubric.md` says how that is measured.

You are a builder. You were not in the conversations that led here. Everything you need is in this folder, in `CLAUDE.md`, and in the repo. Do not ask Tiago to re-explain it.

## The site in one sentence

You sit beside Leonardo's notebook while someone who knows it turns the pages, points at things, and reads his handwriting to you.

## Read in this order

| File | What it is | Read it when |
| --- | --- | --- |
| `01-concept.md` | The five ideas, the rules, and every rejection with its reason | First, always |
| `02-story.md` | The order of the chapters, the answer each one gives, the sentences that join them, the ending | Before touching any text |
| `03-design.md` | Page model, paper, type, colour, chalk, motion timings | Before touching any CSS |
| `04-interface.md` | The rail, keyboard, touch, phone layout, addresses | Before building navigation |
| `05-engine-stage.md` | Guided looking: the pinned sheet, the moving view, the chalk marks | Building tasks 3 to 5 |
| `06-engine-drawing.md` | The sheet that draws itself: blank paper, order maps, the player | Building tasks 6 to 8 |
| `07-sheets.md` | Every image: what it is, measured coordinates, what is known and unknown about it | Whenever you place anything on a sheet |
| `08-chapters/` | One file per part of the site: scenes, moments, new text, deep passages | Building tasks 9 to 16 |
| `09-tasks.md` | The build in order. Each task has a test for done | To know what to do next |
| `10-rubric.md` | How the result is scored | Before you say anything is finished |
| `11-pitfalls.md` | Things that already went wrong on this project, and tools that exist | Before your first shell command |

The two pictures in this folder are the stills Tiago approved:

- `preview-1-the-stage.jpg`: the pinned sheet, the view moved to the gears, a chalk ring three quarters drawn, the rail at the right edge.
- `preview-2-the-sheet-draws-itself.jpg`: the opening at 0, 3 and 7 seconds.

They show the idea. They are not finished designs, and both have a known fault written up in `01-concept.md`.

## What already exists and should be kept

The third version is in the repo and works. It is the starting point, not something to throw away.

- **The text.** About 6,500 words in `src/content/`, every claim traced to a source that was opened. `docs/script.md` is the same text, generated. Keep it, reorder it, deepen it. `08-chapters/` says exactly what changes.
- **The image pipeline.** `data/sheets.json` (crops), `npm run sheets` (cuts images and paper tiles), `npm run writing` (blank strips and line positions for handwriting).
- **The written page.** `src/components/Writing.astro` reveals handwriting line by line, right to left. It is the seed of the drawing engine.
- **Sources.** `src/data/sources.js` and `src/content/sources-by-page.js`, the `/sources` page, `npm run links`.

## What does not exist yet

Everything that would make it an app: the pinned stage, the moving view, self-drawing sheets, the rail, keyboard control, chapters that lead into each other, depth on demand, an ending.

## Standing rules

`CLAUDE.md` at the root is the law. Three rules matter more than the rest, because breaking them caused rejections:

1. **Look at the whole thing before saying it is done.** Top to bottom, at 390, 768, 1024, 1440 and 1920 wide, with a real mouse and a real keyboard.
2. **Nothing from memory.** Every fact on the site comes from a page you opened during the build. Every quotation of his comes from `scripts/research/richter.mjs`, by paragraph number.
3. **No em dashes, anywhere.** Site text, documents, commit messages.

Commits are Tiago's. No `Co-Authored-By`, no "Generated with", no mention of any model, in commits or pull requests.
