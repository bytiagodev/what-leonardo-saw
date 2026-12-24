// The sheets, written by scripts/build-lift.mjs: the window of the scan, the files and the order of the ink.
import records from './lift.generated.json';

const set = (files) => files.map((f) => `${f.src} ${f.w}w`).join(', ');

export function liftById(id) {
  const s = records[id];
  if (!s) throw new Error(`No sheet: ${id}. Add it to data/lift.json and run: npm run lift`);
  return { ...s, id, srcset: set(s.sheet ?? []), largest: s.sheet?.[s.sheet.length - 1] };
}
