#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_FILE = path.join(ROOT, 'src', 'data', 'timelineMedia.ts');
const USER_AGENT =
  'TurboAtlasEduApp/1.0 (https://github.com/edwinyu2005/turbo-atlas; educational-app)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchWithRetry(url, options = {}, retries = 3) {
  for (let i = 0; i <= retries; i++) {
    const res = await fetch(url, options);
    if (res.status !== 429 && res.status < 500) return res;
    await sleep(600 * (i + 1));
  }
  return fetch(url, options);
}

function walkTsFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkTsFiles(full));
    else if (entry.name.endsWith('.ts') && entry.name !== 'index.ts') {
      results.push(full);
    }
  }
  return results;
}

function collectTimelineItems() {
  const map = new Map();

  // 1. Collect from src/data/timelineEnrichments.ts
  const enrichPath = path.join(ROOT, 'src', 'data', 'timelineEnrichments.ts');
  if (fs.existsSync(enrichPath)) {
    const src = fs.readFileSync(enrichPath, 'utf8');
    const regex =
      /'([^']+)'\s*:\s*\{[\s\S]*?wikiPageTitle:\s*'((?:\\'|[^'])+)'/g;
    let m;
    while ((m = regex.exec(src)) !== null) {
      map.set(m[1], m[2].replace(/\\'/g, "'"));
    }
  }

  // 2. Collect inline timeline wikiPageTitle entries from brand files
  const brandFiles = walkTsFiles(path.join(ROOT, 'src', 'data', 'brands'));
  for (const file of brandFiles) {
    const src = fs.readFileSync(file, 'utf8');
    // Match each exported brand object block or single brand file
    const brandBlocks = src.split(/(?=\bid:\s*'[a-z0-9-]+',\s*\n\s*name:)/g);
    for (const block of brandBlocks) {
      const idMatch = block.match(/^\s*id:\s*'([^']+)'/);
      if (!idMatch) continue;
      const brandId = idMatch[1];
      const tlSection = block.split(/\btimeline:\s*\[/)[1];
      if (!tlSection) continue;
      const tlBody = tlSection.split(/\bflagships:\s*\[|\bdisappearedStory:/)[0];
      const itemRegex =
        /year:\s*'([^']+)'[\s\S]*?wikiPageTitle:\s*'((?:\\'|[^'])+)'/g;
      let tm;
      while ((tm = itemRegex.exec(tlBody)) !== null) {
        map.set(`${brandId}:${tm[1]}`, tm[2].replace(/\\'/g, "'"));
      }
    }
  }

  return Array.from(map.entries()).map(([key, wikiPageTitle]) => ({
    key,
    wikiPageTitle,
  }));
}

async function fetchWikiBatch(titles) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('titles', titles.join('|'));
  url.searchParams.set('prop', 'pageimages|info');
  url.searchParams.set('inprop', 'url');
  url.searchParams.set('pithumbsize', '960');
  url.searchParams.set('redirects', '1');
  url.searchParams.set('format', 'json');

  const res = await fetchWithRetry(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) return new Map();
  const data = await res.json();

  const normMap = new Map();
  for (const n of data?.query?.normalized || []) normMap.set(n.from, n.to);
  const redirMap = new Map();
  for (const r of data?.query?.redirects || []) redirMap.set(r.from, r.to);

  const pagesByTitle = new Map();
  for (const p of Object.values(data?.query?.pages || {})) {
    if (p.missing === undefined) {
      pagesByTitle.set(p.title, p);
    }
  }

  const out = new Map();
  for (const origTitle of titles) {
    let resolved = origTitle;
    if (normMap.has(resolved)) resolved = normMap.get(resolved);
    if (redirMap.has(resolved)) resolved = redirMap.get(resolved);
    if (normMap.has(resolved)) resolved = normMap.get(resolved);
    const page = pagesByTitle.get(resolved);
    if (page) {
      out.set(origTitle, {
        imageUrl: page.thumbnail?.source || null,
        wikiUrl:
          page.fullurl ||
          `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`,
        pageTitle: page.title || origTitle,
      });
    }
  }
  return out;
}

const isRealPhotoUrl = (u) => Boolean(u) && !/\.svg/i.test(u);

const TIMELINE_PHOTO_OVERRIDES = {
  'byd:1995': 'BYD electric vehicle',
  'tata:2008': 'Jaguar XF car',
  'pontiac:1926': 'Pontiac 1926 antique automobile',
  'geely:2010': 'Volvo XC90',
  'geely:2017': 'Lotus Emira car',
  'xiaomi:2021': 'Xiaomi SU7 electric',
  'bmw:1916': 'BMW Museum Munich aircraft engine',
  'subaru:1953': 'Subaru 360 classic',
  'mazda:1920': 'Mazda Museum Hiroshima',
  'mazda:2023': 'Mazda RX-Vision',
  'mini:2001': 'Mini Cooper R50',
  'peterbilt:1939': 'Peterbilt antique truck',
  'peterbilt:1967': 'Peterbilt 359',
  'peterbilt:2024': 'Peterbilt 579',
};

async function searchWikiFallback(query) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('list', 'search');
  url.searchParams.set('srsearch', query);
  url.searchParams.set('srlimit', '1');
  url.searchParams.set('format', 'json');
  const res = await fetchWithRetry(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) return null;
  const data = await res.json();
  const hit = data?.query?.search?.[0]?.title;
  if (!hit) return null;
  const map = await fetchWikiBatch([hit]);
  return map.get(hit) || null;
}

async function fetchCommonsSearchImage(query) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('generator', 'search');
  url.searchParams.set('gsrnamespace', '6');
  url.searchParams.set('gsrsearch', `${query} filetype:bitmap`);
  url.searchParams.set('gsrlimit', '5');
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|mime|size');
  url.searchParams.set('iiurlwidth', '960');
  url.searchParams.set('format', 'json');

  const res = await fetchWithRetry(url, { headers: { 'User-Agent': USER_AGENT } });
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
      isRealPhotoUrl(info.thumburl || info.url) &&
      (info.width || 0) >= 320
    ) {
      const candidate = info.thumburl || info.url;
      if (candidate) {
        return {
          imageUrl: candidate,
          attribution: `Wikimedia Commons (${title.replace(/^File:/, '') || query})`,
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
  const items = collectTimelineItems();
  console.log(`Found ${items.length} timeline milestones to resolve.`);

  let existing = {};
  if (fs.existsSync(OUT_FILE)) {
    try {
      const oldSrc = fs.readFileSync(OUT_FILE, 'utf8');
      const jsonPart = oldSrc.split('VERIFIED_TIMELINE_MEDIA: Record<string, TimelineMediaEntry> = ')[1]?.replace(/;\s*$/, '');
      if (jsonPart) existing = JSON.parse(jsonPart);
    } catch {
      existing = {};
    }
  }

  const results = { ...existing };
  const toResolve = items.filter(
    (item) => !isRealPhotoUrl(results[item.key]?.imageUrl) || !results[item.key]?.wikiUrl
  );

  console.log(`Need to fetch/resolve ${toResolve.length} items (${items.length - toResolve.length} cached).`);

  // Batch Wikipedia lookups by 30
  for (let i = 0; i < toResolve.length; i += 30) {
    const batch = toResolve.slice(i, i + 30);
    const titles = [...new Set(batch.map((b) => b.wikiPageTitle))];
    const wikiMap = await fetchWikiBatch(titles);

    for (const item of batch) {
      let info = wikiMap.get(item.wikiPageTitle);
      if (!info) {
        info = await searchWikiFallback(item.wikiPageTitle);
      }
      const rawThumb = info?.imageUrl || null;
      let imageUrl = isRealPhotoUrl(rawThumb) ? rawThumb : null;
      let attribution = `Wikipedia / Wikimedia Commons (${info?.pageTitle || item.wikiPageTitle})`;
      const wikiUrl =
        results[item.key]?.wikiUrl ||
        info?.wikiUrl ||
        `https://en.wikipedia.org/wiki/${encodeURIComponent(item.wikiPageTitle.replace(/ /g, '_'))}`;
      const pageTitle = info?.pageTitle || item.wikiPageTitle;

      const photoOverride = TIMELINE_PHOTO_OVERRIDES[item.key];
      if (!imageUrl || photoOverride) {
        const fallback = await fetchCommonsSearchImage(photoOverride || item.wikiPageTitle);
        if (fallback && isRealPhotoUrl(fallback.imageUrl)) {
          imageUrl = fallback.imageUrl;
          attribution = fallback.attribution;
        }
      }

      if (imageUrl) {
        const ok = await checkImageOk(imageUrl);
        if (!ok) {
          const fallback = await fetchCommonsSearchImage(`${item.wikiPageTitle} car`);
          if (fallback && (await checkImageOk(fallback.imageUrl))) {
            imageUrl = fallback.imageUrl;
            attribution = fallback.attribution;
          } else {
            imageUrl = null;
          }
        }
      }

      if (imageUrl) {
        results[item.key] = { imageUrl, attribution, wikiUrl, pageTitle };
        process.stdout.write('.');
      } else {
        console.warn(`\nWARN: Missing image for ${item.key} (${item.wikiPageTitle})`);
        results[item.key] = {
          imageUrl: '',
          attribution,
          wikiUrl,
          pageTitle,
        };
      }
      await sleep(75);
    }
  }

  // Keep only active keys
  const activeSet = new Set(items.map((x) => x.key));
  const cleaned = {};
  for (const key of items.map((x) => x.key)) {
    if (results[key] && activeSet.has(key)) cleaned[key] = results[key];
  }

  const outContent = `export interface TimelineMediaEntry {
  imageUrl: string;
  attribution: string;
  wikiUrl: string;
  pageTitle: string;
}

export const VERIFIED_TIMELINE_MEDIA: Record<string, TimelineMediaEntry> = ${JSON.stringify(
    cleaned,
    null,
    2
  )};
`;
  fs.writeFileSync(OUT_FILE, outContent, 'utf8');
  const resolvedImgs = Object.values(cleaned).filter((v) => v.imageUrl).length;
  console.log(
    `\nWrote ${Object.keys(cleaned).length} timeline media entries (${resolvedImgs} with images) -> ${path.relative(ROOT, OUT_FILE)}`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
