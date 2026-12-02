#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_FILE = path.join(ROOT, 'src', 'data', 'verifiedVideos.ts');
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
const YT_HEADERS = {
  'User-Agent': UA,
  'Accept-Language': 'en-US,en;q=0.9',
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const BRAND_QUERIES = {
  ford: ['Ford GT40 1966 Le Mans Mustang GTD official', 'Ford F-150 Raptor R official'],
  tesla: ['Tesla Model S Plaid launch acceleration', 'Tesla Cybertruck official engineering'],
  chevrolet: ['Chevrolet Corvette ZR1 C8 official', '1963 Corvette Split Window Sting Ray'],
  dodge: ['Dodge Viper ACR 8.4L V10 track', 'Dodge Challenger Demon 170 launch'],
  cadillac: ['Cadillac CT5-V Blackwing exhaust sound', 'Cadillac V-Series R Le Mans V8 sound'],
  rivian: ['Rivian R1T quad motor off road trail', 'Rivian R1S Gear Tunnel features'],
  peterbilt: ['Peterbilt 379 389 heavy truck highway', 'How semi truck air brakes work'],
  kenworth: ['Kenworth W900 semi truck diesel sound', 'Kenworth T680 heavy truck aero'],
  delorean: ['DeLorean DMC-12 gullwing doors review', '1981 DeLorean DMC-12 stainless steel'],
  honda: ['Honda NSX Ayrton Senna Suzuka', 'Honda Civic Type R FL5 VTEC track'],
  nissan: ['Nissan GT-R R35 Nismo acceleration', 'Nissan Skyline GT-R R34 sound'],
  subaru: ['Subaru Impreza WRX STI rally sound', 'Subaru Boxer engine AWD snow'],
  mazda: ['Mazda 787B 4 rotor Le Mans sound', 'Mazda MX-5 Miata RX-7 FD'],
  lexus: ['Lexus LFA V10 exhaust sound', 'Lexus LS 400 champagne glass commercial'],
  mitsubishi: ['Mitsubishi Lancer Evolution rally sound', 'Mitsubishi Pajero Dakar rally'],
  isuzu: ['Isuzu diesel engine N-Series cab over truck', 'Isuzu VehiCROSS 4x4 review'],
  hyundai: ['Hyundai Ioniq 5 N drift track review', 'Hyundai N Vision 74 hydrogen concept'],
  kia: ['Kia EV6 GT drift track launch', 'Kia EV9 SUV features review'],
  bmw: ['BMW M1 M3 classic straight six sound', 'BMW i Vision Dee E-Ink color changing'],
  audi: ['Audi Sport Quattro rally 5 cylinder sound', 'Audi R8 V10 Performance acceleration'],
  volkswagen: ['Volkswagen Beetle 1963 classic', 'Volkswagen ID. Buzz electric bus'],
  fiat: ['Fiat 500 Lingotto rooftop test track', 'Abarth 595 695 exhaust sound'],
  'alfa-romeo': ['Alfa Romeo Giulia Quadrifoglio exhaust', 'Alfa Romeo 33 Stradale V8'],
  pagani: ['Pagani Zonda F Huayra V12 sound', 'Pagani Utopia exhaust revving'],
  mclaren: ['McLaren F1 240 mph V12 sound', 'McLaren P1 Speedtail active aero'],
  'aston-martin': ['Aston Martin Valkyrie V12 sound', 'Aston Martin DB5 Silver Birch classic'],
  'land-rover': ['Land Rover Defender OCTA off road', 'Range Rover off road 4x4 wading'],
  'rolls-royce': ['Rolls-Royce Phantom Spectre features', 'Rolls-Royce Spirit of Ecstasy retract'],
  mini: ['Mini Cooper S 1964 Monte Carlo rally', 'MINI Cooper SE electric round OLED'],
  bugatti: ['Bugatti Chiron Super Sport 300 mph run', 'Bugatti Veyron W16 acceleration'],
  renault: ['Renault 5 Turbo rally classic sound', 'Renault 5 E-Tech electric review'],
  peugeot: ['Peugeot 205 T16 Group B rally sound', 'Peugeot 9X8 Le Mans hypercar'],
  koenigsegg: ['Koenigsegg Jesko Absolut 0-400-0 record', 'Koenigsegg Gemera dihedral doors'],
  saab: ['Saab 900 Turbo classic exhaust review', 'Saab Night Panel dashboard fighter'],
  geely: ['Zeekr 001 FR tank turn 1247 hp', 'Geely Galaxy E8 EV features'],
  nio: ['NIO EP9 Nurburgring lap onboard', 'NIO electric battery swap station 3 min'],
  xiaomi: ['Xiaomi SU7 Ultra Nurburgring 1548 hp', 'Xiaomi SU7 factory assembly robotics'],
  faw: ['FAW Jiefang J7 heavy truck', 'Jiefang CA10 classic Chinese truck'],
};

function readBrandCaptions() {
  const map = new Map();
  const expDir = path.join(ROOT, 'src', 'data', 'brands', 'expanded');
  for (const f of fs.readdirSync(expDir).filter((x) => x.endsWith('.ts'))) {
    const s = fs.readFileSync(path.join(expDir, f), 'utf8');
    const blocks = s.split(/(?=^\s*id:\s*'[a-z0-9-]+',\s*\n\s*name:)/gm).slice(1);
    for (const b of blocks) {
      const id = b.match(/^\s*id:\s*'([^']+)'/)?.[1];
      if (!id) continue;
      const vidPart = b.split(/\bvideos:\s*\[/)[1]?.split(/\bfunFacts:\s*\[/)[0] || '';
      const caption = vidPart.match(/caption:\s*'((?:\\'|[^'])+)'/)?.[1]?.replace(/\\'/g, "'") || '';
      const hlBlock = vidPart.match(/highlights:\s*\[([\s\S]*?)\]/)?.[1] || '';
      const highlights = [...hlBlock.matchAll(/'((?:\\'|[^'])+)'/g)].map((m) =>
        m[1].replace(/\\'/g, "'")
      );
      map.set(id, { caption, highlights });
    }
  }
  return map;
}

async function searchYouTubeIds(query) {
  try {
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    const res = await fetch(url, { headers: YT_HEADERS });
    if (!res.ok) return [];
    const html = await res.text();
    if (/sorry\/index|g-recaptcha|unusual traffic/i.test(html)) {
      throw new Error('CAPTCHA / unusual traffic gate encountered on YouTube');
    }
    const ids = [];
    const seen = new Set();
    for (const m of html.matchAll(/"videoId":"([A-Za-z0-9_-]{11})"/g)) {
      if (!seen.has(m[1])) {
        seen.add(m[1]);
        ids.push(m[1]);
        if (ids.length >= 8) break;
      }
    }
    return ids;
  } catch (err) {
    if (String(err?.message || '').includes('CAPTCHA')) throw err;
    return [];
  }
}

async function verifyVideoPlayable(id) {
  try {
    const oeUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`;
    const oeRes = await fetch(oeUrl, { headers: YT_HEADERS });
    if (!oeRes.ok) return null;
    const oeData = await oeRes.json();

    const thRes = await fetch(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, {
      method: 'HEAD',
      headers: { 'User-Agent': UA },
    });
    if (!thRes.ok) return null;

    try {
      const embRes = await fetch(`https://www.youtube.com/embed/${id}`, {
        headers: YT_HEADERS,
      });
      if (embRes.ok) {
        const embHtml = await embRes.text();
        if (/"playabilityStatus":\s*\{"status":\s*"(ERROR|UNPLAYABLE|LOGIN_REQUIRED)"/.test(embHtml)) {
          return null;
        }
      }
    } catch {
      // ignore redirect quirk on embed HTML if oEmbed + thumbnail both succeeded
    }

    return {
      youtubeId: id,
      title: oeData.title || 'Automotive Feature Clip',
      authorName: oeData.author_name || 'YouTube',
    };
  } catch {
    return null;
  }
}

function writeVideosFile(videosMap) {
  const outContent = `export interface VerifiedVideoEntry {
  youtubeId: string;
  title: string;
  authorName: string;
  caption: string;
  highlights: string[];
}

export const VERIFIED_VIDEOS: Record<string, VerifiedVideoEntry[]> = ${JSON.stringify(
    videosMap,
    null,
    2
  )};
`;
  fs.writeFileSync(OUT_FILE, outContent, 'utf8');
}

async function main() {
  const oldSrc = fs.readFileSync(OUT_FILE, 'utf8');
  const jsonText = oldSrc
    .split('VERIFIED_VIDEOS: Record<string, VerifiedVideoEntry[]> = ')[1]
    .replace(/;\s*$/, '');
  const videosMap = JSON.parse(jsonText);
  const captionsMap = readBrandCaptions();

  const brandIds = Object.keys(BRAND_QUERIES);
  const missing = brandIds.filter((id) => !videosMap[id] || videosMap[id].length === 0);
  console.log(`Discovering verified playable clips for ${missing.length} expanded brands...`);

  for (const id of missing) {
    const queries = BRAND_QUERIES[id];
    const meta = captionsMap.get(id) || { caption: `${id} in action`, highlights: [] };
    const picked = [];
    const seenIds = new Set();

    for (const q of queries) {
      if (picked.length >= 2) break;
      const candIds = await searchYouTubeIds(q);
      for (const cid of candIds) {
        if (seenIds.has(cid)) continue;
        seenIds.add(cid);
        const info = await verifyVideoPlayable(cid);
        if (info) {
          picked.push({
            youtubeId: info.youtubeId,
            title: info.title,
            authorName: info.authorName,
            caption: meta.caption,
            highlights:
              meta.highlights.length > 0
                ? meta.highlights
                : [`Watch ${info.title}`, 'Verified playable vehicle footage'],
          });
          break;
        }
      }
    }

    if (picked.length > 0) {
      videosMap[id] = picked;
      writeVideosFile(videosMap);
      console.log(`OK ${id}: ${picked.length} clip(s) -> ${picked.map((x) => x.youtubeId).join(', ')}`);
    } else {
      console.error(`FAILED ${id}: no playable embed found`);
      process.exitCode = 1;
    }
    await sleep(180);
  }

  writeVideosFile(videosMap);
  console.log(`Saved ${Object.keys(videosMap).length} brand video collections -> ${path.relative(ROOT, OUT_FILE)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
