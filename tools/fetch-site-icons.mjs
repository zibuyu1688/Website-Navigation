#!/usr/bin/env node
// Fetch official favicons for newly added tools into assets/site-icons/.
// Usage: node tools/fetch-site-icons.mjs <domain> <source-url> [...]
// Prints TSV rows to append to assets/site-icons/sources.tsv.

import { createHash } from 'node:crypto';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const OUT_DIR = path.resolve('assets/site-icons');
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36';

const CANDIDATES = [
  '/apple-touch-icon-180.png',
  '/apple-touch-icon-192x192.png',
  '/apple-touch-icon.png',
  '/favicon.ico',
  '/favicon-32x32.png',
  '/favicon-16x16.png',
  '/favicon.png',
  '/favicon.svg',
];

async function isValidIcon(buf) {
  if (!buf || buf.length < 200) return false;
  if (buf.length > 900_000) return false;
  const head = buf.subarray(0, 16);
  // PNG
  if (head[0] === 0x89 && head[1] === 0x50) return true;
  // ICO
  if (head[0] === 0x00 && head[1] === 0x00 && head[2] === 0x01 && head[3] === 0x00) return true;
  // SVG
  const text = buf.toString('utf8', 0, 300).toLowerCase();
  if (text.includes('<svg')) return true;
  // JPEG / WEBP / GIF
  if (head[0] === 0xff && head[1] === 0xd8) return true;
  if (head.subarray(0, 4).toString('ascii') === 'RIFF') return true;
  if (head.subarray(0, 3).toString('ascii') === 'GIF') return true;
  return false;
}

async function fetchBuf(url) {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, Accept: '*/*' },
      redirect: 'follow',
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    return buf;
  } catch {
    return null;
  }
}

async function findIcon(domain, explicit) {
  const tried = [];
  const order = explicit ? [explicit, ...CANDIDATES] : CANDIDATES;
  for (const pathPart of order) {
    let url;
    if (/^https?:\/\//.test(pathPart)) {
      url = pathPart;
    } else {
      url = `https://${domain}${pathPart}`;
    }
    tried.push(url);
    const buf = await fetchBuf(url);
    if (await isValidIcon(buf)) return { url, buf };
  }
  return { failed: tried };
}

// Arguments are "domain[:explicit-url]" pairs. A bare domain uses the candidate list.
const args = process.argv.slice(2);
const domains = args.map((arg) => {
  const idx = arg.indexOf(':');
  if (idx === -1) return { domain: arg, explicit: null };
  const domain = arg.slice(0, idx);
  const explicit = arg.slice(idx + 1);
  return { domain, explicit: explicit.startsWith('http') ? explicit : null };
});

await mkdir(OUT_DIR, { recursive: true });
const rows = [];
for (const { domain, explicit } of domains) {
  const res = await findIcon(domain, explicit);
  if (!res.buf) {
    console.error(`FAIL ${domain}  tried: ${res.failed.join(', ')}`);
    continue;
  }
  const hash = createHash('md5').update(domain).digest('hex').slice(0, 16);
  const isIco = res.buf[0] === 0x00 && res.buf[1] === 0x00 && res.buf[2] === 0x01;
  const ext = isIco ? 'ico' : res.url.endsWith('.svg') ? 'svg' : 'png';
  const file = `${hash}.${ext}`;
  await writeFile(path.join(OUT_DIR, file), res.buf);
  rows.push(`${domain}\t${file}\t${res.url}\tsite or brand`);
  console.log(`OK   ${domain}\t${file}\t${res.url}`);
}

if (rows.length) {
  console.log('\n--- TSV ---');
  console.log(rows.join('\n'));
}
