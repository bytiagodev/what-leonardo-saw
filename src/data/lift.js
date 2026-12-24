// The sheets as his ink alone, written by scripts/build-lift.mjs: the window of the scan, the files, the order of the ink.
import records from './lift.generated.json';

export function liftById(id) {
  const s = records[id];
  if (!s) throw new Error(`No lifted sheet: ${id}. Add it to data/lift.json and run: npm run lift`);
  return { ...s, id, srcset: s.files.map((f) => `${f.src} ${f.w}w`).join(', '), largest: s.files[s.files.length - 1] };
}
