# 07. The sheets

Every image the site has, with what is known about it and the coordinates already measured. All coordinates are in **original pixels of the file in `originals/`**, written `x, y, width, height` for rectangles.

`originals/` is not in git. If it is empty, run `npm run images`, which fetches each file from Wikimedia Commons as pinned in `data/images.json`.

## Rules for this catalogue

- **Measured** means it was read off a grid cut from the scan. **Converted** means it was worked out from the third version's marks and must be checked. **To measure** means nobody has looked yet.
- To measure: `node scripts/research/grid.mjs originals/<file> tmp/<name>.jpg [x y w h]`, open the output, read the numbers. Zoom in with a smaller window for small things.
- Never write a coordinate you did not read off a grid. The third version's first marks were guessed and landed on empty paper.
- What a sheet shows must come from looking at it and from a source. Do not describe a part of a sheet you have not looked at through the grid tool. Do not say what his handwriting on a sheet says unless a source gives the translation for that sheet.
- 1.5 times native is the limit. The table gives each scan's size so you can see what is possible.

## Summary

| Id | Scan size | Kind | Chapter | Draws itself | Notes |
| --- | --- | --- | --- | --- | --- |
| `water-sheet` | 2000 x 1514 | Drawing | Opening, VI, Epilogue | Yes: must work | The hero |
| `dimmi-pen-trial` | 2000 x 2741 | Drawing | Epilogue | Try | The real word, very small |
| `armoured-vehicle` | 2500 x 1794 | Drawing | I | Yes | The sheet Tiago loved |
| `giant-crossbow` | 3287 x 4096 | Printed facsimile, grey | I | No: it is a print | Fade up |
| `golden-horn-bridge` | 786 x 534 | Drawing, tiny scan | I | Try | Cannot fill a wide stage |
| `parachute` | 2000 x 2687 | Drawing | I | Yes | |
| `aerial-screw` | 1683 x 2303 | Drawing | I | Yes | |
| `diving-gear` | 4960 x 3560 | Drawing | I | Yes | Large sheet, we use its left side |
| `todo-list` | 1234 x 1772 | Handwriting | II | Yes | Not yet in `sheets.json`. Look at it first |
| `imola` | 6164 x 4545 | Coloured map | II | Lines only, or fade | Very large |
| `saint-jerome` | 2024 x 2822 | Painting | III | No | |
| `adoration` | 3856 x 3656 | Painting | III | No | |
| `sforza-horse` | 2760 x 2268 | Metalpoint on blue | III | Probably not | |
| `anatomy-treatise` | 1567 x 2250 | Drawing | III | Yes | |
| `last-supper` | 5381 x 2926 | Wall painting | III | No | |
| `mona-lisa` | 7854 x 11498 | Painting | III | No | |
| `anghiari-study` | 3811 x 3920 | Chalk | III | Try | |
| `codex-leicester` | 558 x 749 | Handwriting | IV | No: too small | See note |
| `brain` | 1637 x 1256 | Drawing | IV | Yes | Moves here from chapter II |
| `aortic-valve` | 1253 x 1698 | Drawing on blue | IV | Yes | |
| `shoulder-neck` | 3951 x 5671 | Drawing | V | Yes | |
| `foetus` | 2289 x 3136 | Ink, chalk, wash | V | Try | |
| `vitruvian-man` | 2258 x 3070 | Drawing and writing | VI | Yes | Already works for the writing |
| `codex-arundel` | 2758 x 2062 | Handwriting | VI or Epilogue | Try | Not yet in `sheets.json`. Look at it first |

Three files are fetched but unused: `todo-list` (Royal Collection RCIN 919070 verso, "Miscellaneous notes and anatomical sketches c.1508-10" by its Commons title), `codex-leicester`, and `codex-arundel` (ff. 174v to 175r by its Commons title). Look at each through the grid tool, read its Commons description page, and only then decide what it can honestly be used to show.

## Sheet by sheet

### `water-sheet`

- **What it is:** Royal Collection RCIN 912579. An old man seated with his chin on his hand, at the left. At the right, four studies of water curling into eddies past a board, with a note in mirror writing beneath. Nobody knows whether the two drawings belong together.
- **His note:** Richter 389, on water moving like hair. Checked.
- **Windows (measured):** `main` 100, 115, 1770, 1280. `man` 230, 170, 800, 900.
- **Open paper (measured by eye on the grid):** top centre, and the gap between the man and the water. The title "Dimmi" sits in the top centre. The phrase sits in the gap. Nothing else goes on the sheet.
- **To measure:** each of the four water studies, the board in the stream, and the block of handwriting (for `hands` and for a `writing` region).
- **Drawing order (proposal):** the man first, from his head down; then the water studies from the top; then the note, written right to left; then our title and phrase.
- **Why it is the hero:** his drawing and his writing are both in view and both legible, and the sheet has open paper for the title.

### `dimmi-pen-trial`

- **What it is:** Codex Atlanticus f. 71r, Biblioteca Ambrosiana. Sketches of two ladders, a knot pattern, parts of machines. Above one ladder, small, the word in his mirror writing.
- **Windows:** `main` 600, 620, 1340, 820. `word` 850, 760, 560, 560.
- **The word (measured):** at about 1115 to 1235 across and 845 to 930 down. It is about 120 pixels wide in the scan, so at most 180 on screen.
- **Verdict already reached:** too small to be a hero. It was tried and Tiago could not read it. In the epilogue it is used at its true small size with a ring round it, and the smallness is the point.
- **To verify before use:** that this word on this sheet is the phrase. The third version says the one scan of it is "too small to read". The claim that he wrote the phrase to try pens rests on Richter 1365 and 1366 and their notes. Do not claim more about this sheet than Richter or the Ambrosiana's description supports.

### `armoured-vehicle`

- **What it is:** British Museum 1860,0616.99. Above, a chariot with turning scythes. Below, the armoured vehicle twice: left with its cover off showing four wheels and gears, right closed, moving and firing in dust.
- **Windows (measured):** `main` 140, 125, 2100, 1470. `closed` 1180, 860, 880, 640. `open` 150, 980, 760, 560. `strip` 140, 780, 2100, 770.
- **Mark (measured, task 6):** ring round the open vehicle, centre 515, 1222, radii 350 by 178, turned minus 3. The open vehicle spans x 210 to 825, y 1080 to 1365; the converted ring (522, 1207, 324 by 152) sat on the hull.
- **Views (measured, task 5 and 6):** closed 1260, 930, 800, 420. Open, with room for its ring, 140, 1010, 750, 420.
- **To measure:** the scythed chariot; the cannon round the rim of the closed view; any handwriting on the sheet.
- **Do not claim** what the writing on this sheet says unless the British Museum's catalogue entry is opened and gives it.

### `giant-crossbow`

- **What it is:** a printed facsimile of 1894 of a Codex Atlanticus sheet, which is why it is grey. A huge bow on a wheeled carriage with a man standing on it for scale. Working parts drawn round it.
- **Windows:** `main` 420, 1760, 2440, 1900. `detail` 420, 2060, 2440, 1560.
- **To measure:** the man on the carriage (the scale), the winding gear, the trigger catch.
- **Paper:** it has none of its own. It borrows the armoured vehicle's paper and sits on it as a print with its own edge. Say in the text that it is a facsimile.

### `golden-horn-bridge`

- **What it is:** Manuscript L, ff. 65v to 66r, Institut de France. Two pages of a pocket notebook. Top left, a single-span bridge from above and from the side.
- **Windows:** `strip` 8, 8, 770, 518. `near` 10, 50, 400, 250.
- **Mark (converted, check):** ring centre 204, 158, radii 200 by 112, turned minus 2 degrees.
- **Limit:** the whole scan is 786 pixels wide. At the cap it is 1179 on screen. It cannot be zoomed into. Show it whole, small, as the pocket notebook it is, and use marks, not moves.
- **Worth doing:** look on Commons for a larger public domain scan of these two pages. If one exists, replace the file, update `data/images.json`, and measure again.

### `parachute`

- **What it is:** Codex Atlanticus f. 1058v. A sheet of flying-machine sketches. At the right, a man hanging from a pyramid of cloth on a square frame.
- **Windows:** `strip` 560, 560, 1340, 640. `near` 1040, 620, 860, 560.
- **Mark (converted, check):** ring centre 1670, 872, radii 150 by 240, turned minus 2.
- **His words:** the third version sets Richter 1126 here under "What he wrote here". Before keeping that label, check Richter's note on 1126 for which manuscript it comes from. If it is not this sheet, change the label to "What he wrote about flight".
- **To measure:** the other winged figures, and the handwriting beside the parachute.

### `aerial-screw`

- **What it is:** Manuscript B, f. 83v, Institut de France. Photograph by Luc Viatour: check the file's licence tag on Commons is one this project accepts and note it in `CREDITS.md`.
- **Windows (measured):** `main` 70, 620, 1551, 960. `detail` 560, 950, 800, 560.
- **Mark (converted, check):** ring round the platform, centre 973, 1370, radii 170 by 56.
- **To measure:** the sail, the mast, the note beside it and the note beneath it.

### `diving-gear`

- **What it is:** Codex Atlanticus f. 1069r. A large sheet of machines. At the far left a thin tube runs from a floating disc down to the mouth of a bearded man.
- **Windows (measured):** `strip` 80, 760, 1920, 1560. `near` 80, 820, 640, 1480.
- **Marks (measured, task 6):** the float, ring centre 205, 962, radii 138 by 64, turned minus 4 (the disc spans x 100 to 310, y 925 to 1000; the converted ring sat on the word above it). The man's head, ring centre 380, 2045, radii 250 by 210, turned minus 2 (the head spans x 160 to 595, y 1855 to 2230; the converted ring cut through the face).
- **Views (measured, task 5 and 6):** the float 40, 800, 320, 230. The head 120, 1820, 520, 450, and on phones 100, 1800, 580, 500. The tube runs down x about 190 from y 925 to 2005. `main` was widened to 75, 190, 4686, 3224 so the float is inside it.
- **Limit:** on a wide stage the left column cannot be shown larger than about 0.3 times, so the two rings of the first moment are small there.
- **A natural move:** start on the float, travel down the tube, arrive at the head. This is the best single camera move on the site. Measure three or four points along the tube.
- **Do not swap this sheet.** A change to f. 909v was recommended once and reverted: the text explains this one.

### `imola`

- **What it is:** Royal Collection RCIN 912284. The town from directly above, in a circle, 1502. Streets, walls, the moat in blue, the fortress at lower left, the river.
- **Windows:** `main` 60, 120, 6044, 4000. `town` 1400, 1100, 3200, 2200. `strip` 700, 900, 4800, 1750.
- **To measure:** the fortress, the river bend, one of the margin notes (Richter 1050 is the note about Bologna: find which margin it is in from the Royal Collection page before pointing at it), the compass lines.
- **Size:** 6164 wide. Build at 1200, 2000 and 3200 only.

### `saint-jerome`, `adoration`, `last-supper`, `mona-lisa`

- Paintings. Plate leaves. They fade up. Their paper is borrowed from `anatomy-treatise` (the chapter's paper).
- **Windows:** `saint-jerome` strip 0, 330, 2024, 880. `adoration` work 200, 1500, 3450, 1560 and strip 300, 1750, 3300, 1200. `last-supper` strip 0, 330, 5381, 2150. `mona-lisa` strip 700, 1500, 6450, 2850.
- **To measure, for camera moves:** on Jerome, the worked-up head against the bare underpaint. On the Adoration, an area of pure underdrawing. On the Last Supper, an area of visible paint loss. On the Mona Lisa, the face and the landscape.
- The Mona Lisa scan is very large. Build at most 3200 wide.
- A painting is shown as a whole picture first, with its edges. Then the view may move in. It never bleeds to the screen edge as a ground.

### `sforza-horse`

- **What it is:** Royal Collection RCIN 912358. A study for the Sforza monument on blue prepared paper, in metalpoint: a rearing horse with a rider.
- **Window:** `strip` 0, 260, 2760, 1240.
- **Blank paper:** likely to fail the ghost test. Start with `blank: 'tile'`, fall back to `none`.

### `anatomy-treatise`

- **What it is:** Royal Collection RCIN 919008 verso. Muscles of the shoulder, arm and neck from several angles, with notes.
- **Window:** `strip` 0, 170, 1567, 720.
- **To measure:** each view of the shoulder, so the camera can step round them in the order they turn.

### `anghiari-study`

- **What it is:** Museum of Fine Arts, Budapest. Chalk study for the Battle of Anghiari: a warrior's head, shouting, with a second head in profile.
- **Window:** `strip` 150, 1000, 3500, 1650.

### `brain`

- **What it is:** Royal Collection RCIN 919127. About 1509. A head cut in half at the left. In the middle, the hollow chambers of the brain from above.
- **Window:** `strip` 40, 60, 1560, 640.
- **To measure:** the chambers (the result of the wax cast), the halved head.

### `aortic-valve`

- **What it is:** Royal Collection RCIN 919082. Blue paper, about 1512. Down the left, the valve open and closed. Notes in the middle.
- **Windows (measured):** `top` 30, 10, 1195, 560. `strip` 36, 560, 1180, 460.
- **Marks (converted, check):** step 2, the outline of the vessel for the glass model, ring centre 1045, 302, radii 150 by 246, with a numeral 2 near 862, 316. Step 4, the sketch of crumpled flaps, ring centre 615, 92, radii 172 by 70, with a numeral 4 near 802, 74.
- **Also on the sheet (to measure):** the valve seen from above with three flaps closed, and the drawing of the heart wall that the Royal Collection's note marks as wrong.
- **Size:** 1253 wide. At the cap, 1880 on screen. Close views will be limited: plan moves accordingly.

### `shoulder-neck`

- **What it is:** Royal Collection, Windsor. An old man's head, neck and shoulder with the muscles shown. The same body from other angles further down.
- **Credit:** "Royal Collection, Windsor". An inventory number was once invented for this sheet and had to be removed. Do not add one unless the Commons page gives it.
- **Window:** `strip` 600, 150, 3100, 1150.
- **To measure:** the head, the shoulder, the notes, and the other views lower on the sheet (the scan is 5671 tall and the third version used only the top fifth).

### `foetus`

- **What it is:** Royal Collection RCIN 919102. A child curled in an opened womb, ink and red chalk, with smaller studies and notes.
- **Window:** `strip` 40, 560, 2200, 1250.
- **To measure:** the child, the wall of the womb (the part that is a cow's, per the Royal Collection), the small studies.

### `vitruvian-man`

- **What it is:** Gallerie dell'Accademia, Venice. Writing above, the figure in circle and square, writing beneath.
- **Windows (measured):** `top` 60, 70, 2140, 400. `figure` 60, 470, 2140, 1810. `bottom` 60, 2290, 2140, 700. `strip` 150, 620, 1950, 710.
- **Paper tone:** fixed by hand to `#e7c990` so the chapter's paper matches the sheet.
- **Line bands** for both writing blocks are already in `src/data/writing.generated.json`.
- **His words:** Richter 343. Checked, and already split into pieces that match the lines.
- **To measure:** the navel (centre of the circle), the span of the arms against the square, the scale bar under the figure.

## Adding the three unused files

For each of `todo-list`, `codex-leicester`, `codex-arundel`:

1. Open its Commons page (the file name is in `data/images.json`). Record what the description says it is, and the licence tag.
2. Cut a grid and look at it.
3. Add an entry to `data/sheets.json` with a `main` window inside the sheet's edges.
4. Run `npm run sheets` and `npm run credits`.
5. Use it only for what the description supports. If the Leicester file is a page about water and not about shells, it cannot illustrate the shells. It can still stand for "the notebook this argument sits in" if a source confirms the shells argument is in the Codex Leicester.

`codex-leicester` at 558 pixels wide is too small for the stage. Search Commons for a larger public domain scan of any Codex Leicester page before using it. If none exists, the shells scene is a text leaf with no sheet, and that is acceptable: do not pad it with an unrelated drawing.

## Images worth looking for

Only from Wikimedia Commons, only files tagged public domain. Each would fill a gap in the story. None is required.

- A larger scan of the Golden Horn notebook pages.
- A larger Codex Leicester page, ideally one on shells or water.
- The draft of the letter to Ludovico Sforza (Codex Atlanticus). Chapter I is built on it and has no image of it. Note that the third version says the draft runs left to right, which bears on whether it is in his hand: say only what a source says.
- A sheet with fables or prophecies in his hand, for chapter II.
- A deluge drawing from Windsor, for chapter VI, to sit with Richter 608.
- The Turin red chalk portrait, for the opening's "who he was". It must be captioned "often called his self-portrait".
