// Where each image appears in the book, read from the content itself, so the credits and the sources page cannot
// drift from the text. A scene's `sheet` or `plate` is the image's id (data/sheets.json gives each sheet the same id as
// its image). Used by scripts/make-credits.mjs and src/pages/sources.astro.
import { opening } from './opening.js';
import { chapters, epilogue } from './index.js';

const label = (part) => (part.numeral ? `Chapter ${part.numeral}` : 'Epilogue');

const parts = [{ name: 'Opening', scenes: opening.scenes }, ...[...chapters, epilogue].map((p) => ({ name: label(p), scenes: p.scenes }))];

/** Image id -> the parts of the book that show it, in reading order, e.g. ['Opening', 'Epilogue']. */
export const usedIn = new Map();
for (const part of parts) {
  for (const scene of part.scenes) {
    const id = scene.sheet ?? scene.plate;
    if (!id) continue;
    const list = usedIn.get(id) ?? [];
    if (!list.includes(part.name)) list.push(part.name);
    usedIn.set(id, list);
  }
}
