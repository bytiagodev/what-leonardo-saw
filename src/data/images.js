// The Commons record for each image, as written by scripts/fetch-images.mjs. CREDITS.md is generated from the same file.
import records from '../../data/images.commons.json';

export const images = records;

export function imageById(id) {
  const found = records.find((r) => r.id === id);
  if (!found) throw new Error(`Unknown image: ${id}`);
  return found;
}

export const holderOf = (record) => record.holder;
