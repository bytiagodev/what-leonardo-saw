# Engine notes

What is worth keeping from the first four builds: how the self-drawing works, what was measured on each sheet, and what broke. Nothing here is about design. The rules are in `docs/rules.md` and `CLAUDE.md`.

## 1. The sheet draws itself

Nobody recorded the order of his strokes. The engine never draws a line he did not draw. It only decides when each pixel of his real scan appears. The order is ours, and the site has to say so.

Three files per sheet, all cut from the same `main` window so they lie exactly over each other:

| File in `public/sheets/` | What it is |
| --- | --- |
| `<id>-stage-<w>.jpg` | The scan. Widths 1200, 1600, 2000, 3200, never above native. Quality 76 |
| `<id>-blank-<w>.jpg` | The same scan with his ink taken out. Same widths. Quality 80 |
| `<id>-order.webp`, `<id>-order-<w>.webp` | 8-bit greyscale, lossless, half the width of the stage file. Each value is when that pixel appears: 0 first, 254 last, 255 never (bare paper) |

### Building the files

Run in this order. Each takes sheet ids to limit it, for example `npm run blank -- water-sheet`. Settings are in `data/sheets.json`.

1. `npm run sheets`: stage images, paper tiles, `src/data/sheets.generated.json`.
2. `npm run blank`: the blanks and `src/data/blank.generated.json`.
3. `npm run order`: the order maps and `src/data/order.generated.json`. `-- --stills <id>` also writes frames at 25, 50 and 75% to `tmp/order/`, with no browser needed.

**Finding the ink** (`scripts/lib/ink.mjs`, shared by blank and order so they agree on every pixel). Lightness, or the darkest of the three channels where `inkChannel` is `min` (blue paper), is compared with a wide blur of itself, sigma 1.5% of the width. Ink is what is darker than that paper, as a soft mask from 0 to 1.

| Setting | Value that passed | Meaning |
| --- | --- | --- |
| `inkFloor` | 3 (Vitruvian Man 7: its paper is speckled) | Difference from the paper where ink starts |
| `inkCeil` | 22 | Difference that counts as full ink |
| `inkGrow` | 4 pixels at 2000 wide | Border round the ink, also treated as ink |
| `inkDensity` | 16 pixels at 2000 wide | Blur that finds dense hatching, treated as ink throughout |

These are the defaults in the code. The header comment of `build-blank.mjs` still lists older ones (6, 28, 2).

**The blank** (`scripts/build-blank.mjs`). Ink is filled by push-pull inpainting: halve the image again and again, keeping only clean paper, then come back down filling the holes. The fill comes from the nearest real paper, however far away. Grain from the sheet's own paper tile is then added at the strength measured on its clean paper, because the fill alone looks blurred. Clean paper stays exactly the scan.

- Without the density rule the gaps inside hatching count as paper, and a ghost of the drawing stays.
- Brown wash is not ink and stays in the blank as a stain.
- `blank: 'inpaint'` is used by every drawing except Imola. `none` (fades up, no drawing): Imola, the four paintings, the giant crossbow print. Imola's coloured town left a clean disc in the blank. `tile` exists as a fallback and no sheet needed it.
- `-- --debug` is meant to write masks and comparisons to `tmp/blank/`. As read in the code it now fails: it uses `ink`, which `blankOf` no longer takes from `inkAndWeight`.

**The order map** (`scripts/build-order.mjs`). `draw` in `data/sheets.json` lists regions in drawing order: `rect` in original pixels, `as`, `angle` (0 left to right, 90 downwards, 180 right to left) and `share` of the time. Shares add up to 1.

- A stroke is a connected piece of ink above 0.35. It belongs whole to one region, by its centre, and to the smaller region where two overlap. Cutting strokes at a region's edge shows a straight wipe.
- `drawing`: start time is 70% place along the angle and 30% boldness (outlines before hatching), with a small seeded scatter. Each stroke runs along its long axis from its upper right end.
- A stroke bigger than 3% of its region grows along itself by distance measured inside the ink. Cutting it into cells showed little squares.
- `writing`: line bands are found by raising a threshold until no band is taller than 62 pixels at 1440 wide (a lower threshold merges two lines). Lines go top to bottom, right to left, and each letter or joined word appears whole.
- `paper` (share 0): there from the start. Used for a stain whose hard edge passes as ink, as on the pen-trial sheet.
- Edges, halos and gaps take the time of the nearest stroke. Without this a pale ghost arrives before each stroke.
- `orders` holds a second order of the same sheet. It needs its own blank, `<id>-<name>-blank-<w>.jpg`, which keeps the `paper` regions as scanned.

### The player

`src/scripts/draw.js` has no dependencies; its API is at the top of the file. A WebGL 1 canvas lies over the ordinary `<img>`. The shader shows the blank wherever the order is still ahead of time `t`: `alpha = smoothstep(t - 0.012, t, order)`, premultiplied. If anything fails the finished sheet is simply there.

- Time runs linearly. The pacing is in the map. Durations used: 3000ms by default, 6600ms for the water sheet after 400ms of blank paper.
- `t` starts just past 0.012, or a `paper` region is covered on the first frame.
- It starts when the stage is pinned and 60% on screen, once per sheet per visit (`sessionStorage`), and finishes in 400ms if the reader moves on.
- It gives up 2.5 seconds after both the reader and the scan are there. Do not retry: a retry loop kept hiding the scan.
- It is skipped with reduced motion and with a software renderer.
- `?draw=0.4` freezes every sheet at 40%, `?draw=0` at blank. `?soft` lets it run in software, for headless checks.
- The blank is fetched at three quarters of the pixels of the first view and the order at half, never at the size of the closest view. Textures are capped at 2048 on phones and 4096 elsewhere.
- For a sheet that must not flash finished first: an inline blank under the image until the canvas has its first frame. A 64 pixel JPEG showed its blocks when scaled up. A 128 pixel WebP at quality 92 (about 1 KB) does not.

### The camera

`viewFor` in `src/scripts/view.js` is pure and tested in `tests/view.test.mjs`. It fits a rectangle in the stage, keeps the `main` window covering the stage, clamps at its edges, and never goes above 1.5 times native. The cap always wins. `src/scripts/stage.js` applies the result to one transformed layer laid out in original pixels, so image, canvas and marks line up with no arithmetic.

- The file limits the zoom as well as the scan: a 3200 pixel file of a 4686 pixel window can go to 1.02, not 1.5 (`capFor`).
- On a wide stage the height decides the zoom. Draw rectangles tight round the thing named.
- A thing at the sheet's edge cannot be centred, because nothing outside `main` is shown. A portrait sheet cannot be seen whole while it covers a wide stage.
- A move takes 900ms plus 0.25ms per screen pixel, 1400ms at most. Beyond 1.5 stage widths it pulls back in the middle. A new target starts from the current computed transform.

## 2. The sheets, measured

All numbers are original pixels of the file in `originals/`, as `x, y, width, height`, or `x a to b` for a span. If a source file is replaced, measure that sheet again. `main` windows, smaller windows and drawing regions are kept in `data/sheets.json`.

To measure: `node scripts/research/grid.mjs originals/<file> tmp/<name>.jpg [x y w h]`, open the image, read the numbers. Never guess: the first marks were guessed and landed on empty paper.

### Size, shelfmark and window

| Sheet id | Scan | Shelfmark | `main` window |
| --- | --- | --- | --- |
| `water-sheet` | 2000 x 1514 | Royal Collection RCIN 912579 | 100, 115, 1770, 1280 |
| `dimmi-pen-trial` | 2000 x 2741 | Codex Atlanticus f. 71r, Ambrosiana | 600, 620, 1340, 820 |
| `armoured-vehicle` | 2500 x 1794 | British Museum 1860,0616.99 | 140, 125, 2100, 1470 |
| `giant-crossbow` | 3287 x 4096 | Codex Atlanticus, printed facsimile of 1894 | 420, 1760, 2440, 1900 |
| `golden-horn-bridge` | 786 x 534 | Manuscript L ff. 65v to 66r, Institut de France | 10, 10, 764, 512 |
| `parachute` | 2000 x 2687 | Codex Atlanticus f. 1058v | 40, 40, 1917, 2603 |
| `aerial-screw` | 1683 x 2303 | Manuscript B f. 83v, Institut de France. Photo Luc Viatour | 70, 620, 1551, 960 |
| `diving-gear` | 4960 x 3560 | Codex Atlanticus f. 1069r | 75, 190, 4686, 3224 |
| `todo-list` | 1234 x 1772 | RCIN 919070 verso | 20, 20, 1195, 1735 |
| `imola` | 6164 x 4545 | RCIN 912284 | 60, 120, 6044, 4000 |
| `saint-jerome` | 2024 x 2822 | Pinacoteca Vaticana | whole scan |
| `adoration` | 3856 x 3656 | Uffizi | whole scan |
| `sforza-horse` | 2760 x 2268 | RCIN 912358 | 46, 46, 2659, 2167 |
| `anatomy-treatise` | 1567 x 2250 | RCIN 919008 verso | 31, 73, 1502, 2105 |
| `last-supper` | 5381 x 2926 | Santa Maria delle Grazie, Milan | whole scan |
| `mona-lisa` | 7854 x 11498 | Louvre | whole scan |
| `anghiari-study` | 3811 x 3920 | Museum of Fine Arts, Budapest | 150, 150, 3480, 3360 |
| `brain` | 1637 x 1256 | RCIN 919127 | 44, 25, 1550, 1203 |
| `aortic-valve` | 1253 x 1698 | RCIN 919082 | 60, 15, 1150, 1630 |
| `shoulder-neck` | 3951 x 5671 | RCIN 919003 | 165, 99, 3609, 5479 |
| `foetus` | 2289 x 3136 | RCIN 919102 | 95, 57, 2102, 3029 |
| `vitruvian-man` | 2258 x 3070 | Gallerie dell'Accademia, Venice | 60, 50, 2140, 2960 |
| `codex-arundel` | 2758 x 2062 | British Library, Arundel MS 263, ff. 174v to 175r | 75, 60, 2620, 1950 |
| `codex-leicester` (not in `sheets.json`) | 558 x 749 | Codex Leicester, one page | too small to use large |

### Where things are

Items marked * come from the fourth build's content files, not from the measuring log. Check them on a grid before relying on them. A ring is `centre x, centre y, radius x, radius y`.

| Sheet | Features |
| --- | --- |
| `water-sheet` | Old man 230, 170, 800, 900. Paper starts at x 100, y 125 *, so the window clear of the mount is 106, 130, 1758, 1265 *. Note x 1028 to 1508, y 1005 to 1400 *, with a water study's tail in its top right corner. Empty paper: top centre (used 490 wide from 700, 150) * and the gap between man and water (used 205 wide from 1008, 505) * |
| `dimmi-pen-trial` | The word, about x 1115 to 1235, y 845 to 930. At most 180 pixels wide on screen |
| `armoured-vehicle` | Open vehicle x 210 to 825, y 1080 to 1365, ring 515, 1222, 350, 178. Closed vehicle 1260, 930, 800, 420. Notes: under the chariot 450, 680, 1300, 82 *; above the open vehicle 230, 985, 580, 52 *; under it 130, 1400, 700, 82 *; under the closed one 1280, 1385, 660, 90 * |
| `giant-crossbow` | Man on the carriage x 2095 to 2190, y 2835 to 3040, ring 2142, 2938, 95, 140. Working parts 500, 2850, 2300, 720 |
| `golden-horn-bridge` | Bridge from above and the side x 20 to 393, y 65 to 250, ring 210, 160, 195, 108 |
| `parachute` | Pyramid and man x 1530 to 1775, y 660 to 1025, ring 1652, 845, 165, 235 |
| `aerial-screw` | Sail 640, 960, 680, 320. Platform x 820 to 1122, y 1347 to 1403, ring 972, 1376, 190, 60 |
| `diving-gear` | Float x 100 to 310, y 925 to 1000, ring 205, 962, 138, 64. Tube down x about 190, y 925 to 2005. Man's head x 160 to 595, y 1855 to 2230, ring 380, 2045, 250, 210 |
| `imola` | Streets 2300, 1500, 1800, 1050. Fortress ring 1672, 2490, 330, 310 *. Central crossroads ring 3040, 2205, 190, 150 * |
| `saint-jerome` | Head about x 995 to 1332, y 506 to 826. Bare ground 900, 1900, 1000, 700 |
| `adoration` | Background in underdrawing only 450, 450, 1900, 1050. Horsemen fighting, upper right 2400, 650, 1250, 700 * |
| `sforza-horse` | Head and rider 275, 90, 2370, 1300. Rider ring 1660, 520, 270, 400 * |
| `anatomy-treatise` | The arm turning, from the right: rings 1290, 1070, 240, 195 *; 963, 1060, 230, 195 *; 200, 1060, 195, 195 *. Small star ring 1308, 1868, 150, 135 * |
| `last-supper` | Lost paint, lower left 150, 2380, 1900, 520 |
| `mona-lisa` | Face 2800, 1600, 1900, 2200 |
| `anghiari-study` | Shouting mouth ring 1560, 2610, 400, 330 * |
| `brain` | Brain cut and opened, top middle 660, 90, 560, 640. Shape of the hollow chambers, upper left, ring 314, 341, 200, 110 *. Feathery growth found in cows, ring 559, 928, 130, 115 * |
| `aortic-valve` | Vessel of the glass model x 908 to 1138, y 63 to 501, ring 1022, 290, 150, 250. Crumpled flaps ring 615, 100, 180, 62. Diagrams down the left 60, 30, 330, 800. Heart in section, with eddies 820, 780, 420, 560 *. Wall drawn wrong ring 965, 1018, 90, 55 *. Paper starts at y 8 to 12 * |
| `shoulder-neck` | Head 1500, 100, 950, 780. Lower views 165, 3400, 3609, 1500 |
| `foetus` | Child in the womb 60, 760, 1400, 1340. Cow's placenta, drawn apart, ring 1400, 590, 310, 190 * |
| `vitruvian-man` | Writing above the figure 60, 60, 2140, 420. The last line of writing below ends at y about 2960. Navel ring 1122, 1445, 60, 55 * |
| `codex-arundel` | Row of small drawings, middle, ring 1715, 1050, 330, 370 * |

### Do not claim

- `water-sheet`: nobody knows whether the man and the water belong together. The note is Richter 389, water moving like hair.
- `dimmi-pen-trial`: the Ambrosiana lists the word "Dimmi" for this side and dates it 1485. No opened page says this sheet was a pen trial.
- `armoured-vehicle`: the English of its notes is the British Museum's. His note says eight men, not Wikipedia's four.
- `giant-crossbow`: it is a print, so it is grey. Say it is a facsimile. No opened source says which drawing is the catch.
- `parachute`: Richter 1126 was once labelled as written on this sheet. Check his note for the manuscript first.
- `imola`: no opened source says which margin note is Richter 1050, the one about Bologna.
- `todo-list`: catalogued as "Miscellaneous notes and anatomical sketches c.1508-10". No opened source puts Richter 819 or 1448 on it.
- `brain`: the big drawing is a brain cut in half and opened, not "the chambers from above". Its wax note is not in Richter; the English is the Royal Collection's.
- `aortic-valve`: the drawings down the left are diagrams of a three-flapped valve's geometry, not "the valve open and closed".
- `shoulder-neck`: mostly drawn from a living model, says the Royal Collection. Not "with the skin left off".
- `vitruvian-man`: no opened source explains the scale under the figure. Its writing is Richter 343.

## 3. What broke

### Facts

- An RCIN was invented for the shoulder sheet ("919001") and had to be removed. Shelfmarks come from the Commons file page or the holder's page, nowhere else.
- Not found in Richter: "learning how to die", "desire to know", "O writer, with what words". Battle painting is there, as Richter 601, but not as the phrase "represent a battle". If `node scripts/research/richter.mjs find` cannot find a line, do not use it.
- Read the whole paragraph. Richter 796 opens "I wish to work miracles" and holds the dissection passage further in.
- The Gutenberg text has slips: 0 for O, l for 1, paragraph 1301 printed as 1031. The tool also stops early on the will (1566); read `originals/richter.txt`.
- Unsourced lines are usually one of four kinds: what he felt, superlatives, "he never", round numbers.

### Shell and files

- JavaScript with template literals or apostrophes passed to `node -e` or a heredoc is eaten by the shell (`href={}` appeared in generated files). Write a file and run it.
- Git Bash turns an argument starting with `/` into a Windows path. Pass `inventions`, not `/inventions`.
- `git clean` once deleted uncommitted scripts. `originals/`, videos, `CLAUDE.md` and `docs/fable-brief.md` are not in git. `npm run images` fetches the originals again.
- Spreading a big array into `Math.min` or `Math.max` overflows the stack. Use a loop.

### Images and sharp

- `sharp(...).extract().stats()` ignores the crop. Extract to a buffer, then take its stats.
- Blurring a one-channel raw image can return more channels. Pick the channel by `info.channels`.
- Estimate paper with a wide blur. A maximum filter comes out too bright.
- Measure paper tone from pixels between the 50th and 95th percentile of brightness, or ink drags it down.
- With `srcset`, `naturalWidth` is in CSS pixels. For file pixels, load a fresh `Image` of `currentSrc`.
- Mirrored paper tiles look like damask. Tiles are 2048 square, made of small pieces turned at random with low frequencies removed. A tone difference over 3 levels between scan and tile shows as an edge.

### WebGL and loading

- Decode with `fetch` then `createImageBitmap(blob, { colorSpaceConversion: 'none' })`, and turn `UNPACK_COLORSPACE_CONVERSION_WEBGL` off. An `<img>` upload decodes on the main thread (150 to 250ms frames), and a colour profile would change the order values.
- Upload each texture in its own task and compile shaders in parallel. Freeing a context takes tens of milliseconds, so do it when idle.
- Do not create a trial context to test for WebGL: it cost half a second. Software rendering is refused by renderer name, because the browser flag is not always honoured.
- `img.decode()` can wait forever in a background tab. Race it with a timeout.
- Uncover ink only once the scan beneath has loaded, or the reader sees bare paper.
- Fetch for what is on screen or just ahead, and paper tiles after sheets. A lazy image with `display: none` is not fetched. Choose files for a screen density of at most 2.
- Swapping in a sharper image before the reader's first input counts as a late largest paint. Wait for the first move.

### Layout

- Sticky fails if any ancestor has `overflow` or a transform. Use `svh` for heights on phones.
- The active place can change with no scroll, when an image or font arrives. Recheck with a `ResizeObserver`, on `load`, and when fonts are ready.
- With `cursor: auto` the text cursor vanishes over mid-tone paper, because Windows draws it by inversion. The site sets `cursor: default` on the body.

### Checking

- A hidden browser pane or tab runs no animation frames, so nothing plays. Use a visible window, or Edge driven by puppeteer-core (`tmp/tools`, not in git).
- Software rendering (SwiftShader) is fine for stills and useless for timing.
- Headless Edge can exit before the screenshot is written. `scripts/shoot.mjs` waits and retries. It shoots a blank page at a chapter address, because the page is hidden until it has moved.
- Narrow screenshots fail above about 6000 pixels tall. Shoot long pages in parts.
- A still does not test motion, a mouse or a keyboard. Watch it run and use it.
