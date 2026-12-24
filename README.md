# Dimmi

*Dimmi* is Italian for "tell me". This is a website about who Leonardo da Vinci was: a book you read on a screen. You look at one of his drawings for a while, then you read.

## Status

In development, and not published. What is here is a finished sample: the opening and one chapter, "What goes unnoticed about him?". Five more questions and an ending are planned. The rules it is built by are in `docs/rules.md`.

## What is in it

- **His ink on one paper.** Each drawing is lifted off its scan by `scripts/build-lift.mjs` and laid on the paper of the site as an image with nothing behind it, so a sheet has no edge anywhere.
- **Drawings that draw themselves.** The ink arrives stroke by stroke. A WebGL shader shows it in the order given by a map made for each sheet (`src/scripts/draw.js`).
- **A camera driven by scrolling.** The drawing fills the screen and the scroll travels around it (`src/scripts/look.js`, `src/scripts/camera.js`).
- **A mirror.** He wrote backwards. On one page of his notebook there is a mirror to drag, which turns the writing round and says in English what it says (`src/scripts/mirror.js`).
- **Works without JavaScript** and with reduced motion: the drawings are still pages and all the text is there.

## Running it

```
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`.

The web images are in `public/sheets/`. The original scans they are made from are not in the repository: `npm run images` fetches them from Wikimedia Commons into `originals/`, and `npm run lift` makes the lifted sheets again. The other files in that folder belong to an earlier version and are kept as material.

## Images

Leonardo's works are in the public domain. The scans come from Wikimedia Commons, tagged public domain. `CREDITS.md` lists each one with its source and holding institution.

## Built with

[Astro](https://astro.build), plain JavaScript, WebGL, and [sharp](https://sharp.pixelplumbing.com) for the image pipeline.
