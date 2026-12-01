export interface QuickPeekHeroSpec {
  heroModel: string;
  year: string;
  topSpeedMph: number;
  zeroToSixtySec: number | null; // null when top speed < 60 mph or mining giant
  horsepower: number;
  torqueNm: number;
  weightTons: number;
  drivetrain: string;
}

export const QUICK_PEEK_HERO_SPECS: Record<string, QuickPeekHeroSpec> = {
  // ===== CHINA =====
  faw: { heroModel: 'Jiefang J7 Heavy Tractor', year: '2024', topSpeedMph: 62, zeroToSixtySec: null, horsepower: 560, torqueNm: 2600, weightTons: 49.0, drivetrain: '6x4 Diesel' },
  jac: { heroModel: 'JAC T9 Hunter 4x4', year: '2024', topSpeedMph: 105, zeroToSixtySec: 9.8, horsepower: 170, torqueNm: 410, weightTons: 2.1, drivetrain: '4WD Diesel / EV' },
  geely: { heroModel: 'Zeekr 001 FR (Geely Group)', year: '2024', topSpeedMph: 174, zeroToSixtySec: 2.0, horsepower: 1265, torqueNm: 1280, weightTons: 2.5, drivetrain: 'Quad-Motor EV AWD' },
  chery: { heroModel: 'Tiggo 8 Pro PHEV', year: '2024', topSpeedMph: 118, zeroToSixtySec: 7.0, horsepower: 326, torqueNm: 545, weightTons: 1.9, drivetrain: 'FWD/AWD Hybrid' },
  gwm: { heroModel: 'Tank 700 Hi4-T', year: '2024', topSpeedMph: 118, zeroToSixtySec: 5.0, horsepower: 517, torqueNm: 800, weightTons: 3.1, drivetrain: '4WD + 3 Diff Locks' },
  dongfeng: { heroModel: 'M-Hero 917 EV', year: '2024', topSpeedMph: 118, zeroToSixtySec: 4.2, horsepower: 1088, torqueNm: 1400, weightTons: 3.29, drivetrain: 'Quad-Motor 4x4 EV' },
  changan: { heroModel: 'Nevo E07 Transformer EV', year: '2024', topSpeedMph: 125, zeroToSixtySec: 3.9, horsepower: 590, torqueNm: 645, weightTons: 2.4, drivetrain: 'AWD Electric' },
  'saic-mg': { heroModel: 'MG Cyberster Roadster', year: '2024', topSpeedMph: 124, zeroToSixtySec: 3.2, horsepower: 536, torqueNm: 725, weightTons: 1.98, drivetrain: 'Dual-Motor EV AWD' },
  nio: { heroModel: 'NIO EP9 Track Hypercar', year: '2017', topSpeedMph: 194, zeroToSixtySec: 2.7, horsepower: 1341, torqueNm: 1480, weightTons: 1.74, drivetrain: 'Quad-Motor EV AWD' },
  xpeng: { heroModel: 'XPeng P7i Performance', year: '2024', topSpeedMph: 124, zeroToSixtySec: 3.9, horsepower: 466, torqueNm: 757, weightTons: 2.18, drivetrain: 'AWD Electric' },
  'li-auto': { heroModel: 'Li Mega Space-Train MPV', year: '2024', topSpeedMph: 112, zeroToSixtySec: 5.5, horsepower: 536, torqueNm: 542, weightTons: 2.78, drivetrain: 'Dual-Motor EV AWD' },
  xiaomi: { heroModel: 'Xiaomi SU7 Ultra', year: '2025', topSpeedMph: 217, zeroToSixtySec: 1.98, horsepower: 1548, torqueNm: 1770, weightTons: 2.36, drivetrain: 'Tri-Motor EV AWD' },
  sinotruk: { heroModel: 'HOWO MAX Heavy Tractor', year: '2024', topSpeedMph: 62, zeroToSixtySec: null, horsepower: 610, torqueNm: 2750, weightTons: 49.0, drivetrain: '6x4 Diesel' },
  wuling: { heroModel: 'Hongguang Mini EV', year: '2024', topSpeedMph: 62, zeroToSixtySec: 18.0, horsepower: 40, torqueNm: 92, weightTons: 0.78, drivetrain: 'RWD City EV' },

  // ===== INDIA =====
  mahindra: { heroModel: 'Mahindra BE 6 / Thar Roxx', year: '2025', topSpeedMph: 125, zeroToSixtySec: 6.7, horsepower: 282, torqueNm: 380, weightTons: 1.95, drivetrain: 'RWD EV / 4x4' },
  'maruti-suzuki': { heroModel: 'Jimny 5-Door Alpha', year: '2024', topSpeedMph: 96, zeroToSixtySec: 12.5, horsepower: 103, torqueNm: 134, weightTons: 1.21, drivetrain: 'AllGrip Pro 4x4' },
  'ashok-leyland': { heroModel: 'AVTR 5525 Heavy Tractor', year: '2024', topSpeedMph: 55, zeroToSixtySec: null, horsepower: 250, torqueNm: 900, weightTons: 55.0, drivetrain: '6x4 Diesel' },
  'force-motors': { heroModel: 'Force Gurkha 4x4', year: '2024', topSpeedMph: 87, zeroToSixtySec: 16.0, horsepower: 138, torqueNm: 320, weightTons: 2.12, drivetrain: '4WD + Front/Rear Locks' },
  'hindustan-motors': { heroModel: 'Hindustan Ambassador Classic', year: '1985', topSpeedMph: 78, zeroToSixtySec: 22.0, horsepower: 55, torqueNm: 112, weightTons: 1.15, drivetrain: 'RWD Classic' },

  // ===== JAPAN =====
  honda: { heroModel: 'Civic Type R (FL5)', year: '2024', topSpeedMph: 171, zeroToSixtySec: 4.9, horsepower: 315, torqueNm: 420, weightTons: 1.44, drivetrain: 'FWD 6-Spd Manual' },
  nissan: { heroModel: 'GT-R NISMO ("Godzilla")', year: '2024', topSpeedMph: 205, zeroToSixtySec: 2.5, horsepower: 600, torqueNm: 652, weightTons: 1.75, drivetrain: 'ATTESA E-TS AWD' },
  subaru: { heroModel: 'Impreza WRX STI S209', year: '2019', topSpeedMph: 160, zeroToSixtySec: 4.6, horsepower: 341, torqueNm: 447, weightTons: 1.58, drivetrain: 'Symmetrical AWD' },
  mazda: { heroModel: 'RX-7 Spirit R (Rotary)', year: '2002', topSpeedMph: 158, zeroToSixtySec: 4.9, horsepower: 276, torqueNm: 314, weightTons: 1.27, drivetrain: 'RWD Twin-Rotor' },
  suzuki: { heroModel: 'Suzuki Jimny 4x4', year: '2024', topSpeedMph: 90, zeroToSixtySec: 12.8, horsepower: 101, torqueNm: 130, weightTons: 1.1, drivetrain: '4WD + 4-Low' },
  mitsubishi: { heroModel: 'Lancer Evolution IX MR', year: '2006', topSpeedMph: 157, zeroToSixtySec: 4.4, horsepower: 286, torqueNm: 392, weightTons: 1.48, drivetrain: 'Active Yaw AWD' },
  isuzu: { heroModel: 'Isuzu Giga Heavy / N-Series', year: '2024', topSpeedMph: 65, zeroToSixtySec: null, horsepower: 520, torqueNm: 2255, weightTons: 40.0, drivetrain: '6x4 Heavy Diesel' },
  hino: { heroModel: 'Hino 500 Dakar Rally Truck', year: '2024', topSpeedMph: 87, zeroToSixtySec: 13.5, horsepower: 780, torqueNm: 2300, weightTons: 9.5, drivetrain: 'Full-Time 4x4 Diesel' },
  fuso: { heroModel: 'Fuso eCanter Electric Truck', year: '2024', topSpeedMph: 56, zeroToSixtySec: null, horsepower: 173, torqueNm: 430, weightTons: 8.55, drivetrain: 'RWD EV Truck' },
  'ud-trucks': { heroModel: 'UD Quon Heavy Tractor', year: '2024', topSpeedMph: 62, zeroToSixtySec: null, horsepower: 470, torqueNm: 2240, weightTons: 44.0, drivetrain: '6x4 Heavy Diesel' },
  lexus: { heroModel: 'Lexus LFA V10 Supercar', year: '2012', topSpeedMph: 202, zeroToSixtySec: 3.6, horsepower: 552, torqueNm: 480, weightTons: 1.48, drivetrain: 'RWD 4.8L V10' },
  acura: { heroModel: 'NSX Type S Hybrid', year: '2022', topSpeedMph: 191, zeroToSixtySec: 2.9, horsepower: 600, torqueNm: 667, weightTons: 1.78, drivetrain: '3-Motor SH-AWD' },
  infiniti: { heroModel: 'Q50 Red Sport 400', year: '2024', topSpeedMph: 155, zeroToSixtySec: 4.5, horsepower: 400, torqueNm: 475, weightTons: 1.81, drivetrain: 'AWD Twin-Turbo V6' },
  datsun: { heroModel: 'Datsun 240Z Fairlady', year: '1971', topSpeedMph: 125, zeroToSixtySec: 8.0, horsepower: 151, torqueNm: 198, weightTons: 1.04, drivetrain: 'RWD Classic I6' },
  scion: { heroModel: 'Scion FR-S Coupe', year: '2016', topSpeedMph: 140, zeroToSixtySec: 6.4, horsepower: 200, torqueNm: 205, weightTons: 1.25, drivetrain: 'RWD Boxer-4' },

  // ===== SOUTH KOREA =====
  hyundai: { heroModel: 'IONIQ 5 N (641 HP EV)', year: '2024', topSpeedMph: 162, zeroToSixtySec: 3.2, horsepower: 641, torqueNm: 770, weightTons: 2.2, drivetrain: 'Dual-Motor EV AWD' },
  kia: { heroModel: 'Kia EV6 GT', year: '2024', topSpeedMph: 161, zeroToSixtySec: 3.4, horsepower: 576, torqueNm: 740, weightTons: 2.18, drivetrain: 'Dual-Motor EV AWD' },
  genesis: { heroModel: 'GV60 Magma / Performance', year: '2024', topSpeedMph: 164, zeroToSixtySec: 3.6, horsepower: 483, torqueNm: 700, weightTons: 2.16, drivetrain: 'AWD Electric' },
  'kg-mobility': { heroModel: 'Torres EVX', year: '2024', topSpeedMph: 109, zeroToSixtySec: 8.1, horsepower: 204, torqueNm: 339, weightTons: 1.92, drivetrain: 'FWD Electric' },
  daewoo: { heroModel: 'Daewoo Matiz City Car', year: '2000', topSpeedMph: 90, zeroToSixtySec: 17.0, horsepower: 51, torqueNm: 69, weightTons: 0.79, drivetrain: 'FWD 0.8L I3' },

  // ===== OTHER ASIA, OCEANIA & MENA =====
  proton: { heroModel: 'Proton e.MAS 7 EV', year: '2025', topSpeedMph: 109, zeroToSixtySec: 6.9, horsepower: 215, torqueNm: 320, weightTons: 1.76, drivetrain: 'FWD Electric' },
  perodua: { heroModel: 'Perodua Myvi 1.5 AV', year: '2024', topSpeedMph: 112, zeroToSixtySec: 10.2, horsepower: 102, torqueNm: 137, weightTons: 1.02, drivetrain: 'FWD Compact' },
  vinfast: { heroModel: 'VinFast VF 9 Plus EV', year: '2024', topSpeedMph: 124, zeroToSixtySec: 6.5, horsepower: 402, torqueNm: 620, weightTons: 2.86, drivetrain: 'Dual-Motor EV AWD' },
  holden: { heroModel: 'HSV GTSR W1 / Maloo Ute', year: '2017', topSpeedMph: 174, zeroToSixtySec: 4.1, horsepower: 635, torqueNm: 815, weightTons: 1.88, drivetrain: 'RWD Supercharged V8' },
  'w-motors': { heroModel: 'Lykan HyperSport', year: '2014', topSpeedMph: 245, zeroToSixtySec: 2.8, horsepower: 780, torqueNm: 960, weightTons: 1.38, drivetrain: 'RWD Twin-Turbo F6' },
  togg: { heroModel: 'Togg T10X AWD EV', year: '2024', topSpeedMph: 115, zeroToSixtySec: 4.8, horsepower: 429, torqueNm: 700, weightTons: 2.13, drivetrain: 'Dual-Motor EV AWD' },

  // ===== GERMANY =====
  bmw: { heroModel: 'BMW M5 CS / M3 Competition', year: '2024', topSpeedMph: 190, zeroToSixtySec: 2.9, horsepower: 627, torqueNm: 750, weightTons: 1.86, drivetrain: 'M xDrive AWD' },
  audi: { heroModel: 'Audi R8 V10 Performance', year: '2023', topSpeedMph: 205, zeroToSixtySec: 3.1, horsepower: 602, torqueNm: 560, weightTons: 1.67, drivetrain: 'Quattro AWD' },
  volkswagen: { heroModel: 'ID. Buzz GTX / Beetle Classic', year: '2024', topSpeedMph: 100, zeroToSixtySec: 6.1, horsepower: 335, torqueNm: 560, weightTons: 2.6, drivetrain: '4Motion EV AWD' },
  opel: { heroModel: 'Opel RAK 2 Rocket Car (1928)', year: '1928', topSpeedMph: 148, zeroToSixtySec: 4.5, horsepower: 800, torqueNm: 1200, weightTons: 0.65, drivetrain: '24 Solid Rockets!' },
  smart: { heroModel: 'Smart #1 Brabus EV', year: '2024', topSpeedMph: 112, zeroToSixtySec: 3.9, horsepower: 422, torqueNm: 543, weightTons: 1.9, drivetrain: 'Dual-Motor EV AWD' },
  maybach: { heroModel: 'Mercedes-Maybach S680 V12', year: '2024', topSpeedMph: 155, zeroToSixtySec: 4.4, horsepower: 621, torqueNm: 900, weightTons: 2.35, drivetrain: '4MATIC AWD V12' },
  man: { heroModel: 'MAN TGX 18.640 Lion Semi', year: '2024', topSpeedMph: 56, zeroToSixtySec: null, horsepower: 640, torqueNm: 3000, weightTons: 44.0, drivetrain: '4x2 / 6x4 Diesel' },
  setra: { heroModel: 'Setra TopClass S 531 DT', year: '2024', topSpeedMph: 62, zeroToSixtySec: null, horsepower: 510, torqueNm: 2500, weightTons: 26.0, drivetrain: '6x2 Double-Decker' },
  apollo: { heroModel: 'Apollo Intensa Emozione', year: '2019', topSpeedMph: 208, zeroToSixtySec: 2.7, horsepower: 780, torqueNm: 760, weightTons: 1.25, drivetrain: 'RWD 6.3L V12' },
  trabant: { heroModel: 'Trabant 601 Classic', year: '1964', topSpeedMph: 68, zeroToSixtySec: 21.0, horsepower: 26, torqueNm: 54, weightTons: 0.62, drivetrain: 'FWD 2-Stroke' },
  borgward: { heroModel: 'Borgward Isabella TS', year: '1955', topSpeedMph: 93, zeroToSixtySec: 16.5, horsepower: 75, torqueNm: 114, weightTons: 1.04, drivetrain: 'RWD Classic I4' },
  nsu: { heroModel: 'NSU Ro 80 Rotary', year: '1967', topSpeedMph: 112, zeroToSixtySec: 12.8, horsepower: 113, torqueNm: 158, weightTons: 1.28, drivetrain: 'FWD Twin-Rotor' },

  // ===== ITALY =====
  maserati: { heroModel: 'Maserati MC20 Nettuno', year: '2024', topSpeedMph: 202, zeroToSixtySec: 2.9, horsepower: 621, torqueNm: 730, weightTons: 1.5, drivetrain: 'RWD Twin-Turbo V6' },
  'alfa-romeo': { heroModel: 'Giulia Quadrifoglio', year: '2024', topSpeedMph: 191, zeroToSixtySec: 3.8, horsepower: 505, torqueNm: 600, weightTons: 1.66, drivetrain: 'RWD Twin-Turbo V6' },
  fiat: { heroModel: 'Fiat 500e / 1957 Nuova 500', year: '2024', topSpeedMph: 93, zeroToSixtySec: 8.5, horsepower: 118, torqueNm: 220, weightTons: 1.36, drivetrain: 'FWD Electric' },
  lancia: { heroModel: 'Lancia Delta HF Integrale', year: '1992', topSpeedMph: 137, zeroToSixtySec: 5.5, horsepower: 210, torqueNm: 304, weightTons: 1.3, drivetrain: 'Rally AWD Turbo' },
  pagani: { heroModel: 'Pagani Utopia V12', year: '2024', topSpeedMph: 217, zeroToSixtySec: 2.8, horsepower: 852, torqueNm: 1100, weightTons: 1.28, drivetrain: 'RWD Twin-Turbo V12' },
  iveco: { heroModel: 'Iveco S-Way 570 Heavy Truck', year: '2024', topSpeedMph: 56, zeroToSixtySec: null, horsepower: 570, torqueNm: 2500, weightTons: 44.0, drivetrain: '4x2 / 6x4 Diesel' },
  abarth: { heroModel: 'Abarth 695 Competizione', year: '2023', topSpeedMph: 140, zeroToSixtySec: 6.7, horsepower: 180, torqueNm: 250, weightTons: 1.07, drivetrain: 'FWD Turbo I4' },
  pininfarina: { heroModel: 'Pininfarina Battista EV', year: '2023', topSpeedMph: 217, zeroToSixtySec: 1.79, horsepower: 1900, torqueNm: 2340, weightTons: 2.06, drivetrain: 'Quad-Motor EV AWD' },
  autobianchi: { heroModel: 'Autobianchi A112 Abarth', year: '1979', topSpeedMph: 100, zeroToSixtySec: 11.2, horsepower: 70, torqueNm: 85, weightTons: 0.7, drivetrain: 'FWD Featherweight' },

  // ===== UNITED KINGDOM =====
  'land-rover': { heroModel: 'Defender 110 OCTA V8', year: '2025', topSpeedMph: 155, zeroToSixtySec: 3.8, horsepower: 626, torqueNm: 750, weightTons: 2.51, drivetrain: '4WD + 6D Air Susp' },
  jaguar: { heroModel: 'E-Type Series 1 Classic', year: '1961', topSpeedMph: 150, zeroToSixtySec: 6.9, horsepower: 265, torqueNm: 353, weightTons: 1.22, drivetrain: 'RWD 3.8L I6' },
  'aston-martin': { heroModel: 'Aston Martin Valkyrie', year: '2023', topSpeedMph: 220, zeroToSixtySec: 2.5, horsepower: 1140, torqueNm: 900, weightTons: 1.27, drivetrain: 'RWD 6.5L V12 Hybrid' },
  mclaren: { heroModel: 'McLaren 750S / F1 Classic', year: '2024', topSpeedMph: 206, zeroToSixtySec: 2.7, horsepower: 740, torqueNm: 800, weightTons: 1.39, drivetrain: 'RWD Carbon Tub' },
  'rolls-royce': { heroModel: 'Rolls-Royce Spectre EV', year: '2024', topSpeedMph: 155, zeroToSixtySec: 4.4, horsepower: 577, torqueNm: 900, weightTons: 2.97, drivetrain: 'Dual-Motor EV AWD' },
  bentley: { heroModel: 'Continental GT Speed PHEV', year: '2025', topSpeedMph: 208, zeroToSixtySec: 3.1, horsepower: 771, torqueNm: 1000, weightTons: 2.46, drivetrain: 'AWD V8 Plug-In Hybrid' },
  mini: { heroModel: 'MINI John Cooper Works GP', year: '2021', topSpeedMph: 165, zeroToSixtySec: 5.0, horsepower: 301, torqueNm: 450, weightTons: 1.25, drivetrain: 'FWD Turbo Hot Hatch' },
  lotus: { heroModel: 'Lotus Evija 2,000-HP EV', year: '2024', topSpeedMph: 217, zeroToSixtySec: 2.8, horsepower: 2011, torqueNm: 1704, weightTons: 1.89, drivetrain: 'Quad-Motor EV AWD' },
  vauxhall: { heroModel: 'Lotus Carlton (Vauxhall)', year: '1991', topSpeedMph: 177, zeroToSixtySec: 5.2, horsepower: 377, torqueNm: 568, weightTons: 1.66, drivetrain: 'RWD Twin-Turbo I6' },
  morgan: { heroModel: 'Morgan Super 3 Three-Wheeler', year: '2024', topSpeedMph: 130, zeroToSixtySec: 7.0, horsepower: 118, torqueNm: 150, weightTons: 0.64, drivetrain: 'RWD Single Rear Wheel' },
  caterham: { heroModel: 'Caterham Seven 620R', year: '2023', topSpeedMph: 155, zeroToSixtySec: 2.8, horsepower: 310, torqueNm: 297, weightTons: 0.57, drivetrain: 'RWD 572 kg Rocket' },
  rover: { heroModel: 'Rover JET1 Turbine (1950)', year: '1950', topSpeedMph: 152, zeroToSixtySec: 9.5, horsepower: 230, torqueNm: 400, weightTons: 1.4, drivetrain: 'RWD Gas Jet Turbine' },
  triumph: { heroModel: 'Triumph TR6 Roadster', year: '1972', topSpeedMph: 119, zeroToSixtySec: 8.2, horsepower: 150, torqueNm: 193, weightTons: 1.09, drivetrain: 'RWD 2.5L I6' },
  'austin-healey': { heroModel: 'Austin-Healey 3000 MkIII', year: '1965', topSpeedMph: 121, zeroToSixtySec: 9.8, horsepower: 148, torqueNm: 224, weightTons: 1.15, drivetrain: 'RWD 2.9L I6' },
  tvr: { heroModel: 'TVR Sagaris', year: '2005', topSpeedMph: 185, zeroToSixtySec: 3.7, horsepower: 406, torqueNm: 473, weightTons: 1.08, drivetrain: 'RWD Straight-Six' },

  // ===== FRANCE =====
  bugatti: { heroModel: 'Chiron Super Sport 300+', year: '2020', topSpeedMph: 304, zeroToSixtySec: 2.3, horsepower: 1578, torqueNm: 1600, weightTons: 1.99, drivetrain: 'AWD Quad-Turbo W16' },
  renault: { heroModel: 'Renault 5 Turbo 3E / Espace F1', year: '1994', topSpeedMph: 194, zeroToSixtySec: 2.8, horsepower: 800, torqueNm: 705, weightTons: 1.3, drivetrain: 'RWD F1 V10 Van!' },
  peugeot: { heroModel: 'Peugeot 205 T16 Group B', year: '1985', topSpeedMph: 130, zeroToSixtySec: 4.5, horsepower: 450, torqueNm: 490, weightTons: 0.91, drivetrain: 'Mid-Engine Rally AWD' },
  citroen: { heroModel: 'Citroën DS 21 / Ami EV', year: '1968', topSpeedMph: 115, zeroToSixtySec: 11.4, horsepower: 109, torqueNm: 165, weightTons: 1.32, drivetrain: 'FWD Hydropneumatic' },
  alpine: { heroModel: 'Alpine A110 R', year: '2024', topSpeedMph: 177, zeroToSixtySec: 3.9, horsepower: 300, torqueNm: 340, weightTons: 1.08, drivetrain: 'Mid-Engine RWD' },
  'ds-automobiles': { heroModel: 'DS E-Tense Performance', year: '2022', topSpeedMph: 155, zeroToSixtySec: 2.0, horsepower: 815, torqueNm: 800, weightTons: 1.5, drivetrain: 'Formula-E AWD' },
  simca: { heroModel: 'Matra-Simca Bagheera', year: '1975', topSpeedMph: 114, zeroToSixtySec: 11.5, horsepower: 90, torqueNm: 122, weightTons: 0.99, drivetrain: 'Mid-Engine 3-Seat' },
  delahaye: { heroModel: 'Delahaye 135M Competition', year: '1938', topSpeedMph: 110, zeroToSixtySec: 12.0, horsepower: 135, torqueNm: 240, weightTons: 1.45, drivetrain: 'RWD Straight-6' },

  // ===== SWEDEN =====
  koenigsegg: { heroModel: 'Koenigsegg Jesko Absolut', year: '2024', topSpeedMph: 310, zeroToSixtySec: 2.5, horsepower: 1600, torqueNm: 1500, weightTons: 1.39, drivetrain: 'RWD 9-Spd Light Speed' },
  polestar: { heroModel: 'Polestar 4 Dual Motor', year: '2024', topSpeedMph: 124, zeroToSixtySec: 3.7, horsepower: 544, torqueNm: 686, weightTons: 2.36, drivetrain: 'Dual-Motor EV AWD' },
  saab: { heroModel: 'Saab 900 Turbo SPG', year: '1989', topSpeedMph: 130, zeroToSixtySec: 8.5, horsepower: 175, torqueNm: 273, weightTons: 1.31, drivetrain: 'FWD Turbo I4' },

  // ===== REST OF EUROPE =====
  skoda: { heroModel: 'Škoda Enyaq vRS EV', year: '2024', topSpeedMph: 112, zeroToSixtySec: 5.5, horsepower: 335, torqueNm: 545, weightTons: 2.25, drivetrain: 'Dual-Motor EV AWD' },
  tatra: { heroModel: 'Tatra 815 Dakar 4x4 / 8x8', year: '2023', topSpeedMph: 87, zeroToSixtySec: 11.0, horsepower: 980, torqueNm: 3800, weightTons: 9.8, drivetrain: 'Swinging Backbone AWD' },
  'seat-cupra': { heroModel: 'Cupra Born VZ EV', year: '2024', topSpeedMph: 124, zeroToSixtySec: 5.6, horsepower: 322, torqueNm: 545, weightTons: 1.99, drivetrain: 'RWD Electric' },
  pegaso: { heroModel: 'Pegaso Z-102 Supercharged', year: '1953', topSpeedMph: 151, zeroToSixtySec: 6.5, horsepower: 280, torqueNm: 320, weightTons: 0.99, drivetrain: 'RWD DOHC V8' },
  daf: { heroModel: 'DAF TurboTwin X1 Dakar', year: '1988', topSpeedMph: 125, zeroToSixtySec: 8.5, horsepower: 1220, torqueNm: 4700, weightTons: 10.5, drivetrain: 'Twin-Engine 4x4' },
  spyker: { heroModel: 'Spyker C8 Laviolette', year: '2008', topSpeedMph: 186, zeroToSixtySec: 4.5, horsepower: 400, torqueNm: 480, weightTons: 1.25, drivetrain: 'RWD Audi 4.2L V8' },
  dacia: { heroModel: 'Dacia Duster Extreme 4x4', year: '2024', topSpeedMph: 108, zeroToSixtySec: 10.5, horsepower: 130, torqueNm: 230, weightTons: 1.39, drivetrain: '4x4 Mild Hybrid' },
  rimac: { heroModel: 'Rimac Nevera EV Hypercar', year: '2023', topSpeedMph: 258, zeroToSixtySec: 1.74, horsepower: 1914, torqueNm: 2360, weightTons: 2.3, drivetrain: 'Quad-Motor EV AWD' },
  lada: { heroModel: 'Lada Niva Legend 4x4', year: '2023', topSpeedMph: 88, zeroToSixtySec: 17.0, horsepower: 83, torqueNm: 129, weightTons: 1.21, drivetrain: 'Full-Time 4WD + Lock' },
  kamaz: { heroModel: 'Kamaz-Master 43509 Dakar', year: '2022', topSpeedMph: 87, zeroToSixtySec: 10.0, horsepower: 1150, torqueNm: 4500, weightTons: 10.2, drivetrain: '4x4 Rally Diesel' },

  // ===== NORTH & SOUTH AMERICA =====
  tesla: { heroModel: 'Model S Plaid', year: '2024', topSpeedMph: 200, zeroToSixtySec: 1.99, horsepower: 1020, torqueNm: 1420, weightTons: 2.16, drivetrain: 'Tri-Motor EV AWD' },
  ford: { heroModel: 'Ford Mustang GTD / F-150 Raptor R', year: '2025', topSpeedMph: 202, zeroToSixtySec: 2.9, horsepower: 815, torqueNm: 900, weightTons: 1.97, drivetrain: 'RWD Supercharged V8' },
  chevrolet: { heroModel: 'Corvette Z06 / ZR1', year: '2025', topSpeedMph: 233, zeroToSixtySec: 2.3, horsepower: 1064, torqueNm: 1123, weightTons: 1.67, drivetrain: 'Mid-Engine RWD V8' },
  dodge: { heroModel: 'Challenger SRT Demon 170', year: '2023', topSpeedMph: 151, zeroToSixtySec: 1.66, horsepower: 1025, torqueNm: 1281, weightTons: 1.94, drivetrain: 'RWD E85 Supercharged' },
  ram: { heroModel: 'Ram 1500 TRX Final Edition', year: '2024', topSpeedMph: 118, zeroToSixtySec: 4.1, horsepower: 702, torqueNm: 881, weightTons: 2.92, drivetrain: 'Full-Time 4WD Desert' },
  gmc: { heroModel: 'GMC Hummer EV Pickup', year: '2024', topSpeedMph: 106, zeroToSixtySec: 3.0, horsepower: 1000, torqueNm: 1627, weightTons: 4.11, drivetrain: 'Tri-Motor CrabWalk EV' },
  cadillac: { heroModel: 'CT5-V Blackwing', year: '2024', topSpeedMph: 200, zeroToSixtySec: 3.4, horsepower: 668, torqueNm: 893, weightTons: 1.87, drivetrain: 'RWD 6-Spd Manual V8' },
  buick: { heroModel: 'Buick GNX (1987 Classic)', year: '1987', topSpeedMph: 124, zeroToSixtySec: 4.6, horsepower: 276, torqueNm: 488, weightTons: 1.61, drivetrain: 'RWD Intercooled Turbo' },
  chrysler: { heroModel: 'Chrysler Turbine Car (1963)', year: '1963', topSpeedMph: 120, zeroToSixtySec: 12.0, horsepower: 130, torqueNm: 576, weightTons: 1.79, drivetrain: 'RWD Jet Turbine!' },
  rivian: { heroModel: 'Rivian R1T Quad-Motor Ascend', year: '2025', topSpeedMph: 112, zeroToSixtySec: 2.5, horsepower: 1025, torqueNm: 1624, weightTons: 3.24, drivetrain: 'Quad-Motor EV 4x4' },
  lucid: { heroModel: 'Lucid Air Sapphire', year: '2024', topSpeedMph: 205, zeroToSixtySec: 1.89, horsepower: 1234, torqueNm: 1939, weightTons: 2.42, drivetrain: 'Tri-Motor EV AWD' },
  peterbilt: { heroModel: 'Peterbilt Model 389 Classic', year: '2023', topSpeedMph: 75, zeroToSixtySec: 26.0, horsepower: 605, torqueNm: 2780, weightTons: 36.3, drivetrain: '6x4 Heavy Diesel' },
  kenworth: { heroModel: 'Kenworth W900L Long-Nose', year: '2024', topSpeedMph: 75, zeroToSixtySec: 26.0, horsepower: 605, torqueNm: 2780, weightTons: 36.3, drivetrain: '6x4 Heavy Diesel' },
  mack: { heroModel: 'Mack Anthem 70" Sleeper', year: '2024', topSpeedMph: 72, zeroToSixtySec: 27.0, horsepower: 505, torqueNm: 2520, weightTons: 36.3, drivetrain: '6x4 MP8 Diesel' },
  freightliner: { heroModel: 'Cascadia / eCascadia Semi', year: '2024', topSpeedMph: 70, zeroToSixtySec: 25.0, horsepower: 505, torqueNm: 2508, weightTons: 37.2, drivetrain: '6x4 Diesel / EV' },
  'western-star': { heroModel: 'Western Star 49X Road Train', year: '2024', topSpeedMph: 68, zeroToSixtySec: null, horsepower: 600, torqueNm: 2780, weightTons: 110.0, drivetrain: '6x4 / 8x6 Outback Haul' },
  caterpillar: { heroModel: 'CAT 797F Mining Giant', year: '2023', topSpeedMph: 42, zeroToSixtySec: null, horsepower: 4000, torqueNm: 22000, weightTons: 623.0, drivetrain: '400-Ton Payload Haul' },
  international: { heroModel: 'Scout II 4x4 / LoneStar Semi', year: '1979', topSpeedMph: 92, zeroToSixtySec: 14.5, horsepower: 193, torqueNm: 370, weightTons: 1.85, drivetrain: '4WD V8 Classic' },
  mastretta: { heroModel: 'Mastretta MXT', year: '2011', topSpeedMph: 143, zeroToSixtySec: 4.9, horsepower: 250, torqueNm: 340, weightTons: 0.93, drivetrain: 'Mid-Engine RWD' },
  troller: { heroModel: 'Troller T4 Jungle 4x4', year: '2020', topSpeedMph: 105, zeroToSixtySec: 11.2, horsepower: 200, torqueNm: 470, weightTons: 2.14, drivetrain: '4WD + 4-Low Diesel' },
  delorean: { heroModel: 'DeLorean DMC-12', year: '1981', topSpeedMph: 109, zeroToSixtySec: 9.5, horsepower: 130, torqueNm: 207, weightTons: 1.23, drivetrain: 'Rear-Engine RWD V6' },
  oldsmobile: { heroModel: 'Oldsmobile 442 W-30', year: '1970', topSpeedMph: 122, zeroToSixtySec: 5.7, horsepower: 370, torqueNm: 678, weightTons: 1.72, drivetrain: 'RWD 7.5L V8' },
  plymouth: { heroModel: 'Plymouth Road Runner Superbird', year: '1970', topSpeedMph: 150, zeroToSixtySec: 4.8, horsepower: 425, torqueNm: 664, weightTons: 1.74, drivetrain: 'RWD 426 Hemi V8' },
  saturn: { heroModel: 'Saturn Sky Red Line', year: '2008', topSpeedMph: 141, zeroToSixtySec: 5.2, horsepower: 260, torqueNm: 353, weightTons: 1.35, drivetrain: 'RWD Turbo I4' },
  mercury: { heroModel: 'Mercury Cougar Eliminator', year: '1970', topSpeedMph: 125, zeroToSixtySec: 5.6, horsepower: 335, torqueNm: 597, weightTons: 1.62, drivetrain: 'RWD 428 Cobra Jet V8' },
  studebaker: { heroModel: 'Studebaker Avanti R2', year: '1963', topSpeedMph: 158, zeroToSixtySec: 7.4, horsepower: 289, torqueNm: 410, weightTons: 1.45, drivetrain: 'RWD Supercharged V8' },
  duesenberg: { heroModel: 'Duesenberg Model SJ', year: '1932', topSpeedMph: 135, zeroToSixtySec: 8.0, horsepower: 320, torqueNm: 475, weightTons: 2.5, drivetrain: 'RWD Supercharged I8' },
  tucker: { heroModel: 'Tucker 48 "Torpedo"', year: '1948', topSpeedMph: 120, zeroToSixtySec: 9.8, horsepower: 166, torqueNm: 504, weightTons: 1.91, drivetrain: 'Rear Helicopter Flat-6' },
  hummer: { heroModel: 'Hummer H1 Alpha', year: '2006', topSpeedMph: 85, zeroToSixtySec: 13.5, horsepower: 300, torqueNm: 705, weightTons: 3.68, drivetrain: '4WD Portal Hubs' },
};
