# 01. Concept

## The problem being solved

Three versions were built and rejected. The third was accurate and readable and scored 3 out of 10, for these reasons, in Tiago's words:

- "How is this an app? You just did pages with images and text."
- The content was "still barebones and no context whatsoever". A heading called "His temper" had one line under it.
- "There is no transitions between the content itself."
- "There is no single reason" was a weak answer to a question.
- "Watch him write waiting for the user to click is poor design, it should start as soon as it's on the screen, otherwise looks like a bug."
- The English under the blank strip was faded and "confusing".
- "The app just ends abruptly, no epilogue, no sendoff, nothing."
- "No animations, no nothing, no movement." An earlier prototype by another model "actually tried to make the images being shown as movement from 0".
- "The mouse disappears often in the pages."

The cause: after two rejections the builder made the thing least likely to be rejected. "No gimmicks" was read as "no interaction and no motion". "More text" was answered with more paragraphs and no more depth. Do not repeat that. Safe is a failure here.

## The five ideas

Each idea answers specific complaints. If you drop one, you bring its complaints back.

### 1. The sheet is a stage, and the page looks where the text is talking

His sheet is pinned at the top of the screen. The text moves in one column underneath it. When the reader reaches the sentence about the gears, the view travels to the gears and a red chalk ring draws itself round them. A sheet has several of these moments, so a drawing is explored the way a person explores it with a finger.

- Answers: "pages with images and text", "no movement", "where is the text that explains the drawings".
- This is the centre of the site. It is how "one column, nothing side by side" and "a drawing explained in detail" can both be true: the picture is above the words, and it changes as the words do.
- Detail: `05-engine-stage.md`.

### 2. Every sheet draws itself

The reader arrives on his blank paper. The drawing appears stroke by stroke, then his note writes itself from right to left. It starts when it comes into view. There is no button.

- Answers: "it should start as soon as it's on the screen", "movement from 0", "no animations".
- It applies to drawings and handwriting only. A painting does not draw itself, because that would be false: see `06-engine-drawing.md`.
- The order of strokes is ours and the site says so once, plainly.

### 3. One story with an ending

The six questions stay. They are asked in the order of his life, each chapter ends on a sentence that raises the next question, and after the sixth there is an epilogue: what happened to the pages.

- Answers: "no transitions", "ends abruptly", "what does the heart have to do with the flood".
- Every answer is a claim. "Why so much unfinished?" is answered "mostly because of him, in four works out of seven", not "there is no single reason".
- Detail: `02-story.md`.

### 4. Three depths of reading

- **Twenty seconds:** the answer, at the top of the chapter.
- **Five minutes:** the chapter, walked through on his sheets.
- **As long as you like:** passages that open in place with his own words at length. The whole letter to Milan. The full account of the boy Giacomo. The night-time dissections. Dozens of the prophecies.

A heading exists only if there is real material under it.

- Answers: "barebones", "I was expecting to read about it and it's just a one liner".

### 5. An interface you can always see

A rail at the edge of the screen: six compass circles for the chapters, ticks for the moments inside the open one. Arrow keys move between moments. The end of a chapter carries on into the next. Any block of his handwriting can be tapped to turn it the right way round and read it in English.

- Answers: "how is this an app", "scrolls to the bottom then needs to scroll all the way up".
- Detail: `04-interface.md`.

## New ideas beyond the five

These were not in the approved brief. They follow from it and should be built unless they fail their test.

- **The chapter mark.** Each chapter opens with its number drawn as a compass circle that the rail then keeps. The reader learns the rail by watching it being made.
- **The year in the margin.** The story is in life order, so the top line shows the year of the sheet in view and his age: "1502. He is about fifty." It counts as the reader moves. It makes the order of his life felt without a timeline graphic. Use only dates that a source gives; where a sheet is dated "about", say "about".
- **The hinge leaf.** Between chapters there is one leaf with a single sentence on bare paper, then the next question writes itself in. It is the page turn.
- **The hand-off between sheets.** When two sheets share a subject (the wax cast of the brain, then the wax cast of the heart) the chalk mark on the first stays on screen for a moment as the second arrives. It is the visual form of a connecting sentence.
- **His measure of himself.** Small counters set as plain sentences at the end: of about twenty paintings how many he finished; of the books he planned how many he published. No charts. See the epilogue file.
- **The whole sheet is always one tap away.** The stage has a small "whole sheet" control that pulls the view back to the entire sheet and lets the reader drag and zoom it freely, then returns to the story.
- **A reading mark.** The site remembers the last moment read and offers "carry on from the map of Imola" on return, as one quiet line on the opening.

## What the site must never be

Each of these was built and rejected. The reason is given so you can recognise a variant.

| Rejected | Why |
| --- | --- |
| A long scroll of text and pictures on brown | Generic. Copied another project's structure |
| A 3D desk with candlelight and books | "A 1990s video game", and said nothing about him |
| One endless sheet with ink transitions | A film, not something a visitor uses. The drawings had no reason to be together |
| The Vitruvian Man as a clickable map | An image with hotspots |
| Three "ledger" mock-ups | A text column beside a rectangular scan, three times, with different colours |
| CSS gradients with blurred image edges | "Bland gradient with poor quality blur" |
| A painting as page background | Dark, murky, a gimmick |
| Text beside a drawing on desktop | "The user reads left to right." Nothing sits beside anything |
| Bets, rankings, reveal-the-answer | "Gimmicky", "almost turned into a game" |
| The opening as six links | "Picking a save point in a video game" |
| "Ask him" | Misleading. He is not answering |
| The answers given on the opening | "What kind of logic is that" |
| Page grounds taken from paintings | "Awful ugly with dirty colours" |
| Text set on top of a busy drawing | Hard to read, makes the image look dirty |
| Links and source notes all through the text | "Links everywhere". Sources have their own page |
| A cover sliding off the handwriting | Does not look like writing |
| A button to start the writing | Looks like a bug |
| Faded English waiting under a blank strip | Confusing |
| A flat colour next to a stained scan | The scan "stands out like a sore thumb" |
| Modern sans-serif type, hard rectangles | "Nothing about it says Leonardo" |

Loved, and to be protected: the armoured vehicle sheet filling the screen. "It looks like his notebook is right there, just not as degraded."

## The line between motion and gimmick

Tiago hates games and asked for movement. Both are true. The test for any moving thing:

- **It shows something about the sheet or the sentence.** The view moving to the gears is the sentence "look at the gears". Allowed.
- **It does not ask the reader to perform.** No scoring, guessing, dragging things into place, or hidden content that must be clicked to continue the main text.
- **It starts on its own and never blocks.** The reader can always keep scrolling. Nothing waits for a click except the deep passages, which are extra.
- **It happens once.** A sheet draws itself the first time it is seen in a visit. After that it is simply there.

## Known faults in the approved previews

- **Ghosts in the blank paper** (preview 2). Where his ink is densest, removing it leaves a shadow of the drawing. A reader can tell what is coming. `06-engine-drawing.md` has the plan and the fallback.
- **A faint repeat in the paper** (preview 1). The tile shows a pattern at some widths. `03-design.md` has the fix.
- **The fade under the stage.** In preview 1 the bottom of the sheet dissolves into the page. Tiago approved that still, but he has rejected gradients and blur three times. It must read as paper meeting paper, never as a soft dark band. Test it on the three darkest sheets before keeping it.

## Rules that did not change

Tiago gave "carte blanche to change anything that came up as rules". The following were kept on purpose and are not open:

- Every factual claim rests on a page that was opened. Legends are labelled as legends.
- His words come from Richter's translation, cited by paragraph number.
- He is not overstated. The flaws stay in.
- His real work only. No redrawn, modelled or generated images. No scan shown above 1.5 times its native size.
- Images come from Wikimedia Commons, public domain files, credited. The image rights decision in `CLAUDE.md` is closed.
- No em dashes. No attribution in commits.
- The Turin portrait is "often called his self-portrait".
