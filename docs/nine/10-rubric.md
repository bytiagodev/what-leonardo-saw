# 10. What scores a 9

The third version scored 3. Use the same six parts. A 9 overall means no part below 8.

Score honestly. The last builder marked his own work as done three times before Tiago saw it, and each time it was rejected. If a line below is not true, say so in your report. Do not round up.

## How to check

- Run the site (`npm run dev`), open it in a visible browser, and use it with a real mouse and a real keyboard, from the first screen to the last, without skipping.
- Repeat on a phone-sized window (390 by 844) with touch emulation.
- Take screenshots at 390, 768, 1024, 1440 and 1920 wide with `scripts/shoot.mjs`, of every chapter at several scroll positions, and look at every one.
- Read `docs/script.md` from start to finish as a text, with no pictures.

## 1. Accuracy and sourcing (was 7, needs 9)

- [ ] Every factual sentence has an entry in `src/content/sources-by-page.js` pointing to a page that was opened during this build.
- [ ] Every quotation of his was pasted from `scripts/research/richter.mjs clean` output and compared by eye with `show` output. The paragraph number is under it.
- [ ] No sentence says what he felt, intended or believed unless he wrote it or a source says it.
- [ ] Legends appear once each, labelled.
- [ ] `npm run links` reports no broken links.
- [ ] `CREDITS.md` lists every image with source, institution and licence tag.
- [ ] No em dash in any file. Search for the character.

## 2. Visual identity (was 5, needs 9)

- [ ] Any screenshot, at any scroll position, could not be mistaken for another website. There is always his paper, and nearly always his hand.
- [ ] No gradient is visible as a gradient. No blur is visible as a blur. No flat colour touches a scan.
- [ ] No repeat can be seen in any paper at any of the five widths.
- [ ] Paintings sit on light paper as pictures with their own edges. No page takes its colour from a painting.
- [ ] No text sits on top of drawing or handwriting.
- [ ] One reading column at every width. Nothing is beside anything.
- [ ] No scan is shown above 1.5 times native size at any zoom the stage can reach.

## 3. Depth of content (was 3, needs 9)

- [ ] Every heading has at least three moments under it, or it is gone.
- [ ] Every sheet is explained: what it shows, what he wrote on or about it, what he was trying to do, whether it worked.
- [ ] Each chapter offers at least two deep passages of his own words, each over 150 words.
- [ ] "His temper" tells the whole Giacomo story, item by item.
- [ ] At least fifteen prophecies, six fables or jests, and the complete letter to the Duke can be read.
- [ ] The site uses at least eighty Richter paragraphs. The third version used about twenty-five.

## 4. Narrative (was 2, needs 9)

- [ ] Read as text alone, `docs/script.md` is one story. A reader could not shuffle the chapters without noticing.
- [ ] Every answer is a claim that could be argued with.
- [ ] Every scene begins with a sentence that connects it to the scene before.
- [ ] Every chapter ends with a hinge that makes the next question necessary.
- [ ] There is an ending, and it feels like one.

## 5. Interface (was 2, needs 9)

- [ ] At every moment the reader can see which chapter they are in and how far through it.
- [ ] From anywhere, any chapter is at most two actions away.
- [ ] The whole site can be read with the keyboard alone, and with one thumb alone.
- [ ] Reaching the end of a chapter and continuing takes the reader into the next. Nobody ever has to scroll back up to move on.
- [ ] The back button, a reload and a shared link each return to the same moment.
- [ ] The mouse pointer is visible everywhere, always. Tested with a real mouse over every sheet.
- [ ] With JavaScript off the whole text and every image can still be read, in order.

## 6. Motion and craft (was 1, needs 9)

- [ ] Every drawing sheet draws itself on first view, on its own, and the blank paper it starts from shows no ghost of the drawing.
- [ ] Every handwriting block writes itself right to left.
- [ ] On every sheet the view moves to what the text is discussing, and at least one chalk mark draws itself.
- [ ] Nothing waits for a click except the deep passages and the whole-sheet view.
- [ ] Motion holds 60 frames a second on a mid-range laptop and does not stutter on a mid-range phone. Record a performance profile for the opening and for chapter I.
- [ ] With "reduce motion" set, nothing travels or draws. Everything is simply there, and nothing is missing.
- [ ] No animation runs twice in a visit unless asked for.

## The tests no checklist covers

Ask these last. If any answer is no, it is not a 9.

1. **The stranger test.** Would someone with no interest in Leonardo keep going past the first chapter?
2. **The notebook test.** Does it feel like his notebook is right there? That is the one thing Tiago has loved.
3. **The honesty test.** Did the reader learn at least three things that make him smaller and more interesting than the poster?
4. **The portfolio test.** Would a developer looking at this ask how the drawing engine was made?
5. **The rejection test.** Read the table of rejections in `01-concept.md` with the site open. Is any of them here in a new form?
