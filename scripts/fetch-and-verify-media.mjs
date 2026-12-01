#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BRANDS_DIR = path.join(ROOT, 'src', 'data', 'brands');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'verifiedMedia.ts');
const USER_AGENT = 'TurboAtlasEduApp/1.0 (https://github.com/turbo-atlas; educational-kids-app)';

const VERIFY_ONLY = process.argv.includes('--verify');

function extractVehicles() {
  const files = fs.readdirSync(BRANDS_DIR).filter((f) => f.endsWith('.ts') && f !== 'index.ts');
  const vehicles = [];
  for (const file of files) {
    const src = fs.readFileSync(path.join(BRANDS_DIR, file), 'utf8');
    const flagshipsPart = src.split('flagships:')[1] || src;
    // Match each flagship block containing id, brandId, name, and wikiPageTitle
    const regex = /id:\s*'([^']+)'[\s\S]*?brandId:\s*'[^']+'[\s\S]*?name:\s*'([^']+)'[\s\S]*?wikiPageTitle:\s*'([^']+)'/g;
    let m;
    while ((m = regex.exec(flagshipsPart)) !== null) {
      vehicles.push({
        id: m[1],
        name: m[2],
        wikiPageTitle: m[3],
        file,
      });
    }
  }
  return vehicles;
}

async function fetchWikiThumbnail(title) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('titles', title);
  url.searchParams.set('prop', 'pageimages|info');
  url.searchParams.set('inprop', 'url');
  url.searchParams.set('pithumbsize', '960');
  url.searchParams.set('redirects', '1');
  url.searchParams.set('format', 'json');

  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT },
  });
  if (!res.ok) return null;
  const data = await res.json();
  const pages = data?.query?.pages || {};
  const firstPage = Object.values(pages)[0];
  if (firstPage?.thumbnail?.source) {
    return {
      imageUrl: firstPage.thumbnail.source,
      attribution: `Wikipedia / Wikimedia Commons (${firstPage.title || title})`,
      pageTitle: firstPage.title || title,
    };
  }
  return null;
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

  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT },
  });
  if (!res.ok) return null;
  const data = await res.json();
  const pages = Object.values(data?.query?.pages || {});
  for (const p of pages) {
    const info = p?.imageinfo?.[0];
    if (info && info.mime?.startsWith('image/') && !info.mime.includes('svg')) {
      const candidate = info.thumburl || info.url;
      if (candidate) {
        return {
          imageUrl: candidate,
          attribution: `Wikimedia Commons (${p.title?.replace(/^File:/, '') || query})`,
          pageTitle: query,
        };
      }
    }
  }
  return null;
}

async function checkImageOk(imageUrl) {
  try {
    const res = await fetch(imageUrl, {
      method: 'HEAD',
      headers: { 'User-Agent': USER_AGENT },
    });
    if (res.ok) return true;
    const getRes = await fetch(imageUrl, {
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

  const entries = {};
  for (const v of vehicles) {
    process.stdout.write(`Fetching ${v.id} (${v.wikiPageTitle})... `);
    let result = await fetchWikiThumbnail(v.wikiPageTitle);
    if (!result) {
      result = await fetchCommonsSearchImage(v.wikiPageTitle);
    }
    if (!result) {
      result = await fetchCommonsSearchImage(v.name);
    }
    if (result && (await checkImageOk(result.imageUrl))) {
      entries[v.id] = result;
      console.log(`OK`);
    } else {
      console.log(`FALLBACK (no valid photo found)`);
    }
  }

  const outLines = [
    'export interface VerifiedMediaEntry {',
    '  imageUrl: string;',
    '  attribution: string;',
    '  pageTitle: string;',
    '}',
    '',
    `export const VERIFIED_MEDIA: Record<string, VerifiedMediaEntry> = ${JSON.stringify(entries, null, 2)};`,
    '',
  ];
  fs.writeFileSync(OUT_FILE, outLines.join('\n'), 'utf8');
  console.log(
    `Wrote ${Object.keys(entries).length}/${vehicles.length} verified photos to src/data/verifiedMedia.ts`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
