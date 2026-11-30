# Dimmi

*Dimmi* is Italian for "tell me". This is a website about Leonardo da Vinci that asks six questions about him and answers each one from his own drawings and his own words, in the order of his life:

1. Did his inventions help build the things we use today?
2. What goes unnoticed about him?
3. Why did he leave so much unfinished?
4. How was he so advanced for his time?
5. What was he best at, and least good at?
6. What did he actually write?

An epilogue follows what happened to his notebooks after his death.

## Status

An experiment, no longer in development. It builds and runs, but it is not published.

## What is in it

- **Sheets that draw themselves.** Each drawing starts as blank paper and his ink appears stroke by stroke. A WebGL shader reveals the scan through a per-sheet "order map" (`src/scripts/draw.js`). The blank sheets and order maps are made from the scans by `scripts/build-blank.mjs` and `scripts/build-order.mjs`.
- **A camera on each sheet.** As the text moves on, the view pans and zooms to what it is discussing, and red chalk marks draw themselves around details (`src/scripts/stage.js`).
- **Mirror writing that turns.** His handwriting can be flipped in place to read it the right way round.
- **Real paper.** Every section sits on a texture made from the emptiest patch of one of his own sheets.
- **His words from the source.** Quotations come from Jean Paul Richter's public-domain translation of the notebooks, cited by paragraph number, with sources for every other claim on a separate page.
- **Works without JavaScript** and with reduced motion: the text and every image are still there.

## Running it

```
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`.

The web images are in `public/sheets/`. The original scans they are cut from are not in the repository: `npm run images` fetches them from Wikimedia Commons into `originals/`, and `npm run sheets` cuts them again.

## Images

Leonardo's works are in the public domain. The scans come from Wikimedia Commons, tagged public domain. `CREDITS.md` lists each one with its source and holding institution.

## Built with

[Astro](https://astro.build), plain JavaScript, WebGL, and [sharp](https://sharp.pixelplumbing.com) for the image pipeline.
