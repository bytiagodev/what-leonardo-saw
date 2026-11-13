// Sheet records written by scripts/build-sheets.mjs: paper, colours, credit and the named views of each scan.
import records from './sheets.generated.json';

// Notes and marks on a sheet leaf are placed in pixels at this design width.
export const BASE = 1440;

export function sheetById(id) {
  const found = records[id];
  if (!found) throw new Error(`Unknown sheet: ${id}. Add it to data/sheets.json and run: npm run sheets`);
  return found;
}

export function viewOf(sheet, name) {
  const view = sheet.views[name];
  if (!view) throw new Error(`Sheet ${sheet.id} has no view called ${name}`);
  return view;
}

// The CSS variables that put a leaf, or a whole page, on one sheet's paper.
export function paperVars(id) {
  const s = sheetById(id);
  return `--paper:${s.tone};--paper-tile:url(${s.paper});--ink:${s.ink};--chalk:${s.chalk}`;
}
