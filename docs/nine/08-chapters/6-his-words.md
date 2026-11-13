# VI. What did he actually write?

Slug `his-words`. Rome, then France. 1508 to 1519. Paper: `vitruvian-man`. Existing text: `src/content/his-words.js`.

Tiago on the second version: "The read over his shoulder makes no sense." On the third: the writing waited for a click ("looks like a bug") and the faded English under a blank strip was "confusing". The mechanism was sound and the staging was wrong. In this version the reader has been watching sheets write themselves since the first screen, so this chapter no longer has to introduce the idea. It can do the one thing nothing else has: stay on a single page until every word of it has been read.

## The answer

> Thousands of pages, with no order, for no reader. Notes to himself, drafts of letters, shopping, sums, fables, and descriptions of storms that read like eyewitness reports. About two thirds of it is lost.

"Thousands of pages": the third script gives about 1,200 sheets in the Codex Atlanticus, about 600 at Windsor and 283 leaves in the Codex Arundel, from sources opened. That is over two thousand surviving sheets in those three alone, so "thousands of pages" stands. "About two thirds lost" is in the third script from its source `museoGalileo`: open it again and confirm the fraction and what it is a fraction of.

## The thread

From how he wrote, to one whole page read slowly, to the kinds of thing he wrote, to the last thing he wrote. The chapter moves from the hand to the voice.

## Scene 6.1: backwards

Sheet `vitruvian-man`, view `top`: the block of writing above the figure. It writes itself as the scene opens.

Connecting sentence, **New:** "You have been reading his handwriting turned round for five chapters. Here it is as he left it."

| Moment | View | Mark | Text |
| --- | --- | --- | --- |
| `back-block` | `top` (60, 70, 2140, 400) | None | **Keep:** "He wrote with his left hand, from right to left, with every letter reversed. Held up to a mirror, his handwriting reads normally. He left no explanation of why." |
| `back-try` | One line of the block (from `writing.generated.json`) | Underline beneath it, drawn right to left | **New:** "Follow one line. It starts at the right." Then: "Now turn it round." The block is a mirror block. If the reader does nothing, after 4 seconds it turns by itself, once, and turns back. This is the only place a mirror block acts on its own |
| `back-ordinary` | Hold | None | **Keep:** "He could write the ordinary way when he chose. The draft of his letter asking the Duke of Milan for work is one of the very few of his papers that runs from left to right." **Check** against Richter's note to 1340, which discusses whether that draft is in his hand at all. If Richter doubts it, the sentence must say so: "The draft of his letter to the Duke runs from left to right, and Richter was not sure it is in his own hand." |

## Scene 6.2: without order (text leaf)

| Moment | Text |
| --- | --- |
| `order-1508` | **Keep:** "He never turned the notes into books. In March 1508, in Florence, he began copying them out into one volume, and opened it with a warning to whoever might read it:" and Richter 4 |
| `order-never` | **Keep:** "He did not arrange them later. He says himself that 'the intervals are long between one time of writing and the next'." |
| `order-reader` | **New:** "Notice who the warning is for. 'O reader.' He expected one." This qualifies the answer's "for no reader": he wrote for a reader who never came. If this moment is kept, change the answer's phrase to "for a reader who never came" |

## Scene 6.3: one page, read whole

Sheet `vitruvian-man`. The centre of the chapter, and the longest scene on the site. The sheet is 2258 by 3070: taller than any stage. The view steps down it.

Existing material: the English of Richter 343 is already cut into pieces that match the lines of handwriting (`src/components/Writing.astro` and `src/data/writing.generated.json`).

| Moment | View | Mark | Text |
| --- | --- | --- | --- |
| `page-known` | The whole sheet, small, with paper round it | None | **Keep:** "This is the page everyone knows for its drawing. Most of it is writing. It starts above the figure and carries on beneath it." |
| `page-above-1` to `page-above-n` | `top`, the view resting on two or three lines at a time | Underline beneath the lines being read | His words: the pieces of Richter 343 for those lines. One moment per two or three lines. Each line of handwriting is written (right to left) as its moment becomes active, and the English is the moment's text. Nothing is shown faded in advance |
| `page-figure-square` | `figure`, the arms and the square (to measure) | A tick at each fingertip, a tick at the crown and at the feet | **New**, tied to the words just read: the span of the arms equals the height. Use his sentence from 343 for it |
| `page-figure-circle` | The navel and the circle (to measure) | A tick at the navel | **Keep**, from "What the page says": "with arms raised and legs apart he fits a circle centred on his navel" |
| `page-scale` | The scale bar under the figure (to measure) | Underline | **Research:** what the bar is. Say only what a source says (the Accademia's page or the Wikipedia article "Vitruvian Man") |
| `page-below-1` to `page-below-n` | `bottom` (60, 2290, 2140, 700), stepping down | Underline | His words: the remaining pieces of 343, written as they are reached |
| `page-says` | Whole | None | **Keep:** "It is not a drawing of an ideal man with a caption. It is a set of measurements, taken from the Roman architect Vitruvius, with a figure drawn to fit them... The drawing is the proof. The words are the claim." |
| `page-fails` | Hold | None | **New**, pointing back to chapter V: "And the claim does not hold. When he measured real bodies, the numbers would not fit." This rests on the sentence already sourced in chapter V ("His attempts to reduce the human body to fixed proportions failed..."). Use the same source key |

Notes for the builder:

- This scene has perhaps twelve to sixteen moments. That is right. It is the one place the site slows down completely.
- The honesty line about stroke order was said on the opening. Do not repeat it here.
- The third version's three controls (Watch, Show all, Mirror) go. The scene runs itself. M mirrors. The whole-sheet view shows everything.
- `?draw=` must be able to freeze this scene for screenshots.

## Scene 6.4: what else is in there

Connecting sentence, **New:** "That is one page. There are thousands, and most are nothing like it."

Sheet: `codex-arundel` if, after looking, it is a page of writing that suits (see `07-sheets.md`). Otherwise `water-sheet` returns, with the note that is on it. Otherwise a text leaf.

Each moment is one kind of writing, with one example in his words. Short. This is a tasting, and each has a deep passage behind it.

| Moment | Kind | His words |
| --- | --- | --- |
| `kinds-storm` | Description | The opening sentences of Richter 606, "How to represent a tempest", or 608, the deluge. **New**, before: "He described weather the way he drew water." |
| `kinds-life` | Sayings | **Keep:** Richter 1173 ("As a day well spent...") and 1177 ("Just as iron rusts...") |
| `kinds-time` | Lament | Richter 1163, "O Time! consumer of all things". Read it whole first: it continues into a passage about Helen looking in her mirror |
| `kinds-moth` | Thought | Richter 1162, the hope of returning home "like the moth to the light" |
| `kinds-errand` | Errands | Richter 1379: "Have two covered boxes made to be carried on mules... Buy handkerchiefs and towels... and shoes". **New**, before: "And on the next page, the shopping." Do not say "the next page" literally unless it is: write "And elsewhere, the shopping." |
| `kinds-prayer` | A prayer | Richter 1133: "Thou, O God, dost sell us all good things at the price of labour." |

**Deep passages**, each opening in place:

- "The deluge, in full": Richter 606, 607, 608, 609. Long. If a public domain deluge drawing from Windsor is found on Commons it becomes the stage for this passage.
- "Rules for a life": a selection from Richter 1162 to 1187. Choose ten. Read all of them first.
- "On the eye": Richter 21 to 23, his introduction to perspective, which begins by saying the ancients cannot be trusted on this. It echoes chapter IV.

The line "The sun does not move" (Richter 886) has moved to chapter IV.

## Scene 6.5: what survives (text leaf)

Connecting sentence, **New:** "All of this is a remainder."

- **Keep:** "The Codex Atlanticus in Milan has about 1,200 sheets. The Royal Collection holds about 600 more. The Codex Arundel, in the British Library, adds 283 leaves. These are what is left. About two thirds of the notebooks his heir gathered after his death are lost."
- Set the three numbers as three short lines. No chart.

## Scene 6.6: the last pages (text leaf)

**New scene.** It takes him to France and to the end, so the epilogue can begin with the will.

| Moment | Text |
| --- | --- |
| `last-rome` | **Research:** one sentence on Rome, 1513 to 1516, from the Wikipedia article (he "spent much of his time living in the Belvedere Courtyard in the Apostolic Palace"). Richter 1351 is a draft letter from these years complaining of "the wickedness of that deceiver": read it and Richter's note. If it can be explained in two sentences, quote it. If it needs a page of background, leave it out |
| `last-france` | **Research:** when and why he went to France, from the same article. The will (Richter 1566) describes him as "painter to the King, at present staying at the place known as Cloux near Amboise" |
| `last-phrase` | **Keep:** "And the one this site is named for, which he wrote whenever he had a new pen to try:" and Richter 1365. Then Richter 1366, the broken-off variant: "Tell me if ever I did a thing which me ...." **New:** "That one stops in the middle." |

## Verdict

**New:**

> He wrote all his life and published none of it. What is left is not a book. It is a man thinking, with the pen still moving.

**Audit:** the second and third sentences are ours and are a little grand. They are allowed here, once, because this is the last chapter. If they read as a flourish in place, cut to the first sentence.

## Hinge to the epilogue

> He died in France in 1519. He left the pages to a pupil.

**Research:** the date of death and the place, from the Wikipedia article and from the will. The will is dated: read it.

## Year line

1508 at "without order". "About 1490" on the Vitruvian page only if a source dates the drawing. 1513 to 1516 at Rome. 1519 at the hinge: "1519. He is sixty-seven."

## Done when

- The Vitruvian page is read in full, every line written as it is reached, with nothing faded and nothing waiting for a click.
- At least six kinds of his writing are shown, each in his words.
- The chapter ends in France, so the epilogue follows without a gap.
- A reader has seen at least one line they will remember.
