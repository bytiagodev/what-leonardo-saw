// Checks that every source the site cites still answers: the pages in src/data/sources.js
// and the Commons page of every image. Usage: node scripts/check-links.mjs
// Some sites refuse automated requests (403, 429) while working fine in a browser: those are listed
// as "refused", not as broken.
import { readFileSync } from 'node:fs';

const text = readFileSync(new URL('../src/data/sources.js', import.meta.url), 'utf8');
const images = JSON.parse(readFileSync(new URL('../data/images.commons.json', import.meta.url), 'utf8'));
const urls = [...new Set([...text.matchAll(/'(https?:\/\/[^']+)'/g)].map((m) => m[1]).concat(images.map((i) => i.page)))];

const headers = { 'User-Agent': 'Mozilla/5.0 (compatible; link-check/1.0)', Accept: 'text/html,*/*' };
const results = { ok: [], refused: [], broken: [] };
// One request at a time to each site, and the sites side by side.
const sites = Map.groupBy(urls, (u) => new URL(u).host);
await Promise.all([...sites.values()].map(async (list) => { for (const url of list) {
  let status = 0;
  try {
    const res = await fetch(url, { headers, redirect: 'follow', signal: AbortSignal.timeout(12000) });
    status = res.status;
  } catch (error) {
    status = error.name === 'TimeoutError' ? 'timeout' : 'failed';
  }
  const kind = status === 200 ? 'ok' : [401, 403, 429].includes(status) ? 'refused' : 'broken';
  results[kind].push(`${status}  ${url}`);
  await new Promise((r) => setTimeout(r, 400));
} }));
console.log(`${urls.length} links: ${results.ok.length} ok, ${results.refused.length} refused automated requests, ${results.broken.length} broken`);
for (const kind of ['refused', 'broken']) for (const line of results[kind]) console.log(`${kind.toUpperCase()}  ${line}`);
