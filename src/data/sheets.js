// Sheet records written by scripts/build-sheets.mjs: sizes, paper tone, image paths and phone passages.
import records from './sheets.generated.json';

// Notes and marks on a sheet are placed in pixels at this design width.
export const BASE = 1440;

export function sheetById(id) {
  const found = records[id];
  if (!found) throw new Error(`Unknown sheet: ${id}. Add it to data/sheets.json and run: npm run sheets`);
  return found;
}
