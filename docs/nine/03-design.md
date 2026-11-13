# 03. Design

Design and a clean interface outrank everything except honesty. When a source note, a credit or a control gets in the way of the page, it moves to the foot or to its own page.

## The page model

The site is a book of leaves. There are three kinds.

### 1. The scene leaf

One of his sheets and the words about it.

```
+--------------------------------------------------+
| Dimmi          1487. He is about thirty-five.  o |  top line, on the sheet's paper
|                                                 o |
|        [ THE STAGE: his sheet, pinned ]         | |  the rail
|        the view moves, chalk draws              | |
|                                                 o |
|. . . . . . . sheet meets paper . . . . . . . . .o |
|                                                 o |
|          The armoured vehicle. Milan, about 1487  |
|          It cannot move.                          |  the reading column:
|          Look at the vehicle with its cover       |  one moment in view at a time
|          off. Four wheels, and between them...    |
|                                                   |
+--------------------------------------------------+
```

- The stage is `position: sticky; top: 0` inside its scene. The text of the scene scrolls up underneath it. When the scene ends, the stage scrolls away with it and the next leaf arrives. No JavaScript is needed for the pinning.
- **Stage height:** 62% of the viewport height on screens 900 pixels wide and over (minimum 340, maximum 680). 46% on phones in portrait. In phone landscape, 100% of the height with the text over the lower third on a paper panel: test this, and if it reads badly, ask for portrait with one line.
- **Reading column:** centred, `min(35em, 100% - 2.5rem)`. Same measure everywhere on the site.
- **Each moment** is a block of text with enough space above and below that only one is in the reading area at a time: `min-height` of the reading area's height, content aligned to its top third.
- The leaf's ground is the sheet's own paper (see Paper). The stage is opaque paper too, so text passing under it disappears cleanly.

### 2. The text leaf

Words with no sheet above them: the answer, a letter, a list, the verdict, a hinge.

- Ground: the paper of the chapter's main sheet.
- A text leaf is never more than about 250 words before a sheet or a quotation breaks it. "Almost a PowerPoint" was a rejection, and so was a wall of text.
- His words on a text leaf are large: see Type.

### 3. The plate leaf

A painting. It is a picture on light paper, with its own edges and a thin drawn rule round it, no shadow. The stage rules apply (the view can move to a face or a hand), but the ground stays light paper from a drawing sheet of the same chapter. A painting never draws itself and never sets a colour.

## Paper

Every leaf is on real paper from one of his sheets. This is what Tiago loved, and it is why a flat colour is never used.

- **How it is made now:** `scripts/lib/paper.mjs` finds the emptiest patch of the sheet, takes its median as the tone, and builds a tile by stamping scattered pieces of that patch's grain. `paperVars(id)` in `src/data/sheets.js` gives `--paper` (tone), `--paper-tile`, `--ink`, `--chalk`.
- **Known fault:** at some widths a faint repeat shows. Fix, in this order of preference:
  1. Make the tile 2048 pixels square instead of the current size, from more and smaller stamps (64 to 96 pixels, feathered, random rotation by quarter turns and random flips).
  2. Remove all low frequencies from the tile: subtract a blur of radius 40 so no large light or dark area survives to repeat. Add the tone back as a constant.
  3. Lay two copies of the tile over each other at different sizes (for example 1024 and 1447 pixels, which share no small common multiple) with `background-blend-mode: multiply` at half strength each. Repeats then fall hundreds of thousands of pixels apart.
- **Test:** screenshot a bare text leaf at 1920 wide, shrink it to 25%, and look. If you can find the tile's edge or any rhythm, it fails.
- **Where the sheet meets the paper.** The scan has stains, foxing and a darker edge. The tile does not. Two rules:
  - The stage shows the sheet cropped inside its own edges wherever possible, so the scan's paper runs to both sides of the screen. No visible sheet edge, no rectangle.
  - Under the stage, the scan dissolves into the tile over 14% of the stage height using a mask on the image only. Before the mask is applied the tile's tone must match the scan's tone along that edge: sample the scan's lower 15% when building and store a per-sheet correction. If the two tones differ by more than 3 in any channel the fade shows as a band, and that is the "gradient" Tiago rejects.
- Paintings and the grey 1894 facsimile of the crossbow do not supply paper. They borrow it.

## Colour

There are four colours on any leaf, and all four come from the sheet.

| Role | Variable | Typical value | Used for |
| --- | --- | --- | --- |
| Paper | `--paper`, `--paper-tile` | `#e7d6b8` | Ground |
| Ink | `--ink` | `#3a2714` | Our words |
| Chalk | `--chalk` | `#9c3a22` | Marks on sheets, links, the rail's active state, his reference numbers |
| Faint ink | `--ink` at 60% | | Kickers, credits, the top line |

- Text is set with `mix-blend-mode: multiply` only where it sits on a tile. Never on the stage.
- The blue sheets (aortic valve, Sforza horse) are blue-grey paper with near-black ink. Their leaves are blue-grey. Do not warm them up.
- Contrast: body text against paper must reach 7 to 1. Check each sheet's pair. The existing values pass.
- No white. No black. No grey that is not from a sheet.

## Type

One family: **IM Fell Double Pica**, roman and italic, already in the project and preloaded. It is cut from seventeenth-century type and has the irregularity the page needs. Tiago has not yet approved it as a decision. Build with it, and at the first review show one screen set in it beside the same screen in EB Garamond so he can choose. Do not add a third option.

| Element | Style | Size (desktop / phone) | Notes |
| --- | --- | --- | --- |
| Our prose | Roman | 22px / 19px, line height 1.46 | Ink |
| His words, short | Italic | 28px / 23px, line height 1.3 | Ink, hung in the column with no quotation marks, reference beneath |
| His words, deep passage | Italic | 22px / 19px | Each Richter paragraph numbered in chalk in the margin (above, on phones) |
| Reference | Roman small caps or italic | 15px | Chalk. "Richter 1458" |
| Moment title | Italic | 44px / 32px, line height 1.05 | Only on the first moment of a scene |
| Kicker | Italic | 17px / 15px | Faint ink. "The armoured vehicle. Milan, about 1487" |
| Chapter question | Italic | 64px / 40px | On the chapter mark leaf |
| Hinge sentence | Roman | 32px / 24px | Alone on its leaf |
| "Dimmi" on the opening | Italic | about 9% of viewport width | Chalk, in the open paper of the water sheet |
| Controls and labels | Italic | 15px to 17px | Faint ink, chalk when active |

- Fluid sizes: use `clamp()` between the phone and desktop values. Above 1600 wide the column does not grow, the margins do.
- Old-style figures if the font has them. Real apostrophes and quotation marks.
- No bold anywhere. Emphasis is italic. Headings are italic at a larger size.
- No uppercase text except Roman numerals.

## Chalk marks

Marks are how the site points. They are drawn in red chalk because he used red chalk.

- **Kinds:** ring (an ellipse that overshoots its start by 5 to 8% like a circle drawn by hand), underline, bracket, arrow, a numeral, a short tick.
- **Look:** stroke width 3.5 screen pixels on desktop, 2.5 on phones, constant at any zoom. Round caps. `--chalk` at 80%, `mix-blend-mode: multiply`. A grain filter (SVG `feTurbulence` into `feDisplacementMap`, scale 2 to 3) so the edge is dry, not vector-clean. If the filter costs frames on phones, drop it there.
- **Never a perfect shape.** Rings are rotated a few degrees and their radii differ. Every mark is written by hand in the data, not generated.
- **Never over the thing it marks.** A ring goes round. An underline goes under. Leave the drawing clear.
- **Sparingly:** at most one new mark per moment, at most four on a sheet.
- The same chalk draws the interface: the rail's circles, the rule round a painting, the rule above the foot.

## Motion

All motion uses one easing unless stated: `cubic-bezier(0.22, 0.61, 0.36, 1)` (quick start, long settle). No bounce, no spring, no parallax.

| What moves | Duration | Notes |
| --- | --- | --- |
| The view travelling between moments | 900ms, plus 0.25ms per screen pixel travelled, capped at 1400ms | Scale and position animate together on one transformed layer |
| A chalk mark drawing | 700ms for a ring, 350ms for an underline or tick | Starts 200ms before the view arrives, so it finishes as the eye lands |
| A chalk mark leaving | 300ms fade | When its moment is no longer the active one, unless the next moment keeps it |
| A sheet drawing itself | 4 to 7 seconds for the opening; 2.2 to 3.5 seconds for other sheets | Linear in time, stroke order from the order map |
| Handwriting writing itself | 60 to 90ms per character-width, about 1.1 seconds per line | Right to left |
| A painting arriving | 600ms fade from paper | No drawing |
| Text of a new moment | No animation | It scrolls in. Text never fades or slides on its own |
| A deep passage opening | 350ms height, then the text is simply there | |
| The hinge sentence | Words appear in reading order over 1.2 seconds, once | The only text animation on the site |
| The rail's tick moving | 250ms | |
| Whole-sheet view | 500ms out, 500ms back | |

- Everything scroll-linked is driven by which moment is active, not by scroll position pixel for pixel. The view does not scrub. Scrubbing made the earlier prototype "a film".
- If the reader scrolls fast, moves go straight to the latest target. Never queue.
- `prefers-reduced-motion: reduce`: all durations become 0 except fades, which become 150ms. Sheets appear already drawn.

## What is on screen besides the page

Very little, and all of it in the sheet's ink at reduced strength.

- **Top left:** "Dimmi", italic. Returns to the opening.
- **Top centre or right of it:** the year line. "1502. He is about fifty."
- **Right edge:** the rail (`04-interface.md`).
- **On the stage, bottom right, only while a sheet is pinned:** "whole sheet" and, where the view contains his handwriting, "mirror".
- **Foot of the site only:** sources, about, credits.

Credits for each image appear in the whole-sheet view and on the sources page, not under the stage.

## Widths to design for

| Width | What changes |
| --- | --- |
| 390 (phone) | Stage 46% high. Rail becomes the corner mark. Type at phone sizes. Camera targets use the `phone` rectangle where given |
| 768 (tablet portrait) | As phone layout with desktop type. Rail returns at the edge |
| 1024 | Desktop layout. Stage 62% |
| 1440 | The reference width. All measurements in `07-sheets.md` were taken for it |
| 1920 and over | Column fixed. Stage fills the width. The view may not exceed 1.5 times native: on small scans the sheet stops growing and paper shows either side |

A scan that is too small for a wide stage (the Golden Horn notebook is under 800 pixels wide, the parachute strip is 1340) must never be stretched. It sits at its limit, centred, on its own paper, and the stage is as tall as it needs. The two small ones may look like a pocket notebook on the page. That is true to what they are.
