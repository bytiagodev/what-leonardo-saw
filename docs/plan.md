# Dimmi: build specification

Status: **draft for Tiago's approval, 10 November 2026.** Nothing in here is built until he approves it.

This replaces the first plan, which was a list of phase names and nothing else. That plan let layout, sources and navigation be decided during the build, and produced a chapter 2 page Tiago rejected: a huge stained sheet with our text on top of his writing, links everywhere, little content of our own, no hierarchy.

The content comes from `docs/script.md` (approved). The visual direction comes from `CLAUDE.md` ("the sheet is the page"). This document says where everything goes.

## 1. What Tiago has approved and rejected

| Approved | Rejected |
| --- | --- |
| The armoured vehicle page: a clean sheet filling the screen, our few words in red chalk on its open paper, the verdict pointing at the gears, six compass circles | A stained scan beside a clean, flat or patterned surface |
| "It looks like his notebook is right there, just not as degraded" | A big crowded sheet with our text on top of his handwriting |
| The Luc Viatour folio for the aerial screw | Source links under every paragraph, and a list of every page at the foot |
| | A page that is mostly image and links, with little of our own content |
| | Gradients, blur, boxes, flat colour fields, modern type |

## 2. Rules every page follows

**Writing on his sheets**
1. We never write on top of his writing or drawing. A note of ours may sit on a sheet only where the paper is empty.
2. This is checked by the build, not by eye: `npm run sheets` measures the ink under every note and fails if a note covers more than a small threshold.
3. A sheet with open paper is **written on** (type A below). A crowded sheet is **captioned** (type B): the sheet is shown clean, and our words sit on a strip of the same paper directly under it.
4. Chalk marks (a circle, a line) may go on any sheet, because they point at his drawing without covering it.

**Size**
5. A sheet is never taller than the screen. The window onto it is cut so the subject is large and the whole of it is visible without scrolling on a 1440 x 900 screen.
6. Never above 1.5x native resolution (existing rule).
7. Every sheet opens full screen on tap, to pan and zoom the whole scan (script, section 2).

**Paper**
8. Each chapter has one paper, taken from its main sheet. The page changes paper only between chapters, or between whole leaves, never beside a sheet.
9. The paper around a sheet is that sheet's own grain. It must show no repeat or pattern at 390, 1024, 1440 and 1920 wide before it ships.

**Words**
10. The honest answer is the largest text on the page after the question.
11. Our words: sepia for statements, red chalk for anything the visitor does or is told as a result. His words are always in quotation marks with a Richter number in plain text, not a link.
12. Minimal text, but every block in the script appears. Nothing from the script is dropped to save space.

**Sources and links**
13. No source links inside a chapter. Each chapter ends with one line: "Sources for this page", which opens `/sources` at that chapter. **This changes the script,** which asks for a source line on every piece of evidence. Tiago to approve.
14. Each sheet carries one short credit in plain text (folio and holding institution), small, at its lower edge. This is required by the image rules and is not a link.
15. Links on a chapter page are limited to: "Dimmi" at the top (back to the six questions), the next question at the foot, and the sources line. Three in all, plus whatever the interaction needs.

**Behaviour**
16. Answers and evidence are real text and readable without JavaScript. Only the "one thing to do" needs it, and without it the outcome is shown as plain reading.
17. Everything works by keyboard and by tap. Nothing depends on hover or a precise drag. Reduced motion is respected.

## 3. The three page types

Every screen on the site is one of these. Each needs one still approved by Tiago before any page of that type is built.

- **Type A, written on.** A sheet with open paper fills the width. Our notes sit in its empty areas. Reference: the armoured vehicle mock-up (`docs/mockups/fable/d-foglio.html`).
- **Type B, captioned.** A crowded sheet is shown clean, cut to its subject. Our words sit on a strip of the same paper under it, in two columns on wide screens. Chalk marks may point at the drawing. **Not yet proven:** this puts paper next to a scan, which is what failed before when the paper was flat or patterned. It is the first thing to test.
- **Type C, painting.** A painting is shown whole, unaltered, with nothing written on it. Words sit on the chapter's paper beside or under it. **Not designed yet.** Only chapter 5 needs it.

## 4. Anatomy of a chapter page, top to bottom

1. **Top line:** "Dimmi" (link) and which question this is. One small line.
2. **The question and the honest answer.** On the chapter's paper. No interaction.
3. **The evidence.** His drawings and his words, in the order the script gives.
4. **The one thing to do.**
5. **The way on:** one line with the next question, one line "Sources for this page". Nothing else.

## 5. Page by page

Image ids are the names in `data/images.json`. "Paper" is the sheet the page's paper is taken from.

### Opening, `/`
- **Paper and main sheet:** `dimmi-pen-trial` (Codex Atlanticus f. 71r). Type A: this sheet is mostly open paper.
- **What is wrong with it now** (Tiago, 10 November 2026): it is a menu of six links, "like picking a save point in a video game". No images, no introduction. The script asked for "a nearly empty page" and a plain list, and that is what failed. The opening has to introduce the man and the site before it offers a choice.
- **Content, in order:**
  1. **His hand.** The pen trial sheet fills the screen. The word *Dimmi* is circled in chalk where he wrote it. Beside it, large: "Tell me if anything was ever done." and "Leonardo, in his notebooks (Richter 1365)".
  2. **Why that phrase.** "He wrote that again and again, often just to try out a pen. *Dimmi*: tell me." With the caption that the circled word is a pen trial on a sheet of machine sketches, not the sentence quoted.
  3. **Who he was.** New copy, not in the script, using only facts already sourced in it. Draft: "Leonardo da Vinci, 1452 to 1519. Fewer than twenty paintings are firmly his. The rest of what he left is paper: notebooks of drawings and backwards handwriting, and about two thirds of those are lost. The posters make him a prophet who invented the modern world. His pages say something more interesting."
  4. **What this site does.** Draft: "So we asked him six things, and let his own drawings and his own words answer. The unflattering parts are left in."
  5. **The six questions, each with its evidence in view.** Not a list of links. Each question sits with a detail of that chapter's main drawing and the first sentence of its honest answer, so a visitor who goes no further has still been told something true:
     | Question | Drawing shown | First sentence of the answer |
     | --- | --- | --- |
     | How was he so advanced for his time? | `aortic-valve` | He had no secret knowledge, and he wasn't ahead in everything. |
     | Did his inventions help build the things we use today? | `armoured-vehicle` | Mostly no. |
     | What was he best at, and least good at? | `shoulder-neck` | He was best at seeing, and at drawing what he saw. |
     | What goes unnoticed about him? | `imola` | The parts that don't fit the poster: a map, a wax cast, his lists, his jokes. |
     | Why did he leave so much unfinished? | `adoration` | There's no single reason. |
     | What did he actually write? | `vitruvian-man` | His words mattered to him as much as his drawings, and on most pages the two work together. |
  6. **The way on:** "Sources".
- **To find before design:** exactly where on f. 71r the word is.
- **Interaction:** none. Visited questions are quietly marked.
- **Not settled until the still:** how six drawings on six different papers sit together on one page.

### Chapter 1, `/advanced`
- **Paper and main sheet:** `aortic-valve` (blue prepared paper). Type B: the sheet is covered in his writing.
- **Evidence:** his statement of method (Richter 11) as a quotation; the heart sheet with the four steps beside it, steps 2 and 4 marked on the sheet in chalk (top right, upper centre); the 2014 study title; "Where the method ran out", marked on the same sheet.
- **One thing to do:** Argue with the Flood. Words only: five checks, each opens his finding. Verdict after three. No image is needed. `codex-leicester` (558 x 749) is optional in the script and is **left out** unless a larger file is found.

### Chapter 2, `/inventions`
- **Paper:** changes with each machine, a leaf at a time.
- **Evidence, before the ledger:** the line of dates (1519, 1570, 1651, 1680, two thirds lost); the museum's verdict; the Richter 1 quotation about hiding his method. Set as three short blocks on the first machine's paper.
- **One thing to do:** the ledger. Six leaves down the page, one machine each, all present in the page so the chapter has a body before anyone bets. On each: the bet (three choices), then what happened, then "did anyone who came later learn it from him?". The six circles and the closing line come after the sixth.

| Machine | Image | Type | Window | Where our words go |
| --- | --- | --- | --- | --- |
| Parachute | `parachute` | B | Cut to the parachute and his note beside it (the script says the card is cropped to the drawing) | Strip under the sheet |
| Bridge | `golden-horn-bridge` | B | The whole spread, at most 1179 px wide | Strip under the sheet |
| Diving gear | `diving-gear` | B | The float, the tube and the man | Strip under the sheet, with his sentence from Richter 1 |
| Aerial screw | `aerial-screw` | A or B | The screw and the open paper round it | To decide in the still |
| Armoured vehicle | `armoured-vehicle` | A | As in the approved mock-up | On the sheet |
| Giant crossbow | `giant-crossbow` | A or B | The crossbow, with the open paper above it | To decide in the still |

### Chapter 3, `/best-and-worst`
- **Paper and main sheet:** `shoulder-neck`. Type to decide in the still.
- **Evidence:** six fields, each one line and one image or quotation, as in the script's table. Images: `shoulder-neck` (drawing), `foetus` with the cow's placenta marked in chalk (his mistakes). The other four fields are words only.
- **One thing to do:** Rank him. Order the six fields, then his own ranking (Richter 1340), then the evidence's. End: three columns side by side.

### Chapter 4, `/unnoticed`
- **Paper and main sheet:** `imola` (the map, in colour). Type A: open paper round the circle.
- **Evidence, five items:** the map with his margin note (Richter 1050); `brain`, the wax cast; the list of curiosity (Richter 819, 1448); his temper (Richter 1458); his jokes (Richter 1332). Two sheets, three items in words.
- **One thing to do:** Solve his prophecies. Five riddles, the letters one first. Words only.

### Chapter 5, `/unfinished`
- **Paper:** to decide. This is the chapter where painted colour enters.
- **Evidence:** the 1501 witness; money (Richter 1344); the horse (Richter 723); the other master (Richter 1347); the deathbed scene, labelled **Legend**.
- **One thing to do:** the timeline, 1452 to 1519, set in type. Seven bars. Each opens to its work: `saint-jerome`, `adoration`, `sforza-horse` (study), `last-supper`, `anatomy-treatise`, `mona-lisa`, `anghiari-study` (study). Paintings are type C, the three sheets type A or B.
- **End:** "Tell me if anything was ever done."

### Chapter 6, `/his-words`
- **Paper and main sheet:** `vitruvian-man`.
- **Evidence:** his warning to the reader (Richter 4).
- **One thing to do:** Read over his shoulder. `vitruvian-man` first (Richter 343), then `water-sheet` (389), `todo-list` (819 and others), `codex-arundel` (text still to match). Built last, on one page first, as the script says.

### Sources, `/sources`
- Every claim in chapter order with its source, every image with file, holder and licence, the legends listed as legends, and what was left out. Plain typeset page on the opening's paper. This is the one page where links are the content.

## 6. Order of work, with gates

Nothing moves past a gate without Tiago's yes.

1. **Throw away the unapproved chapter 2 layout** in the working folder. Keep the image pipeline (`npm run sheets`, the paper code).
2. **Fix the paper** so it shows no pattern at four widths. Add the ink check for notes (rule 2).
3. **Still 1: the whole opening page,** top to bottom, at 1440 and 390 wide. It is the first thing a visitor sees and the page Tiago called out. **Gate.**
4. **Still 2: the whole chapter 2 page,** top to bottom, at 1440 and 390 wide, with one type A leaf (armoured vehicle) and one type B leaf (parachute). Shows the answer, evidence, two leaves, circles, the way on. **Gate.**
5. **Typeface:** two or three candidates on stills 1 and 2. **Gate.**
6. **Build the opening and chapter 2** to the approved stills, then the sources page. Checked top to bottom at 390, 1024, 1440 and 1920, clicked through, by keyboard, and without JavaScript, with screenshots sent before anything is called done. **Gate.**
7. **Still 3: chapter 5,** including type C and the colour question. **Gate.**
8. **Chapters 4, 5, 3, 1,** each: still if it needs a new arrangement, then build, then gate.
9. **Chapter 6,** on the Vitruvian page first.
10. **Finish:** check the 48 source links, image weight, credits, then deploy.

## 7. What "done" means for any page

- Every block the script lists for that page is on it.
- It matches its approved still.
- Seen top to bottom at four widths, not just the first screen.
- Every interaction clicked through to its end state, and by keyboard.
- Readable with JavaScript off.
- Screenshots of all of the above sent to Tiago.

## 8. Open questions for Tiago

1. **Sources (rule 13):** one "Sources for this page" line per chapter instead of a source line on every piece of evidence. This changes the approved script.
2. **Chapter 2 as six leaves down the page** instead of one machine at a time. The script says "one at a time"; the bet and the reveal are unchanged.
3. **Leaving out the Codex Leicester image** in chapter 1 (the script marks it optional).
4. **The opening's new introduction** (section 5, items 3 and 4): the draft wording, and showing each question with a drawing and the first sentence of its answer. This replaces the script's "nearly empty page" and plain list.
