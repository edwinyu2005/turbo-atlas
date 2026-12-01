#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const TMP_DIR = '/tmp/turbo-audio-real';
const OUT_DIR = path.join(ROOT, 'public', 'audio');
const CREDITS_FILE = path.join(ROOT, 'src', 'data', 'audioCredits.ts');
const UA = 'TurboAtlasEduApp/1.0 (https://github.com/turbo-atlas; educational-app)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

fs.mkdirSync(TMP_DIR, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

// Curated, verified Wikimedia Commons vehicle & engine recordings
const CURATED_AUDIO = [
  {
    id: 'v12',
    titles: [
      'File:Ferrari Daytona SP3 with Novitec exhaust - engine and exhaust sound (YouTube owXTB3BlLX4).opus',
      'File:Lamborghini Aventador SVJ with Fi Exhaust - engine and exhaust sound (YouTube NCbywZoYDKE).opus',
      'File:Ferrari 599 GTB Fiorano - engine and exhaust sound (Flickr 3087503901).flac',
    ],
  },
  {
    id: 'flat6',
    titles: [
      'File:Porsche 911 (997) with Fi Exhaust - engine and exhaust sound (YouTube yl3DF55o5Tk).opus',
      'File:2006 Porsche Cayman S engine sound.wav',
    ],
  },
  {
    id: 'v8',
    titles: [
      'File:Mercedes-Benz E63 AMG - engine and exhaust sound (YouTube xgud4Ao26co).opus',
      'File:Mercedes-Benz C63 with iPE exhaust - engine and exhaust sound (YouTube Y94HruXpYRY).opus',
    ],
  },
  {
    id: 'muscle',
    titles: [
      'File:Pontiac GTO (1969) - engine and exhaust sound (YouTube iYxYcEbRtGE).opus',
      'File:Shelby GT500 (2012) - engine and exhaust sound (YouTube Zc3gxBIXnXU).opus',
    ],
  },
  {
    id: 'diesel',
    titles: [
      'File:Trophy Truck and American V8s.ogg',
      'File:Volkswagen Passat B5 1.9 TDI (remapped, 185 hp) - engine and exhaust sound (YouTube 12P7SQ 48k4).opus',
      'File:Class 802 diesel moving sound.wav',
    ],
  },
  {
    id: 'ev',
    titles: [
      'File:Tesla Roadster.ogg',
    ],
  },
  {
    id: 'hybrid',
    titles: [
      'File:BMW i8 - engine and exhaust sound (YouTube IzZtX5KCbvs).opus',
      'File:Toyota Supra (A80) - engine and exhaust sound (YouTube YlRjnMnHRO4).opus',
    ],
  },
  {
    id: 'horn',
    titles: [
      'File:Speeding-car-horn doppler effect sample.ogg',
    ],
  },
];

async function fetchFileMeta(title) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('titles', title);
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|mime|size|extmetadata');
  url.searchParams.set('format', 'json');

  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) return null;
  const data = await res.json();
  const page = Object.values(data?.query?.pages || {})[0];
  const info = page?.imageinfo?.[0];
  if (!info?.url) return null;
  const meta = info.extmetadata || {};
  const stripHtml = (s) =>
    String(s || '')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const pathname = new URL(info.url).pathname;
  return {
    title: page.title || title,
    url: info.url,
    ext: path.extname(pathname).toLowerCase() || '.ogg',
    author: stripHtml(meta.Artist?.value) || 'Wikimedia Commons contributor',
    license: stripHtml(meta.LicenseShortName?.value) || 'Open License',
  };
}

function trimWavToBestWindow(inWav, outWav, maxSec = 4.5) {
  const pyScript = `
import wave, audioop, struct

with open(${JSON.stringify(inWav)}, 'rb') as f:
    blob = f.read()

pos = 12
nch, fr, sw, raw = 2, 44100, 2, b''
while pos + 8 <= len(blob):
    cid = blob[pos:pos+4]
    csz = struct.unpack('<I', blob[pos+4:pos+8])[0]
    cdata = blob[pos+8:pos+8+csz]
    if cid == b'fmt ' and len(cdata) >= 16:
        _tag, nch, fr, _br, _ba, bits = struct.unpack('<HHIIHH', cdata[:16])
        sw = max(1, bits // 8)
    elif cid == b'data':
        raw = cdata
    pos += 8 + csz + (csz & 1)

frame_bytes = nch * sw
nframes = len(raw) // frame_bytes
target_frames = int(min(nframes, max(${maxSec}, 1.0) * fr))
best_start = 0

if nframes > target_frames:
    step = max(1, int(fr * 0.2))
    best_rms = -1
    limit = min(nframes - target_frames, int(fr * 60))
    for start in range(0, limit + 1, step):
        chunk = raw[start * frame_bytes : (start + target_frames) * frame_bytes]
        rms = audioop.rms(chunk, sw)
        if rms > best_rms:
            best_rms = rms
            best_start = start

trimmed = bytearray(raw[best_start * frame_bytes : (best_start + target_frames) * frame_bytes])

if sw == 2 and len(trimmed) >= 4:
    samples = list(struct.unpack('<' + 'h' * (len(trimmed) // 2), trimmed))
    fade_in = min(len(samples) // 5, int(fr * 0.12) * nch)
    fade_out = min(len(samples) // 4, int(fr * 0.25) * nch)
    peak = max(1, max(abs(x) for x in samples))
    norm = min(3.0, 29000.0 / peak)
    for i in range(len(samples)):
        g = norm
        if i < fade_in and fade_in > 0:
            g *= (i / fade_in)
        if i >= len(samples) - fade_out and fade_out > 0:
            g *= ((len(samples) - 1 - i) / fade_out)
        samples[i] = int(max(-32767, min(32767, samples[i] * g)))
    trimmed = struct.pack('<' + 'h' * len(samples), *samples)

with wave.open(${JSON.stringify(outWav)}, 'wb') as out:
    out.setnchannels(nch)
    out.setsampwidth(sw)
    out.setframerate(fr)
    out.writeframes(bytes(trimmed))
`;
  execFileSync('python3', ['-c', pyScript], { stdio: 'pipe' });
}

async function main() {
  const credits = {};

  for (const item of CURATED_AUDIO) {
    let done = false;
    for (const title of item.titles) {
      await sleep(450);
      try {
        const meta = await fetchFileMeta(title);
        if (!meta) {
          console.log(`[${item.id}] Meta missing for ${title}`);
          continue;
        }
        console.log(`[${item.id}] Downloading ${meta.title}...`);
        const res = await fetch(meta.url, { headers: { 'User-Agent': UA } });
        if (!res.ok) continue;

        const rawPath = path.join(TMP_DIR, `${item.id}${meta.ext}`);
        const wavPath = path.join(TMP_DIR, `${item.id}_pcm.wav`);
        const trimPath = path.join(TMP_DIR, `${item.id}_trim.wav`);
        const outM4a = path.join(OUT_DIR, `${item.id}.m4a`);

        fs.writeFileSync(rawPath, Buffer.from(await res.arrayBuffer()));
        execFileSync('/usr/bin/afconvert', ['-f', 'WAVE', '-d', 'LEI16@44100', rawPath, wavPath], {
          stdio: 'pipe',
        });
        trimWavToBestWindow(wavPath, trimPath, 4.5);
        execFileSync(
          '/usr/bin/afconvert',
          ['-f', 'm4af', '-d', 'aac', '-b', '128000', trimPath, outM4a],
          { stdio: 'pipe' }
        );
        const infoOut = execFileSync('/usr/bin/afinfo', [outM4a], { encoding: 'utf8' });
        const durMatch = infoOut.match(/estimated duration:\s*([\d.]+)/i);
        const dur = durMatch ? Number(durMatch[1]).toFixed(2) : '?';
        const kb = Math.round(fs.statSync(outM4a).size / 1024);

        credits[item.id] = {
          path: `./audio/${item.id}.m4a`,
          title: meta.title.replace(/^File:/, ''),
          author: meta.author,
          license: meta.license,
          sourceUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(
            meta.title.replace(/ /g, '_')
          )}`,
        };
        console.log(`  OK -> public/audio/${item.id}.m4a (${dur}s, ${kb} KB)`);
        done = true;
        break;
      } catch (err) {
        console.log(`  Failed (${err.message?.split('\n')[0]})`);
      }
    }
    if (!done && item.id !== 'horn') {
      throw new Error(`Failed to fetch real audio for [${item.id}]`);
    }
  }

  const lines = [
    'export interface AudioCreditEntry {',
    '  path: string;',
    '  title: string;',
    '  author: string;',
    '  license: string;',
    '  sourceUrl: string;',
    '}',
    '',
    `export const REAL_AUDIO_CLIPS: Record<string, AudioCreditEntry> = ${JSON.stringify(credits, null, 2)};`,
    '',
  ];
  fs.writeFileSync(CREDITS_FILE, lines.join('\n'), 'utf8');
  console.log(`\nDone! Saved ${Object.keys(credits).length} real audio clips to src/data/audioCredits.ts`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
