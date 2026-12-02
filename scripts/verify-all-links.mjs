#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const UA = 'TurboAtlasEduApp/1.0 (https://github.com/turbo-atlas; educational-app)';
const BROWSER_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

const POPULATE_WIKI = process.argv.includes('--populate-wiki');

async function resolveWikiUrlsForQuickPeek() {
  const src = fs.readFileSync(
    path.join(ROOT, 'src', 'data', 'quickPeekBrands.ts'),
    'utf8'
  );
  const matches = [
    ...src.matchAll(/id:\s*'([^']+)',\s*\n\s*name:\s*'([^']+)'/g),
  ].map((m) => ({ id: m[1], name: m[2] }));

  console.log(`Resolving Wikipedia URLs for ${matches.length} Quick-Peek brands...`);

  // Explicit overrides where brand display name includes slashes/parentheses
  const TITLE_OVERRIDES = {
    faw: 'FAW Group',
    jac: 'JAC Motors',
    gwm: 'Great Wall Motor',
    dongfeng: 'Dongfeng Motor',
    changan: 'Changan Automobile',
    'saic-mg': 'SAIC Motor',
    'li-auto': 'Li Auto',
    xiaomi: 'Xiaomi Auto',
    sinotruk: 'Sinotruk',
    wuling: 'SAIC-GM-Wuling',
    mahindra: 'Mahindra & Mahindra',
    'maruti-suzuki': 'Maruti Suzuki',
    'ashok-leyland': 'Ashok Leyland',
    'force-motors': 'Force Motors',
    'hindustan-motors': 'Hindustan Motors',
    honda: 'Honda',
    nissan: 'Nissan',
    subaru: 'Subaru',
    mazda: 'Mazda',
    suzuki: 'Suzuki',
    mitsubishi: 'Mitsubishi Motors',
    isuzu: 'Isuzu',
    hino: 'Hino Motors',
    fuso: 'Mitsubishi Fuso Truck and Bus Corporation',
    'ud-trucks': 'UD Trucks',
    lexus: 'Lexus',
    acura: 'Acura',
    infiniti: 'Infiniti',
    datsun: 'Datsun',
    scion: 'Scion (automobile)',
    hyundai: 'Hyundai Motor Company',
    kia: 'Kia',
    genesis: 'Genesis Motor',
    'kg-mobility': 'KG Mobility',
    daewoo: 'GM Korea',
    proton: 'Proton Holdings',
    perodua: 'Perodua',
    vinfast: 'VinFast',
    holden: 'Holden',
    'w-motors': 'W Motors',
    togg: 'Togg',
    bmw: 'BMW',
    audi: 'Audi',
    volkswagen: 'Volkswagen',
    opel: 'Opel',
    smart: 'Smart (marque)',
    maybach: 'Maybach',
    man: 'MAN Truck & Bus',
    setra: 'Setra',
    apollo: 'Apollo Automobil',
    trabant: 'Trabant',
    borgward: 'Borgward',
    nsu: 'NSU Motorenwerke',
    maserati: 'Maserati',
    'alfa-romeo': 'Alfa Romeo',
    fiat: 'Fiat',
    lancia: 'Lancia',
    pagani: 'Pagani',
    iveco: 'Iveco',
    abarth: 'Abarth',
    pininfarina: 'Automobili Pininfarina',
    autobianchi: 'Autobianchi',
    'land-rover': 'Land Rover',
    jaguar: 'Jaguar Cars',
    'aston-martin': 'Aston Martin',
    mclaren: 'McLaren Automotive',
    'rolls-royce': 'Rolls-Royce Motor Cars',
    bentley: 'Bentley',
    mini: 'Mini (marque)',
    lotus: 'Lotus Cars',
    vauxhall: 'Vauxhall Motors',
    morgan: 'Morgan Motor Company',
    caterham: 'Caterham Cars',
    rover: 'Rover (marque)',
    triumph: 'Triumph Motor Company',
    'austin-healey': 'Austin-Healey',
    tvr: 'TVR',
    bugatti: 'Bugatti',
    renault: 'Renault',
    peugeot: 'Peugeot',
    citroen: 'Citroën',
    alpine: 'Alpine (automobile)',
    'ds-automobiles': 'DS Automobiles',
    simca: 'Simca',
    delahaye: 'Delahaye',
    koenigsegg: 'Koenigsegg',
    polestar: 'Polestar',
    saab: 'Saab Automobile',
    skoda: 'Škoda Auto',
    tatra: 'Tatra (company)',
    'seat-cupra': 'SEAT',
    pegaso: 'Pegaso',
    daf: 'DAF Trucks',
    spyker: 'Spyker Cars',
    dacia: 'Automobile Dacia',
    rimac: 'Rimac Automobili',
    lada: 'Lada',
    kamaz: 'Kamaz',
    tesla: 'Tesla, Inc.',
    ford: 'Ford Motor Company',
    chevrolet: 'Chevrolet',
    dodge: 'Dodge',
    ram: 'Ram Trucks',
    gmc: 'GMC (automobile)',
    cadillac: 'Cadillac',
    buick: 'Buick',
    chrysler: 'Chrysler',
    rivian: 'Rivian',
    lucid: 'Lucid Motors',
    peterbilt: 'Peterbilt',
    kenworth: 'Kenworth',
    mack: 'Mack Trucks',
    freightliner: 'Freightliner Trucks',
    'western-star': 'Western Star Trucks',
    caterpillar: 'Caterpillar Inc.',
    international: 'International Motors',
    mastretta: 'Mastretta',
    troller: 'Troller',
    delorean: 'DeLorean Motor Company',
    oldsmobile: 'Oldsmobile',
    plymouth: 'Plymouth (automobile)',
    saturn: 'Saturn Corporation',
    mercury: 'Mercury (automobile)',
    studebaker: 'Studebaker',
    duesenberg: 'Duesenberg',
    tucker: 'Tucker 48',
    hummer: 'Hummer',
  };

  const result = {};
  // Query Wikipedia in batches of 40
  for (let i = 0; i < matches.length; i += 40) {
    const batch = matches.slice(i, i + 40);
    const titles = batch.map((b) => TITLE_OVERRIDES[b.id] || b.name);
    const api = new URL('https://en.wikipedia.org/w/api.php');
    api.searchParams.set('action', 'query');
    api.searchParams.set('titles', titles.join('|'));
    api.searchParams.set('prop', 'info');
    api.searchParams.set('inprop', 'url');
    api.searchParams.set('redirects', '1');
    api.searchParams.set('format', 'json');

    const res = await fetch(api, { headers: { 'User-Agent': UA } });
    const data = await res.json();
    const pages = Object.values(data?.query?.pages || {});

    const normMap = new Map();
    for (const n of data?.query?.normalized || []) normMap.set(n.from, n.to);
    const redirMap = new Map();
    for (const r of data?.query?.redirects || []) redirMap.set(r.from, r.to);

    const pageByTitle = new Map();
    for (const p of pages) {
      if (p.missing === undefined && p.fullurl) pageByTitle.set(p.title, p.fullurl);
    }

    for (const b of batch) {
      let t = TITLE_OVERRIDES[b.id] || b.name;
      if (normMap.has(t)) t = normMap.get(t);
      if (redirMap.has(t)) t = redirMap.get(t);
      const url = pageByTitle.get(t);
      if (url) {
        result[b.id] = url;
      } else {
        console.warn(`MISSING WIKI PAGE for ${b.id} (${t})`);
      }
    }
  }

  if (POPULATE_WIKI) {
    const outPath = path.join(ROOT, 'src', 'data', 'quickPeekWikiLinks.ts');
    fs.writeFileSync(
      outPath,
      `export const QUICK_PEEK_WIKI_LINKS: Record<string, string> = ${JSON.stringify(result, null, 2)};\n`,
      'utf8'
    );
    console.log(`Wrote ${Object.keys(result).length}/${matches.length} Quick-Peek Wikipedia links.`);
  }
  return { count: Object.keys(result).length, total: matches.length, result };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function checkUrl(url, useBrowserUa = false) {
  const headers = { 'User-Agent': useBrowserUa ? BROWSER_UA : UA };
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const headRes = await fetch(url, { method: 'HEAD', headers, redirect: 'follow' });
      if (headRes.ok) return { ok: true, status: headRes.status };
      if (headRes.status === 429 || headRes.status >= 500) {
        await sleep(500 * (attempt + 1));
        continue;
      }
      const getRes = await fetch(url, {
        method: 'GET',
        headers,
        redirect: 'follow',
      });
      if (getRes.ok) return { ok: true, status: getRes.status };
      if (getRes.status === 429 || getRes.status >= 500) {
        await sleep(500 * (attempt + 1));
        continue;
      }
      return { ok: false, status: getRes.status };
    } catch (err) {
      if (attempt < 2) {
        await sleep(400 * (attempt + 1));
        continue;
      }
      return { ok: false, status: err.message };
    }
  }
  return { ok: false, status: 'retries exhausted' };
}

async function runPool(items, concurrency, worker) {
  const out = new Array(items.length);
  let idx = 0;
  async function next() {
    while (true) {
      const i = idx++;
      if (i >= items.length) return;
      out[i] = await worker(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, next));
  return out;
}

async function checkWikiUrlsBatch(urls) {
  const broken = [];
  const titleByUrl = new Map();
  for (const u of urls) {
    try {
      const parsed = new URL(u);
      const rawTitle = decodeURIComponent(parsed.pathname.replace(/^\/wiki\//, '')).replace(/_/g, ' ');
      titleByUrl.set(u, rawTitle);
    } catch {
      broken.push({ url: u, status: 'invalid-url' });
    }
  }

  const uniqueEntries = [...titleByUrl.entries()];
  for (let i = 0; i < uniqueEntries.length; i += 40) {
    const slice = uniqueEntries.slice(i, i + 40);
    const titles = slice.map(([, t]) => t);
    const api = new URL('https://en.wikipedia.org/w/api.php');
    api.searchParams.set('action', 'query');
    api.searchParams.set('titles', titles.join('|'));
    api.searchParams.set('redirects', '1');
    api.searchParams.set('format', 'json');
    const res = await fetch(api, { headers: { 'User-Agent': UA } });
    if (!res.ok) {
      for (const [u] of slice) broken.push({ url: u, status: res.status });
      continue;
    }
    const data = await res.json();
    const normMap = new Map();
    for (const n of data?.query?.normalized || []) normMap.set(n.from, n.to);
    const redirMap = new Map();
    for (const r of data?.query?.redirects || []) redirMap.set(r.from, r.to);
    const existing = new Set();
    for (const p of Object.values(data?.query?.pages || {})) {
      if (p.missing === undefined) existing.add(p.title);
    }
    for (const [origUrl, origTitle] of slice) {
      let t = origTitle;
      if (normMap.has(t)) t = normMap.get(t);
      if (redirMap.has(t)) t = redirMap.get(t);
      if (normMap.has(t)) t = normMap.get(t);
      if (!existing.has(t)) {
        broken.push({ url: origUrl, status: '404-missing' });
      }
    }
    await sleep(120);
  }
  return broken;
}

async function main() {
  let failures = 0;

  // 1. Quick-Peek Wikipedia URLs
  const wiki = await resolveWikiUrlsForQuickPeek();
  if (wiki.count < wiki.total) {
    failures += wiki.total - wiki.count;
  }

  // 2. Wikimedia Images in verifiedMedia.ts
  const mediaSrc = fs.readFileSync(path.join(ROOT, 'src', 'data', 'verifiedMedia.ts'), 'utf8');
  const imgUrls = [...new Set([...mediaSrc.matchAll(/"imageUrl":\s*"([^"]+)"/g)].map((m) => m[1]))];
  console.log(`\nChecking ${imgUrls.length} unique Wikimedia vehicle image URLs...`);
  let imgOk = 0;
  await runPool(imgUrls, 5, async (u) => {
    const r = await checkUrl(u);
    if (r.ok) imgOk++;
    else {
      failures++;
      console.error(`BROKEN IMAGE (${r.status}): ${u}`);
    }
  });
  console.log(`Images: ${imgOk}/${imgUrls.length} OK`);

  // 3. Verified YouTube Videos in verifiedVideos.ts
  const vidSrc = fs.readFileSync(path.join(ROOT, 'src', 'data', 'verifiedVideos.ts'), 'utf8');
  const vidIds = [...new Set([...vidSrc.matchAll(/"youtubeId":\s*"([^"]+)"/g)].map((m) => m[1]))];
  console.log(`\nChecking ${vidIds.length} unique YouTube videos (oEmbed + thumb)...`);
  let vidOk = 0;
  await runPool(vidIds, 6, async (id) => {
    const oe = await checkUrl(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`, true);
    const th = await checkUrl(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, true);
    if (oe.ok && th.ok) vidOk++;
    else {
      failures++;
      console.error(`BROKEN VIDEO ${id}: oembed=${oe.status} thumb=${th.status}`);
    }
  });
  console.log(`Videos: ${vidOk}/${vidIds.length} OK`);

  // 4. Further Reading URLs in furtherReading.ts & timelineEnrichments.ts
  const refSrc = fs.readFileSync(path.join(ROOT, 'src', 'data', 'furtherReading.ts'), 'utf8');
  const tlEnrichPath = path.join(ROOT, 'src', 'data', 'timelineEnrichments.ts');
  const tlEnrichSrc = fs.existsSync(tlEnrichPath) ? fs.readFileSync(tlEnrichPath, 'utf8') : '';
  const refUrls = [
    ...new Set([
      ...[...refSrc.matchAll(/url:\s*'([^']+)'/g)].map((m) => m[1]),
      ...[...tlEnrichSrc.matchAll(/url:\s*'([^']+)'/g)].map((m) => m[1]),
    ]),
  ];
  console.log(`\nChecking ${refUrls.length} unique Further Reading reference URLs...`);
  const refWikiUrls = refUrls.filter((u) => u.includes('en.wikipedia.org/wiki/'));
  const refExtUrls = refUrls.filter((u) => !u.includes('en.wikipedia.org/wiki/'));
  let refOk = 0;
  const brokenWikiRefs = await checkWikiUrlsBatch(refWikiUrls);
  refOk += refWikiUrls.length - brokenWikiRefs.length;
  for (const b of brokenWikiRefs) {
    failures++;
    console.error(`BROKEN REF (${b.status}): ${b.url}`);
  }
  await runPool(refExtUrls, 2, async (u) => {
    const r = await checkUrl(u, true);
    if (r.ok) refOk++;
    else {
      failures++;
      console.error(`BROKEN REF (${r.status}): ${u}`);
    }
  });
  console.log(`References: ${refOk}/${refUrls.length} OK`);

  // 5. Verified Timeline Media (images + Wikipedia links) in timelineMedia.ts
  const tlMediaPath = path.join(ROOT, 'src', 'data', 'timelineMedia.ts');
  if (fs.existsSync(tlMediaPath)) {
    const tlMediaSrc = fs.readFileSync(tlMediaPath, 'utf8');
    const tlImgUrls = [
      ...new Set(
        [...tlMediaSrc.matchAll(/"imageUrl":\s*"([^"]*)"/g)]
          .map((m) => m[1])
          .filter(Boolean)
      ),
    ];
    const tlWikiUrls = [
      ...new Set([...tlMediaSrc.matchAll(/"wikiUrl":\s*"([^"]+)"/g)].map((m) => m[1])),
    ];
    console.log(`\nChecking ${tlImgUrls.length} unique Timeline archive images and ${tlWikiUrls.length} unique Wikipedia links...`);
    let tlOk = 0;
    await runPool(tlImgUrls, 4, async (u) => {
      const r = await checkUrl(u);
      if (r.ok) tlOk++;
      else {
        failures++;
        console.error(`BROKEN TIMELINE IMAGE (${r.status}): ${u}`);
      }
    });
    const brokenTlWiki = await checkWikiUrlsBatch(tlWikiUrls);
    const tlWikiOk = tlWikiUrls.length - brokenTlWiki.length;
    for (const b of brokenTlWiki) {
      failures++;
      console.error(`BROKEN TIMELINE WIKI (${b.status}): ${b.url}`);
    }
    console.log(`Timeline Images: ${tlOk}/${tlImgUrls.length} OK | Wiki URLs: ${tlWikiOk}/${tlWikiUrls.length} OK`);
  }

  console.log(`\n=== SUMMARY: ${failures} broken link(s) ===`);
  if (failures > 0) process.exitCode = 1;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
