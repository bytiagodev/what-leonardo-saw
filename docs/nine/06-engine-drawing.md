# 06. Engine two: the sheet draws itself

The reader arrives on blank paper. The drawing appears stroke by stroke, then the handwriting writes itself from right to left. Preview 2 is three stills from it.

## The honest limit

Nobody recorded the order in which he drew anything. What is known is that he was left-handed and wrote from right to left. So:

- The order of strokes is ours. The site says so once, on the opening, in one plain sentence, and again on the about page. The third version's wording is good: "The order of the strokes is ours. We know which way his hand travelled, not each movement it made."
- The engine reveals his real ink from his real scan. It never draws a line he did not draw, and never redraws or traces his work. It only decides when each of his pixels appears.
- Paintings do not draw themselves. A painting was built in layers over months, and a stroke-by-stroke reveal would be invention. Paintings fade up from paper in 600ms.

## What exists already

- `scripts/build-writing.mjs` makes a blank-paper version of a strip of handwriting and finds the line bands. Ink is found as "darker than a wide blur of the strip". Ink pixels are filled from the blur of the surrounding paper, normalised, with noise added.
- `src/components/Writing.astro` laid the blank over the real strip on a canvas and cleared it line by line. Removed in task 10: the page is now a scene on the player, and `?write=` went with it (`?draw=` replaces it).
- It works on light pages of handwriting. It was only ever applied to the Vitruvian page.
- In the `bozzetto` folder (a sibling of this repo), `src/thread/` and `dimmi-vitruvian-prototype.zip` hold an earlier prototype's ink engine: `renderer.js`, `shaders.js`, `timeline.js`. It revealed strokes along their direction with a WebGL shader. Read it for ideas before writing the player. Do not copy its structure: it was built as a film that the reader watched, and that was rejected.

## The design

Three files per sheet, made at build time, and one small WebGL player.

| File | What it is |
| --- | --- |
| `<id>-full-<w>.jpg` | The scan, as now |
| `<id>-blank-<w>.jpg` | The same scan with his ink taken out: stains, foxing and paper tone left in |
| `<id>-order.webp` | An 8-bit greyscale image, lossless WebP (half the size of PNG; lossy would flicker). Each pixel's value is when that pixel appears: 0 first, 254 last, 255 never (bare paper) |

The player draws the blank image over the real one, and makes the blank transparent wherever `order < time`. As time runs from 0 to 1 the ink appears in the order the map says. The real image underneath is an ordinary `<img>`, so if anything fails the reader sees the finished sheet.

Why an order map and not a list of strokes: it needs no vector tracing, it costs one texture lookup per pixel, the order can be edited as a picture, and exactly the same player handles drawing and handwriting.

## Build step 1: find the ink

For each sheet marked `kind: 'drawing'`, at the largest build width:

1. Convert to a single lightness channel. On blue paper use the minimum of the three channels, so both dark ink and red chalk register. (Check channel handling: `sharp` returned a multi-channel buffer from a blur of a one-channel raw image during the last build. Pick the channel explicitly.)
2. Estimate the paper: a blur with radius about 3% of the image width. Do not use a maximum filter. It estimated too bright last time.
3. `ink = clamp((paper - pixel - t0) / (t1 - t0))` with `t0` about 6 and `t1` about 28 on a 0 to 255 scale. This gives a soft mask from 0 to 1. Tune `t0` per sheet in `data/sheets.json` (`inkFloor`), because stained sheets need a higher floor.
4. Stains are large and soft. Ink is thin and sharp. Remove from the mask anything that survives a blur of radius 12: `ink = ink * (1 - smoothstep(blur12(ink)))` loses broad stains but also loses dense hatching, so apply it only where the local gradient is low. Simpler and usually enough: keep step 3 and raise the floor.
5. Save the mask as a debug image in `tmp/` and look at it. You must be able to recognise the drawing in the mask and see no stains in it.

## Build step 2: make the blank paper

This is the hard part, and preview 2 failed it: where ink was dense, a ghost of the drawing remained.

Why the ghost appears: filling ink from "a blur of nearby paper" works when there is paper nearby. Inside dense hatching there is none within reach, so the fill is made of other ink.

Use pyramid inpainting (push-pull), which fills from however far away the nearest real paper is:

1. Start with the image and a weight: `w = 1 - dilate(ink, 2px)`, so weight is 1 on clean paper and 0 on ink and on a two-pixel border round it (the border carries the ink's soft edge and its halo).
2. **Push:** build a pyramid by halving. Each level's colour is the weighted average of its four children, and its weight is the clamped sum. Continue until every pixel at the top level has weight.
3. **Pull:** go back down. Where a pixel's weight is below 1, blend in the level above (upsampled smoothly) by `1 - w`.
4. The result is the scan with every inked pixel replaced by a smooth interpolation of the true paper around it, at whatever distance that paper was. Stains that the ink crossed are continued through.
5. The filled areas are too smooth. Add grain: take the high-pass of the sheet's paper tile (already made by `lib/paper.mjs`), and add it only where `w < 1`, at the amplitude measured from the clean paper.
6. Feather: final blank = `mix(original, filled, smooth(1 - w))`, so untouched paper is byte-for-byte the scan.

Then judge it, per sheet, by eye:

- **The test:** show the blank at full stage size to someone (or look at it fresh) and ask what the drawing is. If it can be guessed, it fails.
- **If it fails,** raise the dilation to 4 or 6 pixels and lower the ink floor, and try again.
- **If it still fails** (likely for the Sforza horse's metalpoint on prepared blue paper, the foetus's wash, and the Imola map's colour), use the fallback below. Do not ship a ghost.

**Fallback for sheets that cannot be cleaned:** the blank is not derived from the scan. It is the sheet's paper tile, tinted to the sheet's tone, with the scan's low frequencies (a blur of radius 60 of the *inpainted* result) multiplied in so large stains are still where they will be. The reveal then ends with a 500ms cross-fade from this blank to the true scan, because fine paper detail will not match exactly. Used well, this cannot be told from the real method.

Record in `data/sheets.json` which method each sheet uses (`blank: 'inpaint' | 'tile' | 'none'`). `none` means the sheet fades up like a painting. A few sheets on `none` is acceptable. The opening sheet on `none` is not.

## Build step 3: make the order map

The order map decides what appears when. It is built from regions listed by hand, in drawing order, in `data/sheets.json`:

```json
"draw": [
  { "rect": [120, 300, 760, 900],  "as": "drawing", "angle": 60,  "share": 0.45 },
  { "rect": [900, 280, 820, 700],  "as": "drawing", "angle": 20,  "share": 0.35 },
  { "rect": [1180, 1010, 420, 190], "as": "writing", "share": 0.20 }
]
```

- `rect` is in original pixels: `[x, y, width, height]`.
- Regions appear in list order. `share` is the fraction of the total time each gets, and they must add up to 1.
- Ink outside every region appears with the nearest region.

Inside a `drawing` region:

1. Label connected components of the ink mask (threshold 0.35). Each component is roughly a stroke or a clump of touching strokes.
2. Give each component a start time by projecting its centroid onto the region's `angle` (the direction of travel across the region). Add a small seeded random offset (up to 4% of the region's span) so strokes do not appear in a perfectly straight front.
3. Within a component, order pixels along the component's own long axis (from principal component analysis of its pixels), so a stroke appears along its length. Choose the end that is nearer the upper right as the start, a left-hander's pulling stroke.
4. A component's duration is in proportion to its length, with a floor, so a long outline takes longer than a dot.
5. Very large components (a whole figure joined by touching lines) would appear as a slow wipe. Split any component bigger than 3% of the region by a watershed on the distance transform, or simply by a grid of 48-pixel cells, and treat each piece as a component.
6. Outlines before shading: order components by thickness times darkness (bold contour first, light hatching later) within each band of the projection. This single rule makes the reveal look drawn, not scanned. Weight it at about 30% against the projection.

Inside a `writing` region:

1. Find the line bands exactly as `build-writing.mjs` does (raise the row threshold until no band is taller than about 62 pixels at 1440 design width).
2. Lines appear top to bottom. Inside a line, time runs from the right edge to the left.
3. Connected components (letters and joined words) each appear whole within about 80ms of their right edge, so letters are not sliced by a moving wall. This is the difference between writing and a wipe.

Finally:

- Scale all times into 0 to 254 across the regions by their shares.
- Paper pixels (ink mask below 0.1) get the value of the nearest ink pixel, found by a dilation of the time image. This puts each stroke's soft edge and halo in step with its core.
- Blur the map by one pixel so the leading edge is soft.
- Save as PNG. Do not save as JPEG: compression artefacts become flicker.

Sizes: the order map can be half the resolution of the image. The blank must be the same resolution as the image it covers.

## The player

One small module, `src/scripts/draw.js`, with no dependencies.

```
play(stageEl, { blankSrc, orderSrc, duration, from = 0 })  ->  { finished: Promise, skip(), seek(t) }
```

- A `<canvas>` inside `.stage-cam`, the same size and position as the image, so it moves with the camera.
- WebGL 1 is enough. Two textures: blank and order. One uniform: `t`.
- Fragment shader, in words: read `o` from the order map. `a = smoothstep(t - edge, t, o)` where `edge` is about 0.012. Output the blank's colour with alpha `a`. Where `o` is 1.0 (never), output alpha 0 from the start, since the blank equals the scan there anyway.
- Premultiplied alpha, `gl.blendFunc(ONE, ONE_MINUS_SRC_ALPHA)`.
- Drive `t` with `requestAnimationFrame` from 0 to 1 over `duration`. Linear. The order map already holds the pacing.
- When finished, remove the canvas and free both textures.
- If WebGL is not available, or either file fails to load within 2.5 seconds, do not show the canvas: the sheet is simply there. Never leave a reader looking at blank paper.

### When it runs

- A scene's sheet starts drawing when the stage pins and at least 60% of it is in the viewport.
- Before that moment the canvas already covers the image with `t = 0`, so the reader scrolls onto blank paper. The files for the next scene are fetched when it is within two screens.
- It runs once per sheet per visit (keep the ids in `sessionStorage`). On a second pass the sheet is already there.
- It never blocks. If the reader moves on to the second moment before it ends, it finishes in 400ms from wherever it is. The camera may move while it runs: both are on the same layer.
- The scene's first moment text should be readable while it draws, and should be about the whole sheet.
- The opening is the one place it is given time: 5 to 7 seconds, with the title appearing only at the end (see `08-chapters/0-opening.md`).
- Reduced motion: no canvas at all.
- `?draw=0.4` freezes every sheet at 40% and `?draw=0` at blank, for screenshots. Keep the old `?write=` working or remove it everywhere.

### The written page in chapter VI

`Writing.astro` becomes a scene like any other, using the same player and an order map with `writing` regions. The English "pieces" that kept pace with the lines become the scene's moments. Two changes fix Tiago's complaints:

- It starts on its own when in view.
- The English is not shown faded ahead of the handwriting. A line of English appears when its line of handwriting has finished. Nothing waits half-visible.

## Performance budget

- Opening sheet: blank and order for the first view under 450 KB together at phone width, under 1.1 MB at desktop width. Use quality 80 JPEG for the blank. The order PNG compresses well because it is smooth within strokes.
- First frame of the opening must be the blank paper, not the finished sheet flashing first. So the opening's canvas is shown from an inline low-resolution blank (a 40-pixel-wide blur as a data URI, scaled up) until the real blank decodes, and the `<img>` beneath stays `visibility: hidden` until the canvas has its first frame. If the canvas fails, show the image.
- 60 frames a second during the reveal on a mid-range laptop. The shader is trivial. The risk is texture upload size: cap textures at 2048 on phones.

## Known hard parts

1. **Ghosts in the blank.** Covered above. This is the single most likely thing to make the site look cheap.
2. **Stains read as ink.** Tune `inkFloor` per sheet and look at the mask.
3. **Blue and prepared papers.** Metalpoint lines are barely darker than the ground. The mask may be too faint to order. These sheets may need `blank: 'tile'` or `none`.
4. **Red chalk and wash.** Wash is broad and soft: it is not found as ink and stays in the blank, which is right (it reads as a stain until the lines arrive). If that looks wrong on the foetus sheet, treat the wash as a last region that cross-fades.
5. **Mirror blocks and the canvas.** Do not allow mirroring until the sheet has finished drawing.
6. **The flash of the finished sheet** before the canvas is ready. Covered above. Test on a throttled connection.
7. **Order map edges.** If nearest-ink fill is skipped, pale halos of each stroke appear before the stroke. It looks like a ghost. Do not skip it.

## Done when

- For every sheet marked `inpaint` or `tile`: a screenshot at `?draw=0` shows paper in which the drawing cannot be guessed, and a screenshot at `?draw=1` is identical to the scan.
- Stills at `?draw=0.25`, `0.5` and `0.75` of the opening sheet look like a drawing in progress: whole strokes present or absent, outlines ahead of shading, no straight wipe edge.
- Handwriting at `?draw=0.5` shows whole letters, the right-hand part of a line present and the left absent.
- Watched live in a visible browser from a cold load, the opening goes blank paper, drawing, writing, title, with no flash and no stall.
- With WebGL disabled in the browser, every sheet is simply present.
