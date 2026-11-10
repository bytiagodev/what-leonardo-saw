# Dimmi: the script, second version

Written 10 November 2026 on Tiago's instruction to replace the first script, with freedom to change any earlier rule. The first version is in git history (`docs/script.md` before this commit). Its research, quotations and Richter numbers are kept: they were checked against the sources and nothing here adds a new fact.

Exact on-screen wording lives in `src/data/`. This document says what each page is, in what order, and why.

## What was wrong with the first script

1. **The opening was a menu.** "A nearly empty page" and a list of six links. No images, no introduction to the man or the site.
2. **Sources were part of the layout.** A source line under every piece of evidence filled the pages with links. Design and a clean interface come first: sources get their own page and one link in the footer.
3. **Chapters were thin above the fold and hid their substance.** Every chapter was forced into "answer, evidence, one thing to do", even where the thing to do *is* the evidence. Chapter 2's evidence was three lines, with the six machines hidden behind a one-at-a-time card.
4. **It designed nothing.** "Layout in plain terms" was two bullets. Where a drawing sits, how big it is, what is written on it and what is not were left to the build.
5. **It asked for interactions that fight the medium:** a marker dragged along a timeline, an ink reveal driven by dragging. Both are replaced by the thing a page already does well, which is scroll.

## The idea, unchanged

*Dimmi* is his own phrase. "Tell me if anything was ever done" (Richter 1365) is what he wrote when trying a pen. The visitor borrows his words to question him. Six honest questions, answered with his drawings and his words, flaws included.

## How every page is made

**The page is his notebook.** A page is a stack of *leaves*, each as wide as the screen and each on the paper of one of his sheets.

| Leaf | What it is | Used for |
| --- | --- | --- |
| Sheet | His sheet edge to edge, cut to its subject, never taller than the screen. Where the sheet has open paper, our few words are written on it in chalk | Clean sheets: the armoured vehicle, the aerial screw, the crossbow, the pen trial, the map |
| Split | A detail of a crowded sheet on one side, running off the edge of the screen and dissolving into its own paper. Our words on that paper on the other side. We never write on top of his writing | Crowded sheets: the parachute, the heart, the foetus |
| Text | Our words alone, on the paper of the leaf above | Answers, short evidence, endings |
| Plate | A painting, whole, with nothing written on it | Chapter 5 |

**Rules**
- We never write on top of his writing or drawing. Chalk marks (a circle, a line) may point at his drawing.
- Paper beside or around a sheet is that sheet's own grain, never a flat colour. Where two leaves on different papers meet, one fades into the other.
- Colour comes from him: blue prepared paper, the coloured map, red chalk, the paintings. Chapter 5 is dark because the paintings are.
- Sepia for what we state. Red chalk for what the visitor does and what they are told as a result. His words always in quotation marks, with the Richter number in small plain text.
- Minimal text, set large. The honest answer is the largest text after the question.
- No boxes, borders, rules, cards, flat colour fields, gradients as decoration, or modern sans or mono type.

**Links on a page**
- Top: "Dimmi", back to the opening.
- Foot: the next question, "All six questions", "Sources". Nothing else, apart from what an interaction needs.
- Each sheet has a small plain credit (folio and holding institution) and "See the whole sheet", which opens the full scan.

**Behaviour**
- Answers and evidence are real text, readable without JavaScript. Interactions degrade to plain reading.
- Keyboard and tap throughout. Nothing depends on hover or a precise drag. Reduced motion is respected. No tracking, fonts served by the site.
- Never above 1.5x a scan's native resolution.

## The opening, `/`

1. **His hand** (sheet leaf, `dimmi-pen-trial`). The phrase, large: "Tell me if anything was ever done." with "Leonardo, in his notebooks (Richter 1365)".
2. **Who he was and what this is** (text leaf). "Leonardo da Vinci, 1452 to 1519. Fewer than twenty paintings are firmly his. The rest of what he left is paper: notebooks of drawings and backwards handwriting, and about two thirds of those are lost. The posters make him a prophet who invented the modern world. His pages say something more interesting." Then: "He wrote that sentence again and again, often just to try out a pen. *Dimmi*: tell me. So we asked him six things, and let his own drawings and his own words answer. The unflattering parts are left in."
3. **The six questions** (six split leaves, one per chapter, each on that chapter's paper). Each shows a detail of the chapter's main drawing, the question, and the first sentence of its honest answer. The whole leaf is the link.
4. **Foot:** "Sources". A caption that the word *Dimmi* on the first sheet is a pen trial, not the sentence quoted.

## Chapter 1, `/advanced`: How was he so advanced for his time?

Paper: `aortic-valve`, blue prepared paper.

1. Question and answer.
2. His method, in his words: "I shall rely on that which is much greater and more worthy: on experience, the mistress of their Masters." (Richter 11)
3. **The heart** (split leaf, `aortic-valve`): the experiment in four steps beside the sheet.
4. **Where the method ran out** (text leaf): the thickened ventricle wall on the same sheet, and the blood he thought the muscles consumed. "A supreme observer, not a prophet." Then the 2014 study title.
5. **Argue with the Flood** (text leaf, interactive). Five checks. Each opens his finding. After three, the verdict.

## Chapter 2, `/inventions`: Did his inventions help build the things we use today?

Paper: changes with each machine.

1. Question and answer.
2. **The ledger.** Six leaves down the page, one machine each, all present in the page. On each: the bet, then what happened, then "Did anyone who came later learn it from him?". Sheet leaves for the armoured vehicle, aerial screw and crossbow; split leaves for the parachute, bridge and diving gear.
3. **The count** (text leaf): the six compass circles, still empty, "You called n of 6", and the closing line.
4. **Why nobody learned from him** (text leaf): the dates, the museum's verdict, and his line about hiding his method (Richter 1). Moved after the ledger, where it explains what the visitor has just seen.

## Chapter 3, `/best-and-worst`: What was he best at, and least good at?

Paper: `shoulder-neck`.

1. Question and answer.
2. **Rank him first** (text leaf, interactive): order the six fields before seeing any verdict. A judgement is fairer to argue with before it is given.
3. **Three rankings side by side:** yours, his (the letter to the Duke of Milan, Richter 1340), the evidence's. "He sold himself as a military engineer. Painting came last on his own list."
4. **The case, field by field:** drawing (`shoulder-neck`, split leaf), anatomy, painting, engineering, mathematics, sharing his work.
5. **His mistakes, kept visible** (split leaf, `foetus`).

## Chapter 4, `/unnoticed`: What goes unnoticed about him?

Paper: `imola`.

1. Question and answer.
2. **The map** (sheet leaf, `imola`), with his margin note (Richter 1050).
3. **The wax cast** (split leaf, `brain`).
4. **His lists, his temper, his jokes** (text leaf): three quotations.
5. **Solve his prophecies** (text leaf, interactive): five riddles, the letters one first, each opening his answer.

## Chapter 5, `/unfinished`: Why did he leave so much unfinished?

Dark. Paper: the unfinished `adoration`.

1. Question and answer.
2. **His life, down the page.** The years 1452 to 1519 run down the page as the visitor scrolls. Each of the seven works appears at the year it began, with its image and one line of where it stopped. A chalk line beside the years shows how many he was carrying at once. This replaces the dragged marker.
3. **The witnesses** set among the years where they belong: the 1501 friar, the money (Richter 1344), the horse (Richter 723), the other master (Richter 1347).
4. **A legend, labelled as one:** the deathbed scene.
5. **The end, at 1519:** "Tell me if anything was ever done."

## Chapter 6, `/his-words`: What did he actually write?

Paper: `vitruvian-man`.

1. Question and answer.
2. His warning to the reader (Richter 4).
3. **Read over his shoulder** (sheet leaf, interactive). A real page with its writing covered. The visitor uncovers it block by block, right to left as he wrote, and each block's translation appears as it is uncovered. A mirror control flips the page so his hand reads left to right. "Show the whole page" is always there. The order is our reconstruction, and the page says so.
4. Pages: the Vitruvian Man (Richter 343) and the water sheet (Richter 389). The to-do list and the Codex Arundel page are left out until their text is matched to Richter.

## Sources, `/sources`

Every claim in chapter order with its source, every image with file, holder and licence, the legends listed as legends, and what was left out. The one page where links are the content.

## Left out on purpose

- No chatbot or AI Leonardo. No 3D, no redrawn or AI-made art, no stock photos.
- The Turin red chalk portrait is not used.
- The Codex Leicester image (558 x 749): too small to show well.
- Anything in `docs/answers.md` still marked "(to verify)".
