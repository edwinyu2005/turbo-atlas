export interface FlagshipExtraSpec {
  engine: string;
  drivetrain: string;
  transmission: string;
  highlightMetric: string;
}

export const FLAGSHIP_EXTRA_SPECS: Record<string, FlagshipExtraSpec> = {
  // ===== FERRARI =====
  'ferrari-250-gto': {
    engine: '3.0L Colombo V12',
    drivetrain: 'RWD',
    transmission: '5-Speed Manual',
    highlightMetric: '36 Built Worldwide',
  },
  'ferrari-f40': {
    engine: '2.9L Twin-Turbo V8',
    drivetrain: 'RWD',
    transmission: '5-Speed Gated',
    highlightMetric: '1st 200+ mph Road Car',
  },
  'ferrari-sf90': {
    engine: '4.0L TT V8 + 3 Electric Motors',
    drivetrain: 'AWD (e-4WD)',
    transmission: '8-Speed DCT',
    highlightMetric: '15 mi Silent EV Mode',
  },
  'ferrari-modulo': {
    engine: '5.0L 512 S Racing V12',
    drivetrain: 'RWD',
    transmission: '5-Speed Manual',
    highlightMetric: 'Sliding Canopy Roof',
  },

  // ===== TOYOTA =====
  'toyota-2000gt': {
    engine: '2.0L DOHC Inline-6',
    drivetrain: 'RWD',
    transmission: '5-Speed Manual',
    highlightMetric: '16 Speed Records',
  },
  'toyota-prius': {
    engine: '2.0L Gas + Dual EV Motors (HEV)',
    drivetrain: 'FWD / e-AWD',
    transmission: 'e-CVT Power-Split',
    highlightMetric: 'Up to 57 MPG',
  },
  'toyota-land-cruiser': {
    engine: '3.4L Twin-Turbo V6 / Diesel V8',
    drivetrain: 'Full-Time 4WD + Locks',
    transmission: '10-Speed Auto',
    highlightMetric: '70+ Years Desert Icon',
  },
  'toyota-lunar-cruiser': {
    engine: 'Hydrogen Fuel-Cell Electric (FCEV)',
    drivetrain: '4WD In-Wheel Motors',
    transmission: 'Direct Electric',
    highlightMetric: '6,200 mi Moon Range',
  },

  // ===== MERCEDES-BENZ =====
  'mercedes-motorwagen': {
    engine: '0.95L Single-Cylinder 4-Stroke',
    drivetrain: 'RWD Chain/Belt',
    transmission: '1-Speed Belt',
    highlightMetric: '1st Gas Car Ever (1886)',
  },
  'mercedes-unimog': {
    engine: '5.1L Inline-4 Turbodiesel',
    drivetrain: '4WD Portal Axles',
    transmission: '8-Fwd / 6-Rev Crawler',
    highlightMetric: '21,962 ft Volcano Climb',
  },
  'mercedes-actros': {
    engine: 'Dual-Motor eAxle / 15.6L Diesel',
    drivetrain: '6x2 / 4x2 Heavy',
    transmission: '4-Speed e-Drive / 12-Spd',
    highlightMetric: '600 kWh Battery Pack',
  },
  'mercedes-vision-avtr': {
    engine: '4× Wheel-Hub Electric Motors',
    drivetrain: 'AWD 30° Crab-Walk',
    transmission: 'Direct Electric',
    highlightMetric: '110 kWh Graphene Cell',
  },

  // ===== PORSCHE =====
  'porsche-356': {
    engine: '1.6L Air-Cooled Flat-4',
    drivetrain: 'Rear-Engine RWD',
    transmission: '4-Speed Manual',
    highlightMetric: 'Only 1,850 lbs Light',
  },
  'porsche-911-gt3rs': {
    engine: '4.0L Naturally Aspirated Flat-6',
    drivetrain: 'Rear-Engine RWD',
    transmission: '7-Speed PDK',
    highlightMetric: '860 kg Aero Downforce',
  },
  'porsche-taycan': {
    engine: 'Dual Permanent-Magnet EV Motors',
    drivetrain: 'AWD',
    transmission: '2-Speed Rear EV',
    highlightMetric: '900V Ultra-Fast Charge',
  },
  'porsche-mission-x': {
    engine: 'High-Output 900V EV Drivetrain',
    drivetrain: 'AWD',
    transmission: 'Direct Electric',
    highlightMetric: '1:1 Power-to-Weight',
  },

  // ===== LAMBORGHINI =====
  'lambo-miura': {
    engine: '3.9L Transverse Mid-V12',
    drivetrain: 'RWD',
    transmission: '5-Speed Manual',
    highlightMetric: '1st True Supercar',
  },
  'lambo-countach': {
    engine: '5.2L Quad-Valve V12',
    drivetrain: 'RWD',
    transmission: '5-Speed Gated',
    highlightMetric: 'Iconic Scissor Doors',
  },
  'lambo-revuelto': {
    engine: '6.5L V12 + 3 Electric Motors',
    drivetrain: 'AWD Hybrid',
    transmission: '8-Speed Transverse DCT',
    highlightMetric: '9,500 RPM Redline',
  },
  'lambo-terzo': {
    engine: '4× In-Wheel Supercapacitor EV',
    drivetrain: 'AWD',
    transmission: 'Direct Electric',
    highlightMetric: 'Self-Healing Carbon',
  },

  // ===== JEEP =====
  'jeep-willys': {
    engine: '2.2L "Go Devil" Inline-4',
    drivetrain: 'Part-Time 4WD',
    transmission: '3-Speed + 2-Spd Transfer',
    highlightMetric: 'Built in Just 49 Days',
  },
  'jeep-wrangler-rubicon': {
    engine: '6.4L Hemi V8',
    drivetrain: '4WD + E-Lockers',
    transmission: '8-Speed Auto',
    highlightMetric: '33.5 in Water Fording',
  },
  'jeep-wrangler-4xe': {
    engine: '2.0L Turbo I4 + 2 EV Motors',
    drivetrain: '4WD + 4-Low',
    transmission: '8-Speed Auto',
    highlightMetric: '21 mi Silent Trail EV',
  },
  'jeep-magneto': {
    engine: 'Axial-Flux Custom EV Motor',
    drivetrain: '4WD + Dynatrac Lockers',
    transmission: '6-Speed Manual Stick!',
    highlightMetric: '1-Pedal Hill Descent',
  },

  // ===== BYD =====
  'byd-f3dm': {
    engine: '1.0L Gas + Dual EV Motors (PHEV)',
    drivetrain: 'FWD',
    transmission: 'E-CVT Hybrid',
    highlightMetric: '2008 Early Plug-In',
  },
  'byd-k9': {
    engine: 'Dual In-Wheel Hub EV Motors',
    drivetrain: 'RWD Portal Axle',
    transmission: 'Direct Electric',
    highlightMetric: '324 kWh LFP Battery',
  },
  'byd-yangwang-u9': {
    engine: 'Quad-Motor EV (4 × 240 kW)',
    drivetrain: 'AWD Tank-Turn',
    transmission: 'Direct Electric',
    highlightMetric: 'DiSus-X Jump & 3-Wheel',
  },
  'byd-super-9': {
    engine: 'Dual/Tri-Motor Carbon Speedster',
    drivetrain: 'AWD',
    transmission: 'Direct Electric',
    highlightMetric: 'Dual Open Cockpits',
  },

  // ===== HONGQI =====
  'hongqi-ca770': {
    engine: '5.6L Overhead-Valve V8',
    drivetrain: 'RWD',
    transmission: '2-Speed Auto',
    highlightMetric: 'Silk Fan Grille Art',
  },
  'hongqi-ehs9': {
    engine: 'Dual-Motor AWD Electric',
    drivetrain: 'AWD',
    transmission: 'Single-Speed EV',
    highlightMetric: '7 Interior Screens',
  },
  'hongqi-s9': {
    engine: '4.0L TT V8 + 3 Electric Motors',
    drivetrain: 'AWD PHEV',
    transmission: '8-Speed DCT',
    highlightMetric: '1,400 HP Hypercar',
  },
  'hongqi-els': {
    engine: 'Multi-Motor Flagship EV',
    drivetrain: 'AWD',
    transmission: 'Direct Electric',
    highlightMetric: 'Crystal Light Grille',
  },

  // ===== TATA MOTORS =====
  'tata-sierra': {
    engine: '2.0L Peugeot-Derived Diesel',
    drivetrain: '4WD / RWD',
    transmission: '5-Speed Manual',
    highlightMetric: 'Alpine Rear Glass Dome',
  },
  'tata-prima': {
    engine: '6.7L Cummins Turbodiesel',
    drivetrain: '6x4 Heavy Tractor',
    transmission: '9-Speed Heavy Manual',
    highlightMetric: '55-Ton Max GCW Haul',
  },
  'tata-nexon-ev': {
    engine: 'Permanent-Magnet EV Motor',
    drivetrain: 'FWD',
    transmission: 'Single-Speed EV',
    highlightMetric: 'V2L Camp Power Outlet',
  },
  'tata-avinya': {
    engine: 'Born-EV Pure Electric Platform',
    drivetrain: 'AWD / RWD',
    transmission: 'Direct Electric',
    highlightMetric: '310 mi in 30-Min Charge',
  },

  // ===== SCANIA =====
  'scania-140-v8': {
    engine: '14.2L Naturally/Turbo V8 Diesel',
    drivetrain: '4x2 / 6x4',
    transmission: '10-Speed Range-Split',
    highlightMetric: '1969 "King of Road"',
  },
  'scania-770s': {
    engine: '16.4L DC16 V8 Turbodiesel',
    drivetrain: '6x4 / 8x4 Heavy',
    transmission: '12+2 Opticruise',
    highlightMetric: '3,700 Nm V8 Muscle',
  },
  'scania-xt': {
    engine: '13.0L Inline-6 Turbodiesel',
    drivetrain: '8x4 Quarry AWD',
    transmission: '12-Speed + Crawler',
    highlightMetric: '40-Ton Steel Tow Pin',
  },
  'scania-axl': {
    engine: 'Biodiesel + Autonomous LiDAR Brain',
    drivetrain: '4x4 Rigid Mining',
    transmission: 'Automated Opticruise',
    highlightMetric: '100% Cabless Robot',
  },

  // ===== VOLVO =====
  'volvo-p1800': {
    engine: '1.8L B18 Inline-4',
    drivetrain: 'RWD',
    transmission: '4-Speed + Overdrive',
    highlightMetric: '3.25M Mile Guinness Car',
  },
  'volvo-fh16': {
    engine: '17.3L D17 Inline-6 Turbodiesel',
    drivetrain: '6x4 / 8x4 Heavy',
    transmission: '12-Spd I-Shift Crawler',
    highlightMetric: 'Pulled 750-Ton Train!',
  },
  'volvo-ex90': {
    engine: 'Dual-Motor 111 kWh EV',
    drivetrain: 'AWD Torque Vector',
    transmission: 'Direct Electric',
    highlightMetric: 'Roof Safety LiDAR',
  },
  'volvo-vera': {
    engine: '300V Electric Port Tractor',
    drivetrain: 'EV Hub-Drive',
    transmission: 'Direct Electric',
    highlightMetric: 'Zero-Cab Port Drone',
  },

  // ===== PONTIAC (1926–2010) =====
  'pontiac-gto': {
    engine: '6.6L Ram Air IV V8',
    drivetrain: 'RWD',
    transmission: '4-Speed Muncie Manual',
    highlightMetric: 'Hood-Mounted Tachometer',
  },
  'pontiac-trans-am': {
    engine: '6.6L T/A 6.6 V8',
    drivetrain: 'RWD',
    transmission: '4-Speed / 3-Spd Auto',
    highlightMetric: 'Shaker Scoop + KITT Star',
  },
  'pontiac-fiero': {
    engine: '2.8L Mid-Mounted V6',
    drivetrain: 'Mid-Engine RWD',
    transmission: '5-Speed Getrag',
    highlightMetric: 'Dent-Proof Body Panels',
  },
  'pontiac-banshee': {
    engine: 'Experimental 4.0L DOHC V8',
    drivetrain: 'RWD',
    transmission: '5-Speed Manual',
    highlightMetric: 'Heads-Up Glass Display',
  },
};
