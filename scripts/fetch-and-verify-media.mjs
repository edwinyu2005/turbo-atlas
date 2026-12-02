#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BRANDS_DIR = path.join(ROOT, 'src', 'data', 'brands');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'verifiedMedia.ts');
const USER_AGENT = 'TurboAtlasEduApp/1.0 (https://github.com/turbo-atlas; educational-kids-app)';

const VERIFY_ONLY = process.argv.includes('--verify');

function walkTsFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkTsFiles(full));
    else if (entry.name.endsWith('.ts') && entry.name !== 'index.ts') out.push(full);
  }
  return out;
}

function extractVehicles() {
  const files = walkTsFiles(BRANDS_DIR);
  const vehicles = [];
  for (const file of files) {
    const src = fs.readFileSync(file, 'utf8');
    const flagshipsBlocks = src.split(/\bflagships:\s*\[/g).slice(1);
    for (const block of flagshipsBlocks) {
      const flagshipsPart = block.split(/\bmechanicsLabId:|\bvideos:/)[0] || block;
      const regex =
        /id:\s*'([^']+)'[\s\S]*?brandId:\s*'[^']+'[\s\S]*?name:\s*'((?:\\'|[^'])+)'[\s\S]*?wikiPageTitle:\s*'((?:\\'|[^'])+)'/g;
      let m;
      while ((m = regex.exec(flagshipsPart)) !== null) {
        vehicles.push({
          id: m[1],
          name: m[2].replace(/\\'/g, "'"),
          wikiPageTitle: m[3].replace(/\\'/g, "'"),
          file: path.relative(BRANDS_DIR, file),
        });
      }
    }
  }
  return vehicles;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchWithRetry(url, options = {}, retries = 3) {
  for (let i = 0; i <= retries; i++) {
    const res = await fetch(url, options);
    if (res.status !== 429 && res.status < 500) return res;
    await sleep(600 * (i + 1));
  }
  return fetch(url, options);
}

const isRealPhotoUrl = (u) => Boolean(u) && !/\.svg/i.test(u);

const COMMONS_PHOTO_OVERRIDES = {
  'volvo-vera': ['Volvo FH Aero Electric', 'Volvo FH Electric'],
  'subaru-viziv-gt': ['Subaru Viziv', 'Subaru Sport Mobility'],
  'mazda-iconic-sp': ['Mazda Iconic SP', 'Mazda RX-Vision'],
  'mitsubishi-dx': ['Mitsubishi Delica', 'Mitsubishi Outlander'],
  'peterbilt-359': ['Peterbilt 359', 'Peterbilt truck'],
  'peterbilt-579ev': ['Peterbilt 579', 'Peterbilt semi truck'],
  'peterbilt-supertruck-2': ['Peterbilt 579', 'Peterbilt truck'],
};

async function fetchWikiBatch(titles) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('titles', titles.join('|'));
  url.searchParams.set('prop', 'pageimages|info');
  url.searchParams.set('inprop', 'url');
  url.searchParams.set('pithumbsize', '960');
  url.searchParams.set('redirects', '1');
  url.searchParams.set('format', 'json');

  const res = await fetchWithRetry(url, {
    headers: { 'User-Agent': USER_AGENT },
  });
  if (!res.ok) return new Map();
  const data = await res.json();

  const normMap = new Map();
  for (const n of data?.query?.normalized || []) normMap.set(n.from, n.to);
  const redirMap = new Map();
  for (const r of data?.query?.redirects || []) redirMap.set(r.from, r.to);

  const pagesByTitle = new Map();
  for (const p of Object.values(data?.query?.pages || {})) {
    if (p.missing === undefined && isRealPhotoUrl(p.thumbnail?.source)) {
      pagesByTitle.set(p.title, p);
    }
  }

  const out = new Map();
  for (const orig of titles) {
    let t = orig;
    if (normMap.has(t)) t = normMap.get(t);
    if (redirMap.has(t)) t = redirMap.get(t);
    if (normMap.has(t)) t = normMap.get(t);
    const page = pagesByTitle.get(t);
    if (page) {
      out.set(orig, {
        imageUrl: page.thumbnail.source,
        attribution: `Wikipedia / Wikimedia Commons (${page.title || orig})`,
        pageTitle: page.title || orig,
      });
    }
  }
  return out;
}

async function fetchCommonsSearchImage(query) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('generator', 'search');
  url.searchParams.set('gsrnamespace', '6');
  url.searchParams.set('gsrsearch', `${query} filetype:bitmap`);
  url.searchParams.set('gsrlimit', '4');
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|mime|size');
  url.searchParams.set('iiurlwidth', '960');
  url.searchParams.set('format', 'json');

  const res = await fetchWithRetry(url, {
    headers: { 'User-Agent': USER_AGENT },
  });
  if (!res.ok) return null;
  const data = await res.json();
  const pages = Object.values(data?.query?.pages || {});
  for (const p of pages) {
    const info = p?.imageinfo?.[0];
    const title = p.title || '';
    if (
      info &&
      info.mime?.startsWith('image/') &&
      !info.mime.includes('svg') &&
      !/logo|wordmark|emblem|icon/i.test(title) &&
      isRealPhotoUrl(info.thumburl || info.url)
    ) {
      const candidate = info.thumburl || info.url;
      if (candidate) {
        return {
          imageUrl: candidate,
          attribution: `Wikimedia Commons (${title.replace(/^File:/, '') || query})`,
          pageTitle: query,
        };
      }
    }
  }
  return null;
}

async function checkImageOk(imageUrl) {
  try {
    const res = await fetchWithRetry(imageUrl, {
      method: 'HEAD',
      headers: { 'User-Agent': USER_AGENT },
    });
    if (res.ok) return true;
    const getRes = await fetchWithRetry(imageUrl, {
      method: 'GET',
      headers: { 'User-Agent': USER_AGENT, Range: 'bytes=0-1024' },
    });
    return getRes.ok;
  } catch {
    return false;
  }
}

async function main() {
  const vehicles = extractVehicles();
  console.log(`Found ${vehicles.length} flagship vehicles across brand files.`);

  if (VERIFY_ONLY) {
    const content = fs.readFileSync(OUT_FILE, 'utf8');
    const urlMatches = [...content.matchAll(/["']?imageUrl["']?:\s*["']([^"']+)["']/g)].map((m) => m[1]);
    console.log(`Verifying ${urlMatches.length} image URLs in verifiedMedia.ts...`);
    let okCount = 0;
    let failCount = 0;
    for (const u of urlMatches) {
      const ok = await checkImageOk(u);
      if (ok) okCount++;
      else {
        failCount++;
        console.warn(`FAILED: ${u}`);
      }
    }
    console.log(`Verification complete: ${okCount} OK, ${failCount} failed.`);
    if (urlMatches.length < vehicles.length || failCount > 0) {
      process.exitCode = 1;
    }
    return;
  }

  let existing = {};
  if (fs.existsSync(OUT_FILE)) {
    try {
      const oldSrc = fs.readFileSync(OUT_FILE, 'utf8');
      const jsonPart = oldSrc
        .split('VERIFIED_MEDIA: Record<string, VerifiedMediaEntry> = ')[1]
        ?.replace(/;\s*$/, '');
      if (jsonPart) existing = JSON.parse(jsonPart);
    } catch {
      existing = {};
    }
  }

  const entries = { ...existing };
  const pending = vehicles.filter((v) => !isRealPhotoUrl(entries[v.id]?.imageUrl));
  console.log(`Resolving ${pending.length} new photos (${vehicles.length - pending.length} cached)...`);

  for (let i = 0; i < pending.length; i += 25) {
    const batch = pending.slice(i, i + 25);
    const titles = [...new Set(batch.map((v) => v.wikiPageTitle))];
    const wikiMap = await fetchWikiBatch(titles);

    for (const v of batch) {
      const queries = COMMONS_PHOTO_OVERRIDES[v.id] || [];
      let result = queries.length ? null : wikiMap.get(v.wikiPageTitle);
      for (const q of queries) {
        if (!result) result = await fetchCommonsSearchImage(q);
      }
      if (!result) {
        result = await fetchCommonsSearchImage(v.wikiPageTitle);
      }
      if (!result) {
        result = await fetchCommonsSearchImage(v.name);
      }
      if (result && isRealPhotoUrl(result.imageUrl) && (await checkImageOk(result.imageUrl))) {
        entries[v.id] = result;
        process.stdout.write('.');
      } else {
        console.warn(`\nFALLBACK (no valid photo found): ${v.id} (${v.wikiPageTitle})`);
      }
      await sleep(80);
    }
  }
  console.log('');

  const activeSet = new Set(vehicles.map((v) => v.id));
  const ordered = {};
  for (const v of vehicles) {
    if (entries[v.id] && activeSet.has(v.id)) {
      ordered[v.id] = entries[v.id];
    }
  }

  const outLines = [
    'export interface VerifiedMediaEntry {',
    '  imageUrl: string;',
    '  attribution: string;',
    '  pageTitle: string;',
    '}',
    '',
    `export const VERIFIED_MEDIA: Record<string, VerifiedMediaEntry> = ${JSON.stringify(ordered, null, 2)};`,
    '',
  ];
  fs.writeFileSync(OUT_FILE, outLines.join('\n'), 'utf8');
  console.log(
    `Wrote ${Object.keys(ordered).length}/${vehicles.length} verified photos to src/data/verifiedMedia.ts`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
