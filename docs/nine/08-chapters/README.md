# 08. The chapters

One file per part of the site, in reading order:

| File | Part | Existing text |
| --- | --- | --- |
| `0-opening.md` | The opening | `src/content/opening.js` |
| `1-inventions.md` | I. Did his inventions help build the things we use today? | `src/content/inventions.js` |
| `2-unnoticed.md` | II. What goes unnoticed about him? | `src/content/unnoticed.js` |
| `3-unfinished.md` | III. Why did he leave so much unfinished? | `src/content/unfinished.js` |
| `4-advanced.md` | IV. How was he so advanced for his time? | `src/content/advanced.js` |
| `5-best-and-worst.md` | V. What was he best at, and least good at? | `src/content/best-and-worst.js` |
| `6-his-words.md` | VI. What did he actually write? | `src/content/his-words.js` |
| `7-after.md` | Epilogue | new: `src/content/after.js` |

## How to read a chapter file

Each file gives:

- **The answer**, final wording unless marked draft.
- **Scenes in order.** For each: the sheet, and a table of moments. A moment row says where the view goes, what chalk mark is drawn, and what the text is.
- **Text** is one of:
  - **Keep:** the paragraph already in `src/content/`, quoted by its first words. Do not rewrite it. It was audited against sources.
  - **New:** wording given here. If it contains a fact, the file says which source to open. The sentence does not go on the site until that source has been opened and the fact found in it.
  - **Research:** a gap. The file says what to find and where to look. If it cannot be sourced, the moment is cut. A cut is always better than a guess.
- **Deep passages:** a label and Richter paragraph numbers. Get the text with `node scripts/research/richter.mjs clean <numbers>`, compare with `show`, paste, and check by eye for leftovers (footnote marks such as `[*1]`, a manuscript siglum at the end such as `S.K.M. III. 30a]`, asterisks round Richter's own headings).
- **The verdict and the hinge.**

## Rules for his words

- Quote exactly. If a passage is cut, cut whole sentences and show the cut with three dots on a line of their own.
- Richter's own headings inside the prophecies (for example "Of Dreaming") are his answers. Keep them, set apart from the riddle.
- Richter's footnotes are not his words. They may be used as a source for our prose ("Richter thought she was his housekeeper"), never set in italics as if Leonardo wrote them.
- One reference under each passage: "Richter 1458". For a run: "Richter 1295 to 1313".
- Where Richter's English is obscure, do not modernise it. Explain it in our prose before or after.

## Rules for our words

- Every scene's first sentence connects to the scene before it.
- A moment is 30 to 90 words. A moment that is only a quotation can be longer.
- Second person only for pointing at the sheet.
- Each fact gets an entry in `src/content/sources-by-page.js`.
- Read `02-story.md` on voice before writing anything.

## Counting

Target for the whole site: 9,000 to 11,000 words of ours in the five-minute layer, and at least as much again of his in the deep passages. The third version had 6,455 words in total.
