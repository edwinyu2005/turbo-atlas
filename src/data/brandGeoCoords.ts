/**
 * Real-world [longitude, latitude] headquarters coordinates for all 143 brands.
 * Dense automotive hubs (Detroit, Tokyo, Stuttgart, Turin, Modena, Midlands UK, Beijing, Shanghai)
 * use slight deterministic offsets so individual pins separate cleanly when zoomed in!
 */
export const BRAND_GEO_COORDS: Record<string, [number, number]> = {
  // ===== 12 DEEP SESSIONS =====
  ferrari: [10.86, 44.53], // Maranello, Italy
  toyota: [137.15, 35.08], // Toyota City, Japan
  mercedes: [9.18, 48.78], // Stuttgart, Germany
  porsche: [9.15, 48.83], // Zuffenhausen/Stuttgart, Germany
  lamborghini: [11.12, 44.66], // Sant'Agata Bolognese, Italy
  jeep: [-83.53, 41.65], // Toledo, Ohio, USA
  byd: [114.05, 22.54], // Shenzhen, China
  hongqi: [125.32, 43.82], // Changchun, China
  tata: [72.87, 19.08], // Mumbai, India
  scania: [17.63, 59.19], // Södertälje, Sweden
  volvo: [11.97, 57.71], // Gothenburg, Sweden
  pontiac: [-83.29, 42.64], // Pontiac, Michigan, USA

  // ===== CHINA (14 Quick-Peek) =====
  faw: [125.25, 43.88], // Changchun
  jac: [117.28, 31.86], // Hefei
  geely: [120.15, 30.27], // Hangzhou
  chery: [118.37, 31.33], // Wuhu
  gwm: [115.46, 38.87], // Baoding
  dongfeng: [114.3, 30.59], // Wuhan
  changan: [106.55, 29.56], // Chongqing
  'saic-mg': [121.47, 31.23], // Shanghai
  nio: [121.25, 31.28], // Shanghai / Hefei
  xpeng: [113.26, 23.13], // Guangzhou
  'li-auto': [116.4, 39.9], // Beijing
  xiaomi: [116.5, 39.8], // Beijing Yizhuang
  sinotruk: [117.0, 36.65], // Jinan
  wuling: [109.41, 24.33], // Liuzhou

  // ===== INDIA (5 Quick-Peek) =====
  mahindra: [72.92, 19.16], // Mumbai
  'maruti-suzuki': [77.03, 28.46], // Gurugram
  'ashok-leyland': [80.27, 13.08], // Chennai
  'force-motors': [73.85, 18.52], // Pune
  'hindustan-motors': [88.36, 22.57], // Kolkata

  // ===== JAPAN (15 Quick-Peek) =====
  honda: [139.72, 35.67], // Tokyo
  nissan: [139.63, 35.45], // Yokohama
  subaru: [139.38, 36.29], // Ota / Gunma
  mazda: [132.49, 34.37], // Hiroshima
  suzuki: [137.73, 34.71], // Hamamatsu
  mitsubishi: [139.75, 35.64], // Tokyo Minato
  isuzu: [139.62, 35.47], // Yokohama
  hino: [139.39, 35.67], // Hino, Tokyo
  fuso: [139.7, 35.53], // Kawasaki
  'ud-trucks': [139.59, 35.98], // Ageo, Saitama
  lexus: [136.9, 35.18], // Nagoya
  acura: [139.78, 35.69], // Tokyo
  infiniti: [139.65, 35.42], // Yokohama
  datsun: [139.56, 35.48], // Yokohama historic
  scion: [-118.31, 33.83], // Torrance, CA (USA market brand)

  // ===== SOUTH KOREA (5 Quick-Peek) =====
  hyundai: [127.03, 37.46], // Seoul
  kia: [127.05, 37.48], // Seoul
  genesis: [126.98, 37.56], // Seoul
  'kg-mobility': [127.09, 37.01], // Pyeongtaek
  daewoo: [126.7, 37.51], // Incheon

  // ===== OTHER ASIA, OCEANIA & MENA (6 Quick-Peek) =====
  proton: [101.52, 3.07], // Shah Alam, Malaysia
  perodua: [101.57, 3.32], // Rawang, Malaysia
  vinfast: [106.78, 20.84], // Haiphong, Vietnam
  holden: [138.6, -34.93], // Adelaide / Melbourne, Australia
  'w-motors': [55.27, 25.2], // Dubai, UAE
  togg: [29.13, 40.43], // Gemlik, Turkey

  // ===== GERMANY (12 Quick-Peek) =====
  bmw: [11.56, 48.18], // Munich
  audi: [11.42, 48.77], // Ingolstadt
  volkswagen: [10.79, 52.42], // Wolfsburg
  opel: [8.42, 49.99], // Rüsselsheim
  smart: [9.01, 48.69], // Böblingen
  maybach: [9.21, 48.75], // Stuttgart
  man: [11.48, 48.21], // Munich
  setra: [9.99, 48.4], // Ulm
  apollo: [10.89, 50.98], // Altenburg / Thuringia
  trabant: [12.5, 50.72], // Zwickau
  borgward: [8.8, 53.08], // Bremen
  nsu: [9.22, 49.19], // Neckarsulm

  // ===== ITALY (9 Quick-Peek) =====
  maserati: [10.92, 44.65], // Modena
  'alfa-romeo': [9.05, 45.55], // Arese / Milan
  fiat: [7.68, 45.03], // Turin
  lancia: [7.64, 45.07], // Turin
  pagani: [11.02, 44.6], // San Cesario sul Panaro
  iveco: [7.72, 45.09], // Turin
  abarth: [7.63, 45.02], // Turin
  pininfarina: [7.78, 44.96], // Cambiano / Turin
  autobianchi: [9.22, 45.62], // Desio / Milan

  // ===== UNITED KINGDOM (15 Quick-Peek) =====
  'land-rover': [-1.72, 52.41], // Solihull
  jaguar: [-1.51, 52.4], // Coventry
  'aston-martin': [-1.48, 52.19], // Gaydon
  mclaren: [-0.55, 51.34], // Woking
  'rolls-royce': [-0.75, 50.85], // Goodwood
  bentley: [-2.44, 53.1], // Crewe
  mini: [-1.2, 51.73], // Oxford
  lotus: [1.18, 52.56], // Hethel
  vauxhall: [-0.41, 51.88], // Luton
  morgan: [-2.33, 52.11], // Malvern
  caterham: [0.16, 51.45], // Dartford
  rover: [-1.7, 52.43], // Longbridge / Solihull
  triumph: [-1.54, 52.42], // Coventry
  'austin-healey': [-1.62, 52.28], // Warwick
  tvr: [-3.05, 53.82], // Blackpool

  // ===== FRANCE (8 Quick-Peek) =====
  bugatti: [7.49, 48.54], // Molsheim
  renault: [2.24, 48.83], // Boulogne-Billancourt / Paris
  peugeot: [6.83, 47.51], // Sochaux
  citroen: [2.29, 48.86], // Paris
  alpine: [1.08, 49.92], // Dieppe
  'ds-automobiles': [2.2, 48.79], // Vélizy / Paris
  simca: [2.04, 48.93], // Poissy
  delahaye: [2.35, 48.84], // Paris

  // ===== SWEDEN (3 Quick-Peek) =====
  koenigsegg: [12.85, 56.29], // Ängelholm
  polestar: [11.92, 57.72], // Gothenburg
  saab: [12.29, 58.28], // Trollhättan

  // ===== REST OF EUROPE (10 Quick-Peek) =====
  skoda: [14.9, 50.41], // Mladá Boleslav, Czechia
  tatra: [18.14, 49.6], // Kopřivnice, Czechia
  'seat-cupra': [1.91, 41.48], // Martorell / Barcelona, Spain
  pegaso: [-3.7, 40.42], // Madrid, Spain
  daf: [5.47, 51.44], // Eindhoven, Netherlands
  spyker: [5.52, 52.35], // Zeewolde, Netherlands
  dacia: [24.94, 44.95], // Mioveni, Romania
  rimac: [15.81, 45.81], // Sveta Nedelja / Zagreb, Croatia
  lada: [49.35, 53.53], // Tolyatti, Russia
  kamaz: [52.4, 55.74], // Naberezhnye Chelny, Russia

  // ===== NORTH & SOUTH AMERICA (29 Quick-Peek) =====
  tesla: [-97.62, 30.22], // Austin, Texas
  ford: [-83.17, 42.32], // Dearborn, MI
  chevrolet: [-83.04, 42.33], // Detroit, MI
  dodge: [-83.23, 42.69], // Auburn Hills, MI
  ram: [-83.2, 42.68], // Auburn Hills, MI
  gmc: [-83.05, 42.34], // Detroit, MI
  cadillac: [-83.02, 42.35], // Detroit, MI
  buick: [-83.69, 43.01], // Flint, MI
  chrysler: [-83.25, 42.66], // Auburn Hills, MI
  rivian: [-88.99, 40.51], // Normal, IL
  lucid: [-122.05, 37.53], // Newark, CA
  peterbilt: [-97.13, 33.21], // Denton, TX
  kenworth: [-122.21, 47.68], // Kirkland, WA
  mack: [-75.49, 40.6], // Allentown, PA
  freightliner: [-122.68, 45.52], // Portland, OR
  'western-star': [-122.65, 45.55], // Portland, OR
  caterpillar: [-89.59, 40.69], // Peoria / Irving
  international: [-88.14, 41.81], // Lisle, IL
  mastretta: [-99.13, 19.43], // Mexico City, Mexico
  troller: [-38.49, -3.88], // Horizonte, Brazil
  delorean: [-82.5, 29.5], // USA / Dunmurry heritage
  oldsmobile: [-84.55, 42.73], // Lansing, MI
  plymouth: [-83.07, 42.37], // Detroit, MI
  saturn: [-86.93, 35.75], // Spring Hill, TN
  mercury: [-83.19, 42.31], // Dearborn, MI
  studebaker: [-86.25, 41.67], // South Bend, IN
  duesenberg: [-86.16, 39.77], // Indianapolis, IN
  tucker: [-87.65, 41.76], // Chicago, IL
  hummer: [-86.17, 41.66], // Mishawaka, IN
};

/** ISO 3166-1 numeric country codes represented in Turbo Atlas */
export const AUTO_POWERHOUSE_COUNTRY_IDS = new Set([
  '840', // USA
  '484', // Mexico
  '076', // Brazil
  '826', // UK
  '250', // France
  '276', // Germany
  '380', // Italy
  '724', // Spain
  '528', // Netherlands
  '752', // Sweden
  '203', // Czechia
  '642', // Romania
  '191', // Croatia
  '643', // Russia
  '792', // Turkey
  '784', // UAE
  '356', // India
  '156', // China
  '392', // Japan
  '410', // South Korea
  '458', // Malaysia
  '704', // Vietnam
  '036', // Australia
]);
