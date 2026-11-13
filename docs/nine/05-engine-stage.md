# 05. Engine one: guided looking

The pinned sheet whose view moves to what the text is discussing, with chalk marks that draw themselves. Preview 1 is a still from it.

## What it must do

- Keep one sheet pinned while the text of its scene scrolls beneath it.
- Know which moment of text is being read.
- Move the view (position and zoom together) so the part of the sheet that moment is about fills the stage.
- Draw that moment's chalk marks.
- Never show a scan above 1.5 times its native size. Never show beyond the sheet's edge unless the whole sheet is in view.
- Work on a phone, with the keyboard, with reduced motion, and with JavaScript off (where it is simply a pinned whole sheet).

## Data

Moments live with the text, in `src/content/<chapter>.js`. A scene replaces the old `sheet` or `plate` block and owns the paragraphs that used to follow it.

```js
{
  scene: 'vehicle',                  // id, unique in the chapter
  sheet: 'armoured-vehicle',         // id in data/sheets.json
  kind: 'drawing',                   // 'drawing' draws itself, 'plate' is a painting
  name: 'The armoured vehicle',      // for the rail label
  year: 1487, about: true,           // for the year line. Only if sourced
  kicker: 'The armoured vehicle. Milan, about 1487',
  moments: [
    {
      id: 'vehicle-whole',
      title: 'Two machines on one sheet',        // optional, first moment only
      view: 'whole',                             // or a rectangle, see below
      text: [ { p: '...' } ],                    // same block kinds as now: p, q (+ref), steps, dates
    },
    {
      id: 'vehicle-gears',
      view: { x: 150, y: 930, w: 1050, h: 640 }, // ORIGINAL pixels of the scan
      phone: { x: 180, y: 960, w: 760, h: 600 }, // optional tighter rectangle for narrow screens
      marks: [ { ring: { cx: 522, cy: 1207, rx: 324, ry: 152, turn: -3 } } ],
      keep: ['...'],                             // optional: ids of marks from earlier moments to leave on
      text: [ { p: 'It cannot move. Look at the vehicle with its cover off...' } ],
    },
    {
      id: 'vehicle-promise',
      view: 'hold',                              // stay where the last moment left the view
      text: [ { q: 'I will make covered chariots...', ref: 'Richter 1340, point 6' } ],
      deep: { label: 'Read the whole letter', richter: [1340] },
    },
  ],
}
```

Rules for the data:

- **All coordinates are in the original scan's pixels**, measured with `scripts/research/grid.mjs`. Not percentages, not design pixels. The engine converts. (The third version mixed three coordinate systems and marks drifted.)
- `view` is the rectangle that must be fully visible. The engine fits it into the stage and lets the rest of the sheet fill what is left over.
- `view: 'whole'` shows the sheet's `main` window from `data/sheets.json` (the sheet inside its own edges), fitted to cover the stage.
- `view: 'hold'` keeps the previous view. Use it for moments that are about a quotation, not about a new place on the sheet. A scene should not move on every moment: three or four moves in six moments is right.
- Marks are listed on the moment that draws them. They leave when that moment is no longer active unless a later moment lists them in `keep`.
- Mark kinds and their fields:
  - `ring: { cx, cy, rx, ry, turn }`
  - `under: { x1, y1, x2, y2 }` (drawn with a slight sag)
  - `bracket: { x, y1, y2, side }`
  - `arrow: { x1, y1, x2, y2 }`
  - `numeral: { x, y, n }` (a chalk digit, for the steps on the heart sheet)
  - `tick: { x, y }`
  - any mark may carry `path: 'M ...'` in original pixels instead, when a hand-drawn shape is wanted.
- `export-script.mjs` must be updated to print scenes and moments so `docs/script.md` stays the true text of the site.

## Markup

```html
<section class="scene" data-sheet="armoured-vehicle" style="(paper variables)">
  <div class="stage" aria-hidden="false">
    <div class="stage-cam">              <!-- the only element that is transformed -->
      <img class="stage-img" src="..." srcset="..." sizes="..." alt="(whole-sheet alt)" width height>
      <canvas class="stage-draw"></canvas>        <!-- engine two, removed when done -->
      <svg class="stage-marks" viewBox="0 0 W H" aria-hidden="true">...</svg>
      <div class="stage-hands">...</div>          <!-- mirror blocks -->
    </div>
    <div class="stage-tools">whole sheet / mirror</div>
  </div>
  <div class="col">
    <article class="moment" id="m-vehicle-whole" data-view="..." data-marks="...">...</article>
    <article class="moment" id="m-vehicle-gears" ...>...</article>
  </div>
</section>
```

- `.stage`: `position: sticky; top: 0; height: var(--stage-h); overflow: hidden; z-index: 2;` background is the paper tile, opaque.
- `.stage-cam`: sized to the original scan's pixel dimensions (`width: Wpx; height: Hpx`), `transform-origin: 0 0`, `will-change: transform`. Its transform is `translate(tx, ty) scale(s)`. Everything inside it is laid out in original pixels, so marks and hands line up with no arithmetic.
- `.stage-marks`: `viewBox` is the original scan size. Strokes use `vector-effect: non-scaling-stroke` so chalk width is constant on screen.
- The image `sizes` attribute must reflect the largest scale the scene reaches, so the browser fetches enough pixels for the closest view.

## The view calculation

Given the stage size `(SW, SH)`, the scan size `(W, H)`, the sheet's `main` window `M`, and a target rectangle `R`:

1. `s = min(SW / R.w, SH / R.h)`: the scale at which R just fits.
2. Cap: `s = min(s, 1.5)`. This is the native-resolution rule. Also `s = min(s, 1.5 * availablePixels / W)` if the largest image file built is smaller than the scan.
3. Floor: `s = max(s, max(SW / M.w, SH / M.h))` so the sheet's window always covers the stage, unless that would break the cap. If it would, the sheet is simply smaller than the stage: centre it and let the paper show.
4. Centre R: `tx = SW / 2 - (R.x + R.w / 2) * s`, `ty` likewise. On screens where the stage's lower 14% is the dissolve into paper, centre R in the upper 86%.
5. Clamp `tx, ty` so the edges of `M` do not come inside the stage.
6. On screens under 768 wide use `phone` in place of `view` when present.

Recompute on resize (debounced 100ms) with no animation.

Write this as one pure function with tests: `viewFor(stage, scan, main, rect) -> { s, tx, ty }`. Test the cap, the floor, the clamp, a rectangle at each corner, and a scan smaller than the stage.

## Which moment is active

- One `IntersectionObserver` is not enough: moments differ in height and two can be in view. Use a reading line.
- The reading line is a horizontal line 30% of the way down the reading area (the part of the viewport below the stage). The active moment is the last one whose top edge is above that line.
- On scroll (passive listener, throttled with `requestAnimationFrame`), find the active moment by binary search over cached top offsets. Recache on resize and when a deep passage opens or closes.
- When the active moment changes: apply its view, draw its marks, update the rail and the address. Once, not continuously.
- A scene's first moment is active as soon as the stage pins, so the sheet never sits with no state.

## The camera move

- Set the transform with a CSS transition on `.stage-cam`: duration from `03-design.md`, the site easing.
- Travelling a long way at high zoom is ugly: the sheet rushes past. When the distance between centres on screen exceeds 1.5 stage widths, do the move in two parts with the Web Animations API: pull back to a scale that shows both rectangles, then go in. Total time stays under 1400ms.
- If a new target arrives during a move, start from the current computed transform. Never jump.
- While the transform is animating, the image may be slightly soft. When it ends, if the scale needs more pixels than the loaded file has, swap in the larger file (the `srcset` handles this if `sizes` is updated; otherwise set `src` by hand once the larger file has decoded with `img.decode()`).

## Marks drawing

- Each mark is an SVG path with `pathLength="1"`, `stroke-dasharray="1"`, `stroke-dashoffset="1"`. Drawing it is animating the offset to 0.
- A ring's path is generated from its ellipse at build time as a single stroke that starts at about ten o'clock, goes round clockwise, and overshoots its start by 5 to 8% with a slightly larger radius, the way a hand closes a circle. Add 1 to 2% random wobble to the radii, seeded by the mark's id so it is the same on every load.
- Timing: the mark begins 200ms before the camera move ends.
- Removal: opacity to 0 over 300ms, then reset the offset.
- With reduced motion: marks appear complete with a 150ms fade.

## Whole-sheet view

- Adds a class to the stage that makes it `position: fixed; inset: 0`, sets the view to the whole scan, and enables pointer handlers on `.stage-cam`: drag to pan, wheel and pinch to zoom about the pointer, double tap to zoom in one step.
- The same cap and clamp apply.
- Body scroll is locked while it is open. Remember the scroll position and restore it exactly.
- Focus moves to the "back to the text" control and is trapped until it closes.

## Without JavaScript

- `.stage-cam` gets its `whole` transform from an inline style computed at build time for a 1440 by 900 viewport, and a pure-CSS fallback: `.no-js .stage-img { width: 100%; height: 100%; object-fit: cover; }` with `.stage-cam` un-transformed.
- Marks are hidden. All text reads in order.

## Known hard parts

1. **Sticky inside a transformed or overflow-hidden ancestor fails.** No ancestor of `.stage` may have `overflow` other than visible, or a transform. Check `Base.astro` and `site.css`.
2. **Phone browsers change the viewport height as the address bar hides.** Use `svh` for the stage height so it does not jump. Recompute the view on `visualViewport` resize.
3. **Very large scans** (Imola is over 6000 pixels wide, the Mona Lisa over 7000). Do not put a 6000-pixel image on a phone. Build each sheet at 1200, 2000 and 3200 wide (never above native) and let the stage pick by the highest scale the scene will need on that screen.
4. **Layer memory.** A transformed 3200-pixel image is a large texture. Only the scene in view and its neighbours keep `will-change`. Others drop it.
5. **Text passing under the stage** must not show through the dissolve at the stage's lower edge. The stage's own background is opaque paper. Only the image is masked.
6. **The tone step** between scan and tile at the dissolve: see Paper in `03-design.md`.
7. **Small scans on wide screens.** The Golden Horn notebook (about 790 by 530) at the 1.5 cap is 1185 by 795. On a 1920 stage it cannot cover. It is shown whole, centred, with paper round it, and its moments use marks more than moves.
8. **Coordinates drift if a sheet's source file is ever replaced.** `data/images.json` pins each file. If one changes, every rectangle on that sheet must be measured again.

## Done when

- At 1440 by 900 and at 390 by 844, each scene's view lands on the right part of the sheet for every moment. Check by screenshot of every moment, one image per moment, laid out as a contact sheet with `scripts/contact.mjs`.
- No moment shows a scan above 1.5 times native: add an assertion in development that logs an error if `s > 1.5`.
- Scrolling fast through a whole chapter and back never leaves a mark stuck on or a view on the wrong moment.
- The unit tests for `viewFor` pass.
