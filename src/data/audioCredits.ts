export interface AudioCreditEntry {
  path: string;
  title: string;
  author: string;
  license: string;
  sourceUrl: string;
}

export const REAL_AUDIO_CLIPS: Record<string, AudioCreditEntry> = {
  "v12": {
    "path": "./audio/v12.m4a",
    "title": "Ferrari Daytona SP3 with Novitec exhaust - engine and exhaust sound (YouTube owXTB3BlLX4).opus",
    "author": "NOVITEC (YouTube)",
    "license": "CC BY 3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AFerrari_Daytona_SP3_with_Novitec_exhaust_-_engine_and_exhaust_sound_(YouTube_owXTB3BlLX4).opus"
  },
  "flat6": {
    "path": "./audio/flat6.m4a",
    "title": "Porsche 911 (997) with Fi Exhaust - engine and exhaust sound (YouTube yl3DF55o5Tk).opus",
    "author": "FiExhaust (YouTube)",
    "license": "CC BY 3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File%3APorsche_911_(997)_with_Fi_Exhaust_-_engine_and_exhaust_sound_(YouTube_yl3DF55o5Tk).opus"
  },
  "v8": {
    "path": "./audio/v8.m4a",
    "title": "Mercedes-Benz E63 AMG - engine and exhaust sound (YouTube xgud4Ao26co).opus",
    "author": "Mercedes Benz World (YouTube)",
    "license": "CC BY 3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AMercedes-Benz_E63_AMG_-_engine_and_exhaust_sound_(YouTube_xgud4Ao26co).opus"
  },
  "muscle": {
    "path": "./audio/muscle.m4a",
    "title": "Pontiac GTO (1969) - engine and exhaust sound (YouTube iYxYcEbRtGE).opus",
    "author": "Luciano's Classics (YouTube)",
    "license": "CC BY 3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File%3APontiac_GTO_(1969)_-_engine_and_exhaust_sound_(YouTube_iYxYcEbRtGE).opus"
  },
  "diesel": {
    "path": "./audio/diesel.m4a",
    "title": "Trophy Truck and American V8s.ogg",
    "author": "Edvvc",
    "license": "CC BY-SA 3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ATrophy_Truck_and_American_V8s.ogg"
  },
  "ev": {
    "path": "./audio/ev.m4a",
    "title": "Tesla Roadster.ogg",
    "author": "Edvvc",
    "license": "CC BY-SA 3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ATesla_Roadster.ogg"
  },
  "hybrid": {
    "path": "./audio/hybrid.m4a",
    "title": "BMW i8 - engine and exhaust sound (YouTube IzZtX5KCbvs).opus",
    "author": "Erwin Lindsen (YouTube)",
    "license": "CC BY 3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ABMW_i8_-_engine_and_exhaust_sound_(YouTube_IzZtX5KCbvs).opus"
  },
  "horn": {
    "path": "./audio/horn.m4a",
    "title": "Speeding-car-horn doppler effect sample.ogg",
    "author": "Magickallwiz",
    "license": "CC BY-SA 3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ASpeeding-car-horn_doppler_effect_sample.ogg"
  }
};
