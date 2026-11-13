# Epilogue: what happened to the pages

Slug `after` (new file `src/content/after.js`, new address `/after`). 1519 to today. Paper: `water-sheet`.

Tiago on the third version: "the app just ends abruptly, no epilogue, no sendoff, nothing." This part is entirely new. It is short: six scenes, about 600 words of ours. It answers a question the reader has been carrying since chapter I, which said the pages "went astray".

It has no question and no Roman numeral. On the rail it is the seventh, smaller mark.

## Research first

Almost every sentence here is a fact about what happened after 1519, and almost none of it has been sourced yet. Before writing, open and read:

1. **Richter 1566, his will,** complete (`show 9000 1566`, it is long). Note exactly what he leaves to Francesco Melzi ("Melzo" in the text), the wording about books and instruments, what he leaves to others, the date, and the place.
2. **Richter's preface and the introduction to volume 1** (at the start of `originals/richter.txt`, before paragraph 1): he describes how the manuscripts were scattered and how he worked from them. The third script already uses "RichterPreface" as a source.
3. **The Wikipedia article "Leonardo da Vinci",** the sections on his death and on the notebooks. It was read on 13 November 2026 and says that sheets were bound by Pompeo Leoni into volumes, one of them the Codex Atlanticus; that the Codex Leicester "is the only privately owned major scientific work of Leonardo; it is owned by Bill Gates and displayed once a year in different cities around the world"; and that the collections are at Windsor Castle, the Louvre, the Biblioteca Nacional de España, the Victoria and Albert Museum, the Biblioteca Ambrosiana in Milan, "which holds the 12-volume Codex Atlanticus", and the British Library, which has put a selection from the Codex Arundel online.
4. **The Wikipedia articles "Francesco Melzi", "Codex Atlanticus", "Codex Leicester", "Codex Madrid"** for dates: Melzi's death, what his heirs did, when the Madrid manuscripts were found again.
5. **The source `museoGalileo`** already in `src/data/sources.js`, for the fraction lost.

Write each scene only from what those pages say. Record each in `sources-by-page.js` under `after`.

## Scene 7.1: the will (text leaf)

| Moment | Text |
| --- | --- |
| `will-made` | **New**, from Richter 1566: where and when it was made, in the will's own formal words: "Messer Leonardo da Vinci painter to the King, at present staying at the place known as Cloux near Amboise, duly considering the certainty of death and the uncertainty of its time". Quote that clause. It is a notary's phrase, not his, so introduce it as "The will says" |
| `will-melzi` | His bequest of the books to Melzi, quoted from 1566 exactly as Richter gives it |
| `will-others` | **Research** in 1566: what he left to Salai, to his servant, to his brothers. One or two of these, quoted. If Salai is named, this closes the story of the boy from chapter II: say so in one sentence, only if chapter II established that Giacomo and Salai are the same person |

**Deep passage:** "The whole will". Richter 1566 complete.

## Scene 7.2: one pair of hands (text leaf)

- **New**, from research: Melzi took the pages home and kept them together for as long as he lived. The third script has the dates 1519 and 1570.
- **New**, from research: what Melzi did with them. If a source says he compiled the book on painting from them, say so: it links to the 1651 printing already in chapters I and V.

## Scene 7.3: scattered (text leaf, or a stage if a suitable sheet exists)

| Moment | Text |
| --- | --- |
| `scatter-1570` | **Keep** the fact from chapter I: after 1570 the notebooks were scattered. **New**, from research: how. One or two sentences |
| `scatter-leoni` | **New**, from research: Pompeo Leoni cut up and bound loose sheets into large volumes. The Codex Atlanticus is one. If a source says the sheets were mounted on pages of the size used for atlases, and that this is where the name comes from, say so |
| `scatter-lost` | **Keep:** about two thirds are lost |
| `scatter-found` | **Research:** the Madrid manuscripts, lost in a library and found in the twentieth century. Give the year only from a source. **New**, if sourced: "So the count of what is lost can still change." |

## Scene 7.4: where they are now (text leaf)

A plain list in prose, from the Wikipedia sentence quoted above and from the credits of this site's own images, which the reader has been looking at all along:

- **New:** "The sheets in this book are in Windsor, Milan, Paris, London, Venice, Budapest and Turin." Build that list from `data/sheets.json` credits, and include only places whose sheets are actually shown.
- **New:** one sentence on the Codex Leicester and its owner, from the Wikipedia article.
- **New:** "Nearly all of them can now be seen by anyone." Only if true and sourced: the British Library and the Royal Collection publish theirs online (sources already used). Link to the sources page here.

## Scene 7.5: the word

Sheet `dimmi-pen-trial`. Tries to draw itself.

Connecting sentence, **New:** "One of those sheets, in Milan, is a page of nothing much."

| Moment | View | Mark | Text |
| --- | --- | --- | --- |
| `word-sheet` | `main` (600, 620, 1340, 820) | None | **New**, from looking: "Two ladders, a knot, parts of machines." (the sheet's alt text says the same) |
| `word-ring` | `word` (850, 760, 560, 560) | Ring round the word (centre about 1175, 888, radii about 90 by 70: measure) | **New:** "And above one ladder, small, a word." Then: "He was trying a pen." |
| `word-read` | Hold. The word is a mirror block: it turns round | Ring kept | **New:** "*Dimmi.* Tell me." |

**Before building this scene, verify the claim.** Tiago could not read the word at hero size, and the third script's plan notes say "the one scan of it is too small to read". Find a source that says the phrase is on Codex Atlanticus f. 71r (the Commons description of the file, or the Ambrosiana's catalogue). If no source says so, this scene is cut and the epilogue goes from scene 7.4 to scene 7.6. Do not show a ring round a scribble and tell the reader what it says on trust.

At 180 pixels the word will be small. That is intended. Do not enlarge it past 1.5 times native.

## Scene 7.6: the last leaf

Sheet `water-sheet`, the sheet the site opened on, whole, already drawn.

| Moment | What happens |
| --- | --- |
| `end-sheet` | The water sheet, whole. **New:** "This is where you came in." |
| `end-count` | Text, three short lines, **New**, each a fact already sourced in the chapters: fewer than twenty paintings firmly his; no book published in his lifetime; thousands of pages, and about two thirds lost |
| `end-phrase` | His words, large, alone: "Tell me if anything was ever done." Richter 1365 |
| `end-answer` | **New:** "Something was." Then nothing. **Audit:** this is the one sentence on the site that answers him. Tiago rejected "Ask him" because Leonardo is not answering, and this is the reverse: the reader answering Leonardo. It may be the right last line or it may be too neat. Build it, and put the question to Tiago at review with the alternative, which is to end on the phrase alone |
| `end-blank` | As the reader scrolls on, the ink leaves the sheet in the reverse of the order it came, over 3 seconds, until only his paper is left. The stage is full height again, as on the first screen. This is the only time anything un-draws |
| `end-foot` | On the blank paper, three quiet links in italic: "Begin again", "The sources", "About this book". Under them the credits line and nothing else |

The site began on blank paper and ends on the same blank paper.

With reduced motion the sheet does not un-draw. It is replaced by the paper with a 150ms fade.

## The about page

`/about`, new, linked only from the last leaf and the foot. About 250 words:

- What the site is and is not.
- That every quotation of his is from Jean Paul Richter's translation of 1883 (confirm the year from the Gutenberg text's title page), by paragraph number.
- That the order in which the drawings appear is ours.
- That the images are public domain scans from Wikimedia Commons, with the holding institution credited, and a link to the credits.
- That legends are labelled.
- Who made it: Tiago's name and a link, as he wants it. Ask him for the wording. No mention of any model or tool unless he asks for it.

## Done when

- A reader who stops scrolling at the end has been told what became of the pages and feels the book has closed.
- Every sentence in the epilogue has a source entry.
- The last screen is his paper, three links, and nothing else.
- If the pen-trial scene could not be sourced, it is absent, and the epilogue still works without it.
