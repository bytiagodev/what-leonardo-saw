# Dimmi

*Dimmi* is Italian for "tell me". This is a website about who Leonardo da Vinci was: a book you read on a screen. You look at one of his drawings for a while, then you read.

## Status

In development, and not published. What is here is a finished sample: the opening and one chapter, "Did his inventions help build the things we use today?". Five more questions and an ending are planned. The rules it is built by are in `docs/rules.md`.

## What is in it

- **One argument on one sheet.** The chapter is told on his drawing of an armoured vehicle, one part of the sheet at a time, with the words under it (`src/components/Plate.astro`).
- **His sheets, edge to edge.** Shown as they were scanned, with stains and torn edges, brought to the one paper colour of the site by `scripts/build-lift.mjs`.
- **A drawing that draws itself.** The ink of the first sheet arrives stroke by stroke. A WebGL shader shows it in the order given by a map made for the sheet (`src/scripts/draw.js`, `src/scripts/look.js`).
- **Chalk that explains.** Red arrows, ours, are drawn over the wheels to show why the machine could not move.
- **Works without JavaScript** and with reduced motion: the drawings are still pages and all the text is there.

## Running it

```
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`.

The web images are in `public/sheets/`. The original scans they are made from are not in the repository: `npm run images` fetches them from Wikimedia Commons into `originals/`, and `npm run lift` makes the sheets again. The other files in that folder belong to an earlier version and are kept as material.

## Images

Leonardo's works are in the public domain. The scans come from Wikimedia Commons, tagged public domain. `CREDITS.md` lists each one with its source and holding institution.

## Built with

[Astro](https://astro.build), plain JavaScript, WebGL, and [sharp](https://sharp.pixelplumbing.com) for the image pipeline.
