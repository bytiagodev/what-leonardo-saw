# 04. Interface

The complaint: "How is this an app? The user scrolls to the bottom then needs to scroll all the way up." The interface has four jobs: show where you are, let you go anywhere, carry you forward without effort, and let you put a hand on the sheet.

## One document

The whole book is one HTML document. Every address serves that same document, opened at a different place.

| Address | Opens at |
| --- | --- |
| `/` | The opening |
| `/inventions`, `/unnoticed`, `/unfinished`, `/advanced`, `/best-and-worst`, `/his-words` | That chapter's mark |
| `/after` | The epilogue |
| any of the above with `#m-<id>` | That moment, for example `/inventions#m-vehicle-gears` |
| `/sources`, `/about`, `/sheet/<id>` | Separate pages, as now |

- Astro builds the same book into each chapter address, with a small inline script that jumps to the right chapter before first paint (no visible scroll from the top).
- As the reader moves, `history.replaceState` keeps the address on the current chapter and moment. Use `replaceState`, not `pushState`, for moments, so the back button does not walk through forty steps. Use `pushState` when the reader jumps by the rail or a link.
- Reload and shared links land on the same moment.
- Images below the current chapter load lazily. The stage image for a scene starts loading when the scene is within two screens.
- Why one document: chapters must flow into each other with no page load, and the rail must be able to move anywhere at once. A page per chapter was the third version, and it is what made the reader scroll back up.
- With JavaScript off the document is still a complete book in order: sticky stages, whole-sheet views, all text, deep passages open.

## The rail

A vertical strip at the right edge, 44 pixels wide, always visible on screens 768 wide and over.

- **Seven marks.** The opening has none, because the top-left "Dimmi" goes there. Six compass circles, 26 pixels across, one per chapter, with the Roman numeral beside each on hover. Then a seventh, smaller, filled dot for the epilogue.
- **A compass circle** is a thin ring with a pin-prick at its centre, drawn in the sheet's ink. Read chapters have a slightly larger filled centre. The open chapter's ring is chalk and heavier. Unread chapters are at half strength.
- **Ticks:** under the open chapter's circle, one short horizontal tick per moment. The current one is longer and chalk. Scene boundaries get a little more space. A chapter with thirty moments must still fit: ticks are 2 pixels high with 5 pixels between, and if a chapter has more than twenty-four, group them by scene (one tick per scene, with the current scene's moments expanded).
- **Label:** beside the current tick, right-aligned to the rail, the name of the scene in italic chalk: "The armoured vehicle". It fades after 2 seconds of no movement and returns on hover or movement.
- **Hover** on a circle: the question, in full, on a small paper label. **Click:** go to that chapter's mark. **Click a tick:** go to that moment.
- **The rail takes its colours from the leaf under it.** On blue paper it is near-black and red. It uses `mix-blend-mode: multiply` so it sits in the paper, as in preview 1.
- The rail is real links (`<nav>` with `<a>`), so it works with JavaScript off and with a screen reader.
- The first time a chapter mark is reached, its circle on the rail is drawn with a compass motion (a 500ms stroke) as the same circle appears large on the leaf. After that it is simply there.

### On phones

There is no room for a rail beside the column.

- A single compass circle sits at the bottom right, 44 pixels, with the chapter numeral inside and the ring filled round its edge in chalk to show progress through the chapter.
- Tap it: a contents leaf rises over the page, on paper. It lists the opening, the six questions with their numerals, and the epilogue. Under the open chapter its scenes are listed by name. Tap any line to go. Tap outside or swipe down to close.
- This is a contents page inside a book, reached on purpose. It is not the opening. The opening must never be a list of links.

## Moving forward

- **Scrolling is native.** No scroll hijacking, no snap that fights the reader. The page is an ordinary tall document.
- **Keyboard:**

| Key | Action |
| --- | --- |
| Down, Space, Page Down, J | Next moment (smooth scroll, 500ms) |
| Up, Shift+Space, Page Up, K | Previous moment |
| Right, Left | Next and previous scene |
| 1 to 6 | Go to that chapter. 0: the opening. 7: the epilogue |
| M | Mirror the handwriting in view |
| W | Whole sheet, and back |
| Enter on a deep-passage link | Open or close it |
| Escape | Close whatever is open |
| Home, End | Start and end of the current chapter |

  Keys do nothing while focus is in a control that needs them. Focus rings are visible, in chalk.
- **A hint, once.** On the opening, after the sheet has drawn, one faint line: "scroll, or press the down arrow". It is removed after the first movement and never shown again in that visit.
- **Chapter to chapter.** After the verdict comes the hinge leaf, then the next chapter's mark, in the same document. The reader just keeps going. The year line and the rail change as the mark arrives.
- **The reading mark.** `localStorage` keeps the last moment reached and which sheets have already drawn. On return to `/`, one line under the phrase: "Carry on from the map of Imola". Wrap storage in try and catch. The site must work with storage blocked.

## A hand on the sheet

Three things the reader can do to a sheet. None is needed to follow the story.

### Whole sheet

- A small italic control at the stage's lower right: "whole sheet".
- The stage grows to the full viewport, the view pulls back to the entire sheet, and the reader can drag and zoom (wheel, pinch, double tap), up to 1.5 times native and no further.
- The credit line and the holding institution appear along the bottom, with "what the whole sheet shows" where the current `/sheet/<id>` page has text.
- Escape, W, or "back to the text" returns to the same moment and the same view.
- This replaces the "See the whole sheet" link that left the page.

### Mirror and read

- Wherever the data marks a block of his handwriting (`hands` in `07-sheets.md`), the block can be tapped, or M pressed while it is in view.
- The block turns over in place, left to right, in 400ms: the same pixels, mirrored, so the letters run the ordinary way. It stays inside its own rectangle.
- Under the stage, in the column, the English for that block appears as his words with its Richter number, if it is not already the text of the current moment.
- A second tap turns it back.
- Only blocks with a translation that was checked against Richter are tappable. Do not make a block tappable and then have nothing to say.
- On first reaching a sheet with a tappable block, the block's corner carries a small chalk tick. No tooltip, no pulsing.

### Deep passages

- In the column, a chalk-underlined line in italic: "Read the whole letter", "Everything the boy stole", "Twenty more prophecies".
- It opens in place, pushing the text below it down. It is a `<details>` element so it works without JavaScript.
- While a deep passage is open the stage stays on the sheet for that scene, and may move to a quiet view (the whole sheet) so the reading is not interrupted by camera moves.
- A closing line at its end: "Close" and the count, "9 paragraphs of his, Richter 1340".
- The rail shows an open deep passage as a longer, hollow tick.

## Pointer and focus

- **The pointer must never disappear.** Tiago reported that "the mouse disappears often in the pages". No `cursor: none` exists in the current CSS, so the cause is unknown. Suspects, in order: large layers with `mix-blend-mode` under the pointer on Windows, the full-width canvas in `Writing.astro`, and fonts or images repainting under a composited layer. Reproduce it with a real mouse on Windows in Chrome and Edge before building anything else, find the cause, and write it into `11-pitfalls.md`.
- Pointer shapes: default over text, pointer over anything clickable, grab and grabbing in the whole-sheet view. Nothing else.
- Everything clickable has a hit area of at least 44 by 44 pixels on touch screens.
- Focus order follows reading order. The rail comes after the content in the tab order and has a "skip to rail" link at the top.

## Accessibility

- Every stage image has alt text for the whole sheet (they exist in `data/sheets.json`), and each moment's text is ordinary HTML in reading order, so a screen reader gets the full story without the camera.
- Camera moves and marks are decorative to assistive technology: `aria-hidden` on the mark layer.
- Deep passages are `<details>` with a real `<summary>`.
- Language: `lang="en"`, with `lang="it"` on Italian words such as *Dimmi*.
- Reduced motion is covered in `03-design.md`.

## What the interface never does

- No hamburger menu, no modal that asks a question, no cookie banner (the site sets no cookies).
- No progress percentage, no "5 min read", no share buttons.
- No sound.
- No autoplay that moves the page. The sheet may draw; the document never scrolls on its own.
- No tooltip that explains a control. If a control needs explaining, redesign it.
