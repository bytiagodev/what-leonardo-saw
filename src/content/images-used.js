// Where each image appears, read from the content itself, so the credits and the sources page cannot drift from it.
// Used by scripts/make-credits.mjs and src/pages/sources.astro.
import { parts } from './index.js';

/** Image id -> the parts of the site that show it, in reading order. */
export const usedIn = new Map();
for (const part of parts) for (const id of part.sheets) usedIn.set(id, [...(usedIn.get(id) ?? []), part.name]);
