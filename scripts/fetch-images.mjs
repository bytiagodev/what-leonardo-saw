// Checks the Commons files listed in data/images.json and downloads them to originals/.
// Usage: node scripts/fetch-images.mjs --check   (metadata only, writes data/images.commons.json)
//        node scripts/fetch-images.mjs           (also downloads whatever passed the check)
//        --only=id,id                            (just these; the other records are kept as they are)
// Only the exact titles in data/images.json are requested. Nothing is searched for.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://commons.wikimedia.org/w/api.php';
const HEADERS = { 'User-Agent': 'dimmi-site-build/1.0 (non-commercial static site image fetch)' };
const checkOnly = process.argv.includes('--check');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strip = (s) => (s ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

async function get(url, attempts = 6) {
  for (let i = 0; i < attempts; i++) {
    const res = await fetch(url, { headers: HEADERS });
    if (res.ok) return res;
    if (res.status !== 429 && res.status < 500) throw new Error(`${res.status} ${url}`);
    const wait = Number(res.headers.get('retry-after')) * 1000 || 5000 * 2 ** i;
    console.log(`  ${res.status}, waiting ${Math.round(wait / 1000)}s`);
    await sleep(wait);
  }
  throw new Error(`gave up on ${url}`);
}

const only = process.argv.filter((a) => a.startsWith('--only=')).flatMap((a) => a.slice(7).split(','));
const every = JSON.parse(readFileSync(join(root, 'data/images.json'), 'utf8'));
const list = every.filter((i) => !only.length || only.includes(i.id));
const out = [];

for (const item of list) {
  const q = new URLSearchParams({
    action: 'query', format: 'json', formatversion: '2', prop: 'imageinfo|revisions',
    iiprop: 'url|size|mime|sha1|extmetadata', rvprop: 'content', rvslots: 'main',
    titles: `File:${item.file}`,
  });
  const data = await (await get(`${API}?${q}`)).json();
  const page = data.query.pages[0];
  const info = page.imageinfo?.[0];
  if (!info) {
    out.push({ ...item, status: 'missing' });
    console.log(`MISSING  ${item.id}: ${item.file}`);
    await sleep(300);
    continue;
  }
  const m = info.extmetadata ?? {};
  const categories = m.Categories?.value ?? '';
  const licence = m.LicenseShortName?.value ?? '';
  const code = m.License?.value ?? '';
  const wikitext = page.revisions?.[0]?.slots?.main?.content ?? '';
  const licenceTags = [...new Set([...wikitext.matchAll(/\{\{\s*(PD-[^{}]*)\}\}/gi)].map((t) => t[1].trim()))];
  const nonPd = /cc[- ]?by|gfdl|fal\b/i.test(`${licence} ${code}`) || /\{\{\s*(cc-|gfdl|fal\b|self\s*\|)/i.test(wikitext);
  const sizeOk = info.width === item.expected[0] && info.height === item.expected[1];
  const record = {
    ...item,
    status: 'ok',
    pixels: [info.width, info.height],
    sizeMatches: sizeOk,
    mime: info.mime,
    bytes: info.size,
    sha1: info.sha1,
    url: info.url,
    page: info.descriptionurl,
    licenceTags,
    licenceShort: strip(licence),
    licenceCode: code,
    nonPublicDomainTag: nonPd,
    categories,
    artist: strip(m.Artist?.value),
    credit: strip(m.Credit?.value),
    objectDescription: strip(m.ImageDescription?.value).slice(0, 400),
  };
  out.push(record);
  console.log(`${nonPd ? 'LICENCE?' : 'ok      '} ${sizeOk ? 'size ok ' : 'SIZE!=  '} ${item.id}: ${info.width}x${info.height}, ${(info.size / 1e6).toFixed(1)} MB, "${record.licenceShort}" (${code})`);
  await sleep(300);
}

const recordPath = join(root, 'data/images.commons.json');
const before = only.length ? JSON.parse(readFileSync(recordPath, 'utf8')) : [];
const records = every.map((i) => out.find((r) => r.id === i.id) ?? before.find((r) => r.id === i.id)).filter(Boolean);
writeFileSync(recordPath, JSON.stringify(records, null, 2) + '\n');
if (checkOnly) process.exit(0);

const dir = join(root, 'originals');
mkdirSync(dir, { recursive: true });
const skip = new Set(process.argv.filter((a) => a.startsWith('--skip=')).flatMap((a) => a.slice(7).split(',')));
for (const r of out) {
  if (r.status !== 'ok' || (r.nonPublicDomainTag && !r.approved) || skip.has(r.id)) { console.log(`skipped  ${r.id}`); continue; }
  const dest = join(dir, r.id + extname(r.file).toLowerCase());
  if (existsSync(dest) && createHash('sha1').update(readFileSync(dest)).digest('hex') === r.sha1) { console.log(`have     ${r.id}`); continue; }
  const buf = Buffer.from(await (await get(r.url)).arrayBuffer());
  const hash = createHash('sha1').update(buf).digest('hex');
  if (hash !== r.sha1) throw new Error(`sha1 mismatch for ${r.id}`);
  writeFileSync(dest, buf);
  console.log(`saved    ${r.id} (${(buf.length / 1e6).toFixed(1)} MB)`);
  await sleep(1500);
}
