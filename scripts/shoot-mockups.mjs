// Renders docs/mockups/ledger/*.html to PNG with headless Edge, desktop and phone, and joins each pair.
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import sharp from 'sharp';

const dir = join(dirname(fileURLToPath(import.meta.url)), '../docs/mockups/ledger');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const tmp = join(tmpdir(), `dimmi-shots-${process.pid}`);
mkdirSync(tmp, { recursive: true });

function shoot(url, width, height, name) {
  const out = join(tmp, name + '.png');
  execFileSync(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--user-data-dir=' + join(tmp, 'profile'), '--force-device-scale-factor=1', '--window-size=' + width + ',' + height, '--virtual-time-budget=4000', '--screenshot=' + out, url], { stdio: 'ignore' });
  return out;
}

// Headless Edge will not render narrower than 500px, so the phone view is a 390px frame inside a wider window.
function phone(name, height) {
  const page = pathToFileURL(join(dir, name + '.html')).href;
  const wrap = join(tmp, name + '-frame.html');
  writeFileSync(wrap, '<!doctype html><body style="margin:0"><iframe src="' + page + '" width="390" height="' + height + '" style="border:0;display:block"></iframe>');
  return shoot(pathToFileURL(wrap).href, 500, height, name + '-phone');
}

const shots = [['a-registro', 1000, 1420], ['b-banco', 770, 1420], ['c-sanguigna', 950, 1680]];
for (const [name, deskH, phoneH] of shots) {
  const desk = shoot(pathToFileURL(join(dir, name + '.html')).href, 1440, deskH, name + '-desk');
  const narrow = await sharp(phone(name, phoneH)).extract({ left: 0, top: 0, width: 390, height: phoneH }).toBuffer();
  await sharp({ create: { width: 1440 + 40 + 390, height: Math.max(deskH, phoneH), channels: 3, background: '#808080' } })
    .composite([{ input: desk, left: 0, top: 0 }, { input: narrow, left: 1480, top: 0 }])
    .png({ compressionLevel: 9 })
    .toFile(join(dir, name + '.png'));
  console.log(name);
}
rmSync(tmp, { recursive: true, force: true });
