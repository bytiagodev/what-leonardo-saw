# 11. Pitfalls and tools

Things that already went wrong on this project. Each cost a rebuild or a rejection.

## Process

- **Checking only the first screen.** A phase was reported done after one screenshot of the top of the page. The rest was broken. Look at the whole page, at several widths, every time.
- **Building before planning.** "You are the most advanced model and you don't plan things ahead?" The plan now exists: `09-tasks.md`. Follow it. If it is wrong, change the document first and say why.
- **Rearranging instead of rewriting.** Tiago asked twice for original content and twice got the previous script reshuffled. The "New" rows in `08-chapters/` are new on purpose.
- **Answering the last complaint only.** Each rebuild fixed what was just criticised and nothing else. Before a checkpoint, read the rejection table in `01-concept.md` again.
- **Recommending without reading.** A swap of the diving-gear sheet was recommended without checking that the text already explained the existing sheet. Read the text before proposing a change to an image, and the reverse.
- **Reporting optimistically.** Say what was not done and what was not checked. Tiago finds out anyway.

## Facts

- **A reference number was invented.** "RCIN 919001" was written as the credit for the shoulder sheet. It was made up. Credits come from the Commons file page and nowhere else.
- **Unsourced sentences crept into prose.** Every audit found some. The usual kinds: what he "felt" or "wanted", superlatives ("the first", "the only", "the best"), claims of absence ("he never"), and round numbers. Check those four kinds by name.
- **Legends presented as fact.** The deathbed scene, the test flight, the deliberate error in the vehicle. Each is labelled, once.
- **Quoting from memory.** Do not. `scripts/research/richter.mjs` exists so that nobody has to.
- **Three searches of Richter found nothing:** "represent a battle" as a phrase (the passage is Richter 601, "Of the way of representing a battle"), "learning how to die", and "desire to know". Well-known lines of his may not be in Richter's wording, or not in Richter at all. If a famous line cannot be found with `find`, it is not used.
- **A paragraph can be about something other than its first lines.** Richter 796 opens "I wish to work miracles" and contains the dissection passage further in. Read the whole paragraph.

## Shell and files

- **Never pass JavaScript through `node -e` or a shell heredoc if it contains template literals or apostrophes.** The shell eats them. Builds broke this way several times: `href={}` appeared in generated files. Write a `.mjs` file with the file-writing tool and run that.
- **Git Bash on Windows turns an argument that starts with a slash into a Windows path.** `node scripts/shoot.mjs out /inventions` becomes a path under `C:/Program Files/Git/`. Pass `inventions` without the slash.
- **`git clean` deleted uncommitted helper scripts once.** Commit before cleaning. Nothing should exist only on disk.
- **`originals/` and videos are not in git.** `CLAUDE.md` and `docs/fable-brief.md` are ignored too.
- **`docs/script.md` is generated.** Edit `src/content/`, then `npm run script`.

## Images

- **`sharp(...).extract().stats()` ignores the crop.** Extract to a buffer first, then take stats from the buffer.
- **A blur of a one-channel raw image came back with more channels.** Pick the channel explicitly afterwards.
- **A maximum filter over-estimates the paper.** Estimate paper with a wide blur.
- **Paper tiles made by mirroring showed a pattern like damask,** and a tile cut from an inked area showed marks. The patch picker now scores for blankness (`blankPatchScored` in `scripts/lib/paper.mjs`). The faint repeat was fixed in task 4: tiles are 2048 square, built from 64 to 96 pixel pieces of grain turned and flipped at random, with every low frequency subtracted (a wrapped blur). Laid 2 by 2, shrunk to 25% and stretched to four times the contrast, no paper shows a repeat.
- **One tone per sheet cannot match the stage's lower edge at every width.** The dissolve under the stage meets whatever strip of the sheet is at the bottom of the stage, and a phone's nearly square stage puts that strip somewhere else (Vitruvian Man was 28 levels off at 390 wide). The tile is built with the tone of that strip at 1440 by 900 (`sheetTone` in `scripts/lib/paper.mjs`, used by `build-sheets.mjs`), and `src/scripts/paper.js` measures the real strip in the browser and lays a thin flat tint over the tile for the stage and its leaf, handing the tinted colour on to the next leaf's fade. Measured at 390, 768, 1024, 1440 and 1920: every drawing stage within 3 levels. When the camera moves the view (task 5), call `match(leaf)` again after each move, or decide that the tint is fixed per scene.
- **Measuring paper tone: leave the ink out.** A plain median of a crowded strip comes out too dark (the crossbow print read as grey). Count only pixels between the 50th and 95th percentile of brightness. Measure the image's real pixels: with `srcset`, `naturalWidth` is in CSS pixels, not file pixels, so draw from a fresh `Image` of `currentSrc`.
- **Contrast on the blue horse paper cannot reach 7 to 1.** The paper is mid-tone (`#7695a6`); the darkest ink allowed (no black) gives about 5.8. It is set to `#111417`. The aerial screw's ink was darkened to `#2a1a08` to pass. Open question for Tiago.
- **Small scans and the stage.** The golden horn notebook (764 wide) and the aortic valve (1150 wide) are stretched past 1.5 times native by `object-fit: cover` on wide screens. The camera (task 5) must apply the cap and centre them on their paper.
- **Line detection merged two lines of handwriting into one band.** The fix was to raise the threshold until no band is taller than about 62 pixels at 1440 design width.
- **Marks in three coordinate systems drifted.** Everything is in original pixels now.
- **A crop that works at 1440 fails at 390.** Machines became unreadably small on phones. Every moment that zooms needs a look at phone width, and a `phone` rectangle where needed.
- **Enlarging past 1.5 times native** is a rule break and looks soft. The pen-trial word, the Golden Horn notebook and the Leicester page are the three that tempt it.

## Screenshots

- **Headless Edge returned before the file was written.** `scripts/shoot.mjs` waits for the file size to settle and retries.
- **Tall phone screenshots failed above about 6000 pixels.** They are capped. Shoot long pages in parts.
- **A screenshot is not a test of motion.** The written page was checked as four stills and never watched running. Tiago then found it waited for a click and "looks like a bug". Anything that moves must be watched moving, in a visible browser.
- **A screenshot is not a test of a pointer or a keyboard either.** The pointer bug was never seen because the site was never used with a real mouse.

## Design

- Anything that reads as a gradient, a blur, a soft shadow or a flat colour beside a scan will be rejected. Three attempts died on this.
- Text on top of a drawing will be rejected, except the title and phrase in the open paper of the opening sheet.
- Anything side by side will be rejected.
- A page that takes its colour from a painting will be rejected.
- A list of links as a first screen will be rejected.
- Anything scored, guessed or revealed-on-click as the main path will be rejected.

## Tools in the repo

| Command | What it does |
| --- | --- |
| `npm run dev` | The site, locally |
| `npm run build` | Static build into `dist/` |
| `npm run images` | Fetch originals from Wikimedia Commons into `originals/` (honours an `approved` field for files that need Tiago's approval) |
| `npm run credits` | Write `CREDITS.md` from the image data |
| `npm run sheets` | Cut web images and paper tiles from `originals/` into `public/sheets/`, and write `src/data/sheets.generated.json` |
| `npm run writing` | Blank strips and line bands for handwriting, into `src/data/writing.generated.json` |
| `npm run script` | Write `docs/script.md` from `src/content/` |
| `npm run links` | Check every cited source still answers. A few sites refuse automated requests and are reported separately |
| `node scripts/shoot.mjs <dir> <path> <name> [height] [widths]` | Screenshot a page of the running site with headless Edge. Phone width goes through a 390-pixel frame |
| `node scripts/contact.mjs` | Join or crop screenshots into one image for review |
| `node scripts/research/richter.mjs fetch / find / show / clean` | His words. See the top of the file |
| `node scripts/research/grid.mjs <src> <out> [x y w h] [width]` | Cut a window from a scan with a measuring grid in original pixels |

Things still to write, named in the tasks: `scripts/build-blank.mjs`, order-map building, `src/scripts/draw.js`, the stage script, `viewFor` and its tests.

## Elsewhere on this machine

- `../bozzetto/`: the archived first site and prototypes. Read-only. `src/thread/` (`renderer.js`, `shaders.js`, `timeline.js`) and `dimmi-vitruvian-prototype.zip` hold an earlier stroke-reveal engine in WebGL. Useful to read before task 10. Its structure was a film and must not be copied.
- `docs/mockups/` in this repo: rejected mock-ups, kept as a record of what not to do.

## Privacy

Tiago's name, email and the project's name do not go into any request to an outside service. When a service wants a contact in the user agent, use a generic one such as `static-site-build/1.0 (non-commercial)`.

## The pointer bug

Tiago: "the mouse disappears often in the pages." Investigated on 14 November 2026 (task 1).

**What was ruled out, by reading every computed style on all eight pages at 1440 wide:** nothing on the site sets `cursor: none`, requests pointer lock, or hides the pointer in script. Every element computed to `auto` or `pointer`. `mix-blend-mode` (on the chalk-mark SVGs, ten on `/inventions`), `mask-image` on the scans, `isolation` on the leaves and the two canvases on `/his-words` cannot hide the system pointer: Windows draws it above the page, and none of them change which pointer is asked for.

**Probable cause: the text cursor, not the page.** With `cursor: auto` the pointer over any text is the I-beam. Windows draws its default I-beam by inverting the pixels beneath it. Over light paper the inverse is dark and it shows. Over a mid-tone paper the inverse is nearly the same tone and the I-beam vanishes, which is worse on a grainy tile, where the pixels under it keep changing. Measured as the gap in luminance between each paper and its inverse (0 to 255):

| Paper | Tone | Gap | Where text sits on it |
| --- | --- | --- | --- |
| Sforza horse | `#7392a3` | 26 | The fifth question on the opening; the horse in chapter III |
| Aortic valve | `#aab5ad` | 101 | The whole of the old "advanced" chapter |
| Aerial screw | `#d3af6c` | 101 | The aerial screw in chapter I |
| Most papers | about `#ddd0b8` | 150 or more | Everywhere else |

The pointer is the arrow over images and the I-beam over the column, so a reader moving down a page sees it come and go: "disappears often in the pages".

**Fix:** `body { cursor: default }` with the hand kept on links, buttons, `summary` and `label` (`src/styles/site.css`). The arrow is white with a black edge and shows on every paper. Text can still be selected.

**Confirmed by Tiago on 14 November 2026:** with the arrow everywhere the pointer no longer disappears.

**For the rebuild:** the stage, the rail and the self-drawing canvases must keep the arrow or the hand. Never leave `cursor: auto` over a paper whose gap is under about 120, and never set the cursor from a drawing's colours.

## The camera (task 5)

- **A link to a moment landed under the stage.** The browser's own jump to `#m-<id>` runs after any script and puts the moment at the very top, behind the pinned sheet. The fix is CSS, not script: `scroll-margin-top: var(--stage-h)` on every moment under a stage. Links, reload and `scrollIntoView` then all place the moment just below the stage, where it is read.
- **Headless Edge shoots a blank page at a chapter address.** The page is held hidden until it has moved to the chapter (`Base.astro`), and the screenshot is taken before that. Use the in-app browser for screenshots of moments, and join them with a script.
- **On a wide stage the height decides the zoom.** A 1440 by 558 stage fits a rectangle by its height long before its width, so a rectangle drawn round a whole machine with margin barely moves the view. Draw view rectangles tight round the thing named, and check the scale they give.
- **A thing at the sheet's edge cannot be centred.** The camera never shows beyond the `main` window, so the diving gear's float sits at the far left of the stage at 1440. Point at it with a mark rather than widening the window past the sheet's torn edge.
- **The file sets the cap as well as the scan.** A 3200 pixel file of a 4686 pixel window can be shown at most at 1.02 times, not 1.5. `capFor` in `src/scripts/view.js`.
- **The camera can go stale without a scroll.** When an image or the type above a scene arrives after the page has been placed, the moments move on screen and no scroll event fires, so the camera kept an old moment (seen once, on the aerial screw, straight after a load). `src/scripts/stage.js` now also checks on any change in the book's height (`ResizeObserver`), on `load` and when the fonts are ready.
- **Measure a box after its styles apply.** A painting's camera works inside a box that is only inset once the `camera` class is on the stage. The first view was measured before the class was added, so it was computed for the full stage and shown in the smaller box. `place()` adds the class first.
- **A painting must never reach the stage's edge.** Moved in, a painting filled the stage and its lower edge met the paper as a straight cut. Now the camera works inside an inset box and a 1px rule follows the part of the picture in view, 6px out on the paper, frame by frame during moves. A picture with its own edges at every zoom; no fade into the paper, which would be the gradient Tiago rejects.

## Blank paper (task 8)

- **Ghosts come from the gaps inside hatching.** The gaps between dense lines are darkened by the ink but still read as paper, so the fill copied their tone and the vehicles and water studies stayed visible as smudges. `scripts/build-blank.mjs` now treats any area dense with ink (a blur of the ink mask, radius about 16 pixels at 2000 wide) as ink, so the fill comes from real paper outside it. Defaults that passed: ink floor 3, ceiling 22, grow 4.
- **Inpainting alone looks blurred.** Where most of a sheet is filled (Vitruvian Man, with a speckled paper the floor counts as ink) the result was a smooth gradient, which reads as blur. Grain now comes from the sheet's own paper tile at the strength measured on its clean paper, and Vitruvian Man has `inkFloor` 7.
- **Wash and colour stay.** Brown wash (the anatomy sheet's shoulders) is not ink and stays in the blank as staining, which the brief allows. Imola's town is coloured wash inside a drawn circle: its blank kept a clean disc that read as designed, so Imola is `blank: 'none'` and fades up.
- **Methods:** every drawing is `inpaint`; the four paintings and the printed crossbow are `none`; Imola is `none`. No sheet needed `tile`. Debug masks and comparisons: `npm run blank -- --debug`, into `tmp/blank/`.

## Order maps (task 9)

- **A stroke cut by a region's edge shows a straight wipe.** Assigning each pixel to the region holding it split strokes along the rectangles (the water studies' tails ran into the note's rectangle). Strokes are now found once over the whole sheet and each belongs whole to one region, by its centre; where rectangles overlap, the smaller holds it.
- **Cutting a big stroke into cells shows little squares.** Vitruvian Man's figure, circle and square are one connected stroke; cut into 24-pixel cells, the cells appeared one by one as blocks. A stroke bigger than 3% of its region now grows along itself from its upper right end, by distance measured inside the stroke, so it draws like several pens following the lines.
- **Spreading big arrays into Math.min or Math.max overflows the stack.** Use a loop.
- **A stain's edge reads as ink and draws itself in.** The grey stain on the pen-trial sheet has a hard border that passes the ink threshold, so it appeared halfway through like a stroke. A `draw` region with `"as": "paper"` (share 0) puts everything whose centre falls in it on the sheet from the start.
- **Stills before the player:** `npm run order -- --stills id` simulates the shader and writes 25, 50 and 75% frames to `tmp/order/`.

## The player (task 10)

- **Test it in a browser that is drawing frames.** The in-app browser pane, when hidden, runs no requestAnimationFrame at all, so nothing ever plays. The checks were run in Edge driven by puppeteer-core (installed in a scratch folder, not in the project): headless with SwiftShader for stills, headed with the GPU for timing. SwiftShader's frame times are not a guide to 60 frames a second.
- **img.decode() can wait forever in a background tab.** Resolve on load, or race it with a timeout.
- **Every leaf's paper tile at once starved the sheets.** The whole book is one document, so a cold load fetched about 1.5 MB of tiles before the sheet the reader was on. Tiles are now added within two screens (`.papered`, src/scripts/paper.js).
- **The 2.5 second limit starts when the reader reaches the sheet,** not when fetching starts two screens earlier. A failed load stops its downloads and leaves the sheet as it is for the visit; it is not retried (a retry loop hid the scan again and again).
- **The player waits for the scan beneath it too.** Uncovering ink over an image that has not arrived shows bare paper. The scan is also decoded before the drawing starts, or its first paint is a long frame in the middle of it.
- **Decode off the main thread.** Loading the blank and order as <img> and uploading them decoded them on the main thread mid-draw (150 to 250ms frames). fetch, then createImageBitmap with colorSpaceConversion 'none' (a colour profile would move the order values), and UNPACK_COLORSPACE_CONVERSION_WEBGL off.
- **Freeing a WebGL context costs tens of milliseconds.** Remove the canvas at once; delete the textures and lose the context in an idle callback.
- **A blank only needs the size of the first view,** not of the closest view the camera will reach: it is paper, and it is gone once the sheet is drawn. It is fetched at three quarters of that view's pixels, the order map at half (`inkFiles` in stage.js; build-order writes one order per stage file, half its width).
- **Order maps are lossless WebP:** half the size of PNG (3.8 MB for all, against 6.9), and exact.
- **Time 0 means there from the start,** so the player begins just past the edge (t = 0.012). Otherwise a `paper` region is covered on the first moment.
- **A ring round bare paper points at nothing.** An unpaced sheet's chalk marks wait until it is drawn.
- **Another order of the same sheet needs its own blank.** Chapter VI's order (`orders.words` in data/sheets.json) keeps the figure: with the sheet's own blank, the inpainted paper is lighter than the scan and showed as a straight band where the figure's paper met the writing's. build-blank makes `<id>-<name>-blank-*.jpg` that keeps the `paper` regions as scanned.
- **The stage image starts at the size of the view the reader is on,** not the closest view of the scene. The closest view's file (`full`) still sets the zoom cap, so views do not change when the image is raised; it is fetched and decoded aside and swapped in once the sheet's drawing files are in, or at once if the reader moves to a view the image cannot hold. Shoulder-neck's first view had been fetching the 3200 file (2.2 MB). A 1600 stage size was added for the same reason: a wide screen's first view mostly needs 1300 to 1600 pixels.
- **Nothing behind the reader is fetched.** A stage is worked on only from on screen to two screens below; a stage that is not near has `display: none` on its image, and a lazy image that is not rendered is not fetched. A chapter opened by its address no longer loads the previous chapter's last sheets (1.4 MB), and the opening's hero is lazy on every address but `/`. Paper tiles are fetched only for leaves below the reader, and wait while a sheet near the reader is still coming (`dimmi:busy`).
- **The 2.5 second limit counts from the scan being in,** as well as the reader being there: falling back before the scan has arrived shows the same bare paper.
- **Measured after the loading fixes,** cold load, headed Edge, served by `astro preview`: Slow 4G (1.6 Mbit/s) at reading pace, 14 of 14 sheets draw (it had been 4 of 13), no flash, worst frame gap 24ms. Bare paper while pinned is now only on a chapter's first sheet when the reader gets there within 3 seconds of opening its address: up to 5.8s for Vitruvian (its 1600 scan is 660 KB). Fast 4G: 14 of 14, worst gap 18ms, under 1s of bare paper in all. Before the fixes: Fast 4G 12 of 13.
- **Check tools** live in `tmp/tools` (ignored by git): `npm run live`, `npm run frozen` there. They need `npm run build` and `npm run serve` (port 4322) first. A frozen frame at `?draw=1` and the plain scan can differ by a pixel of scroll, which shows as a large pixel difference on a busy sheet: look at the pair before calling it a fault.
- **Permission prompts:** `npm run *` runs without asking, but only as a bare command. A `cd ... &&`, a pipe into `grep`, or a `;` makes it a different command and stops for approval. Set the shell to `tmp/tools` once and run one `npm run` per call.
- **Load cost of the one document:** the first layout of the whole book is about 90ms, and the chapter follower in Book.astro reads positions after the stages have written, forcing a second layout of about 50ms. One long frame at load. Task 23.

## The opening (task 11)

- **A wide screen cannot hold the whole water sheet edge to edge.** The sheet is 1.38 to 1; a 1440 by 900 screen is 1.6. Covering the width crops the height, so the full-screen view hangs from the top of the paper (the title's place) and the note is only half in view until the camera goes to it. Showing paper at the sides instead would put the scan's straight edges on screen.
- **The stage changes height without a layout.** It is 100svh tall with a negative sticky top (`--stage-h` minus 100svh): it scrolls up with the page and pins with only its lower part showing. Animating the height of the first element of the whole book would lay out the book on every frame.
- **The main window takes in the mount.** At 1920 and 1024 a strip of the cream mount showed along the top and left. The scene sets a tighter `window` that the camera keeps inside; the image is still placed by `main`.
- **A small inline image scaled up ten times shows its compression.** A 64 pixel JPEG showed 8 pixel blocks as a grid on the paper, and so did a WebP at quality 60. The inline blank is a 128 pixel WebP at quality 92, about 1 KB, cut to the window. On Slow 4G it is on screen for about 3 seconds.
- **Our words on the sheet must leave when the view moves in,** or a zoom onto the man puts a giant cut-off "Dimmi" across the top of the stage. They fade as the stage settles and come back at the top.
- **A turned block is a rectangle.** The note's lowest lines run to 1508 across, further than its top lines, and the tail of a water study sits in the top right corner of any rectangle round it, so that tail turns with the note. The mirrored paper is a shade lighter than the paper round it.
- **Check tool:** `npm run opening -- <outdir> [w h] [--headed] [--net=slow4g|fast4g] [--times=...] [--walk] [--tap] [--hurry=3] [--again]` in `tmp/tools`.

## The rail, the year line, the keys (task 12)

- **Two moments counted as read at once.** With a text moment placed 14% down the screen and read from a line at 40%, a short moment and the one after it were both past the line, so a key press seemed to skip one. Text moments are now read from just under where the keys place them. Marks are read from their question and hinges from their sentence, not from the paper above them.
- **A stop 20 to 50px away looks like a dead key.** At the end of a chapter the last short moments and the hinge are all on one screen. A key press goes to the next stop at least 60px away.
- **A long smooth scroll would set sheets drawing as it flew past them.** Moves over more than 2.5 screens jump at once.
- **The top line is fixed now, over every leaf.** Over a text leaf it fades when words reach the strip just under it as well as behind it; over a sheet or bare paper it stays.
- **The year line uses only dates the text already gives.** A scene's `year` (content files) is set where its own prose or title states the date; elsewhere the line shows the chapter's place (`places` in `src/content/index.js`). The chapter tasks (14 to 20) add years as they open sources.
- **The hand-off between sheets (built in task 17).** A mark with `handoff: true` that is showing when its sheet scrolls away leaves a copy fixed where the reader saw it, clipped to the stage area, and the sheet's own mark hides so there is one ring, not two. The copy holds until the next sheet pins (2.5s at most), 700ms more, then fades over 900ms. A jump of more than a screen (keys, a link) makes none; a scroll of more than a screen and a half removes one; scrolling back shows the sheet's own mark again. Never with reduced motion. The mark must be the one showing at the scene's last moment. Check tool: `npm run handoff -- <slug> <fromMoment> <toMoment> <outdir> [w h]`.
- **A block that turns by itself (task 19).** A moment's `autoturn: '<hand id>'` turns that mirror block after 4 seconds on the moment with the sheet pinned and drawn, holds 3 seconds, turns back; once per visit (sessionStorage), never if the reader turned it first, never with reduced motion. Only chapter VI's `back-try` uses it. Check tool: `npm run autoturn -- <slug> <moment> <hand> <outdir>`.
- **A portrait sheet on a wide stage cannot be seen whole.** The camera covers the stage's width, so a 2140-wide view of the Vitruvian page shows only about 830 pixels of its height at 1440. Views on it are bands (the arms, the navel, the writing) and phones get their own rectangles.
- **The Vitruvian page's last line was outside `main`.** The window ended at 2940 and the writing at about 2960, so the camera could never show it and the `words` order treated it as paper. `main` and both writing regions now reach 3010 (sheets, blank and order rebuilt for that sheet). Frozen frames at any point of a drawing: `npm run frac -- <slug> <moment> <outdir> <f1,f2,...>`.
- **The five-width pass (task 22, 25 November 2026).** What it found: the rail's scene label printed over the reading column below about 1100 wide (now shown there only on hover); the phone's corner mark printed through the text scrolling under it (now on a disc of the leaf's paper); a close view on the aortic valve reached the scan's top edge at 768 (the scene has a tighter `window`); the year line stepped back when a moment without a year followed one with a year (the later moments now carry their own years; a rule carrying a moment's year to the rest of its scene was tried and reverted, because chapter III's anatomy scene opens on 1489 and then turns to a sheet of about 1510); with JavaScript off, a chapter's address opened at the top of the book (a `<noscript>` refresh to the part's anchor, Base.astro); the top line sat over the text of the sources and about pages (it scrolls away there). A second full pass at all five widths found two more, both fixed: the reverted year rule above, and the top line not fading over a short line at the column's start (a deep passage's link at 768), because it sampled only four points across the screen (now every tenth of the width, rail.js). Check tool for both modes: `npm run modes -- <outdir> [w h]` in `tmp/tools`.
- **Speed (task 23, 25 November 2026).** Lighthouse mobile on / went from 56 to 90-91 in lab conditions (no GPU, `npm run lh -- "" mobile out.json none`; add `devtools` for real throttling); desktop scores 100; first paint of the paper 0.9s with real throttling; layout shift 0.001 (the line under the title when the typeface arrives). Done: leaves off screen skipped by `content-visibility` (first layout 350 to 106ms at 4x CPU), rail.js reads each leaf's box before its stops; `canDraw` is a feature test, not a trial context (500ms); the player refuses a software renderer (no drawing files downloaded) and creates its context before fetching; shaders compile in parallel and textures upload in separate tasks; the hero is eager with high priority on / only; CSS inlined; the browser's chosen file is kept if it holds two thirds of the view, and sharper files wait for the reader's first move (any swap before first input counts as a late LCP: a swap 6s after load measured as an 11s LCP). Trade-off: on a phone the opening shows the 1200 file until the first scroll. A chapter's address no longer fetches the opening's sheet and drawing: stage.js ran its first look before Base.astro scrolled to the chapter, so the page was still at the top of the book (it now waits for DOMContentLoaded while `opening-at` is set); in the slow-4G live check that took the sheets drawn in time from 12 to 16 of 17 and the time pinned on bare paper from 76 to 56 seconds. What remains there is the network: a first desktop scan is 450 to 650KB at quality 76, three seconds on slow 4G, and the sheet the reader passed keeps downloading. Two findings that are not the site: headless Edge with a real GPU spends about 310ms creating the first WebGL context (it starts its GPU process then), which made Lighthouse's "plain" mode score 60; in a windowed browser the same call takes 4ms, and the lab has no GPU. Known and left: scrolling a whole chapter at 1440 on this machine drops about 2% of frames at 170Hz, mostly in one or two frames of about 100ms where the GPU draws a large scan for the first time (the armoured vehicle as it comes into view, the parachute as the camera zooms in); not script, not the drawing, the chalk marks or the paper (each ruled out), and removing `will-change` from the camera did not remove it. At 390 the worst such frame was 154ms; the files are now chosen for a screen density of at most 2 (`density()` in stage.js), which brought it to about 120ms and spares 3x phones the desktop's largest scans where a view does not need them. The armoured vehicle still loads its 2100 file on a phone, because its closest view needs it. Tiago accepted the remaining stalls (30 November 2026): smaller scans would remove them at a cost in sharpness. Tools: `lh`, `lhread`, `trace`, `tracetasks`, `prof`, `scroll` (a whole chapter at reading pace in a visible Edge, with long frames: `npm run scroll -- <chapter> [w h] [--still] [--warm] [--trace=file]`) and `traceall` (long events on every thread of a trace) in tmp/tools.
- **The score (task 24, 30 November 2026).** Scores and failed lines are kept out of the repository, in `tmp/score.md`. Tools in tmp/tools: `npm run audit` (scenes, moments, headings with under three moments, drawing scenes without a chalk mark, deep passages and their length, Richter paragraphs cited, and every quotation compared with Richter's text: `--openers` prints each scene's first sentence and the hinges) and `npm run tiles -- <dir>` (contact sheets of a folder of screenshots). The Gutenberg file has slips the audit allows for (0 for O, l for 1, `Podest*a`, paragraph 1301 printed as 1031). Where two papers meet, the lower leaf now fades in over 22 pixels (`.leaf::before`), not 90: the 90-pixel fade read as a gradient band and a straight edge as a cut; Tiago chose the short fade from the three side by side.
- **Check tools (task 12):** `npm run nav -- <outdir> [w h] [--walk]` (the whole book by keyboard, back, reload, pasted link, phone contents), `npm run stops` (every stop and its position), `npm run carry` (the reading mark), `npm run probe -- <path without leading slash> w h <file.js>`.
