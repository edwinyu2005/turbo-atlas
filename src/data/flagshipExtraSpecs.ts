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

  // ===== FORD =====
  'ford-model-t': { engine: '2.9L Inline-4', drivetrain: 'RWD', transmission: '2-Speed Planetary', highlightMetric: '15 Million Sold' },
  'ford-gt40': { engine: '7.0L 427 FE V8', drivetrain: 'Mid-Engine RWD', transmission: '4-Speed Kar-Kraft', highlightMetric: '40 Inches Tall!' },
  'ford-f150-raptor-r': { engine: '5.2L Supercharged Predator V8', drivetrain: '4x4 Full-Time', transmission: '10-Speed Auto', highlightMetric: '37-Inch Desert Tires' },
  'ford-supervan-42': { engine: 'Tri-Motor High-Downforce EV', drivetrain: 'AWD Electric', transmission: 'Direct Drive', highlightMetric: '4,400 lbs Downforce' },

  // ===== TESLA =====
  'tesla-roadster-2008': { engine: '215 kW AC Induction Motor', drivetrain: 'RWD', transmission: 'Single-Speed Fixed', highlightMetric: 'Orbiting Past Mars!' },
  'tesla-model-s-plaid': { engine: 'Tri-Motor Carbon-Sleeved EV', drivetrain: 'AWD Torque Vector', transmission: 'Single-Speed Fixed', highlightMetric: '20,000+ RPM Rotors' },
  'tesla-cybertruck': { engine: 'Tri-Motor 845-HP EV', drivetrain: 'AWD + Steer-By-Wire', transmission: 'Single-Speed Fixed', highlightMetric: 'Stainless Exoskeleton' },
  'tesla-roadster-next': { engine: 'Tri-Motor Next-Gen EV', drivetrain: 'AWD', transmission: 'Direct Electric', highlightMetric: '620-Mi Target Range' },

  // ===== CHEVROLET =====
  'chevy-corvette-c2': { engine: '5.4L 327 Fuelie V8', drivetrain: 'RWD', transmission: '4-Speed Muncie Manual', highlightMetric: '1963 Split Window' },
  'chevy-corvette-zr1': { engine: '5.5L Twin-Turbo LT7 V8', drivetrain: 'Mid-Engine RWD', transmission: '8-Speed Tremec DCT', highlightMetric: '233 MPH Flat-Plane' },
  'chevy-silverado-ev': { engine: 'Ultium 200+ kWh Dual EV', drivetrain: '4WD + 4-Wheel Steer', transmission: 'Direct Electric', highlightMetric: '440-Mi EV Range' },
  'chevy-fnr': { engine: 'Laser-Pulse Aero Concept', drivetrain: 'AWD Electric', transmission: 'Direct Hub-Free', highlightMetric: 'Wingsuit Laydown Pod' },

  // ===== DODGE =====
  'dodge-charger-daytona-69': { engine: '7.0L 426 HEMI V8', drivetrain: 'RWD', transmission: '4-Speed Hemi Manual', highlightMetric: '1st 200-MPH NASCAR' },
  'dodge-viper-acr': { engine: '8.4L Naturally Aspirated V10', drivetrain: 'RWD', transmission: '6-Speed Tremec', highlightMetric: '1-Ton Aero Wing' },
  'dodge-demon-170': { engine: '6.2L Supercharged E85 HEMI', drivetrain: 'RWD Drag Pack', transmission: '8-Speed TorqueFlite', highlightMetric: '2.0G Wheelie Launch' },
  'dodge-charger-daytona-srt': { engine: '800V Banshee Dual-Motor', drivetrain: 'AWD e-Rupt', transmission: '2-Speed Electro-Mech', highlightMetric: 'Hood-Thru R-Wing' },

  // ===== CADILLAC =====
  'cadillac-eldorado-59': { engine: '6.4L Tri-Power 390 V8', drivetrain: 'RWD', transmission: '4-Speed Hydra-Matic', highlightMetric: '38-Inch Jet Tailfins' },
  'cadillac-ct5v-blackwing': { engine: '6.2L Supercharged LT4 V8', drivetrain: 'RWD', transmission: '6-Speed Tremec Manual', highlightMetric: '1,000 Hz MagneRide' },
  'cadillac-celestiq': { engine: 'Ultium 111 kWh Dual Motor', drivetrain: 'AWD + Rear Steer', transmission: 'Direct Electric', highlightMetric: '115 3D-Printed Parts' },
  'cadillac-cien': { engine: 'InnerSpace Lounge EV Concept', drivetrain: 'AWD Electric', transmission: 'Direct Electric', highlightMetric: 'Clamshell Cinema Glass' },

  // ===== RIVIAN =====
  'rivian-r1t-first': { engine: 'Quad-Motor Bosch EV', drivetrain: 'True Torque-Vector AWD', transmission: 'Single-Speed Fixed', highlightMetric: '11 Cu-Ft Gear Tunnel' },
  'rivian-r1s-quad': { engine: '1,025-HP In-House Quad EV', drivetrain: 'Quad-Motor AWD', transmission: 'Single-Speed Fixed', highlightMetric: '3.5+ Ft Water Wade' },
  'rivian-r2': { engine: 'Dual/Tri-Motor Structural Pack', drivetrain: 'AWD / RWD', transmission: 'Direct Electric', highlightMetric: 'Drop-Glass Tailgate' },
  'rivian-r3x': { engine: 'Tri-Motor Compact Trail EV', drivetrain: 'Tri-Motor AWD', transmission: 'Direct Electric', highlightMetric: 'Rally Hatch Stance' },

  // ===== PETERBILT =====
  'peterbilt-359': { engine: '14.6L Cat 3406 Diesel', drivetrain: '6x4 Twin-Screw', transmission: '15/18-Speed Roadranger', highlightMetric: 'Corvette-Style Dash' },
  'peterbilt-379': { engine: '15.0L Cummins ISX / Paccar MX', drivetrain: '6x4 Heavy Duty', transmission: '18-Speed Eaton', highlightMetric: 'Optimus Prime Fame' },
  'peterbilt-579ev': { engine: '396 kWh LFP Electric Axle', drivetrain: '6x4 Electric', transmission: 'Multi-Speed eAxle', highlightMetric: 'Whisper Port Hauler' },
  'peterbilt-supertruck-2': { engine: '48V Mild-Hybrid Diesel', drivetrain: '6x2 Aero', transmission: '12-Speed Automated', highlightMetric: 'Center Pilot Cockpit' },

  // ===== KENWORTH =====
  'kenworth-k100': { engine: '14.0L Detroit / Cummins Diesel', drivetrain: '6x4 Cabover', transmission: '13-Speed Manual', highlightMetric: 'Skyline Vista Glass' },
  'kenworth-w900l': { engine: '14.9L Cummins X15 Diesel', drivetrain: '6x4 Long-Nose', transmission: '18-Speed Eaton Fuller', highlightMetric: '60+ Years Iconic' },
  'kenworth-t680-fcev': { engine: 'Toyota Dual Fuel-Cell Stack', drivetrain: '6x4 Hydro-Electric', transmission: 'Dual-Motor eDrive', highlightMetric: '15-Min H2 Refill' },
  'kenworth-supertruck-2': { engine: '48V Hybrid MX-11 Aero', drivetrain: '6x2 Aero Streamliner', transmission: 'Automated 12-Spd', highlightMetric: '48% Lower Air Drag' },

  // ===== DELOREAN =====
  'delorean-dmc12': { engine: '2.85L PRV Odd-Fire V6', drivetrain: 'Rear-Engine RWD', transmission: '5-Speed Renault Manual', highlightMetric: 'Zero-Paint Steel Skin' },
  'delorean-time-machine': { engine: '2.85L PRV V6 (88-MPH Dial)', drivetrain: 'Rear-Engine RWD', transmission: '5-Speed Manual', highlightMetric: 'Custom 95-MPH Speedo' },
  'delorean-twin-turbo-proto': { engine: 'Twin-Turbo 2.85L Legend V6', drivetrain: 'Rear-Engine RWD', transmission: '5-Speed Manual', highlightMetric: '1982 Prototype Power' },
  'delorean-alpha5': { engine: '100+ kWh Dual-Motor EV', drivetrain: 'AWD', transmission: 'Direct Electric', highlightMetric: '4-Seat Gullwing EV' },

  // ===== HONDA =====
  'honda-nsx-na1': { engine: '3.0L VTEC Titanium-Rod V6', drivetrain: 'Mid-Engine RWD', transmission: '5-Speed Manual', highlightMetric: 'Senna-Tuned Chassis' },
  'honda-civic-type-r': { engine: '2.0L VTEC Turbo K20C1 I4', drivetrain: 'FWD + Helical LSD', transmission: '6-Speed Rev-Match', highlightMetric: 'Triple Exhaust Tips' },
  'honda-s2000': { engine: '2.0L VTEC F20C Inline-4', drivetrain: 'Front-Mid RWD', transmission: '6-Speed Direct Shift', highlightMetric: '9,000 RPM Redline!' },
  'honda-0-saloon': { engine: 'Ultra-Thin Skateboard EV', drivetrain: 'AWD e-Axle', transmission: 'Direct Electric', highlightMetric: 'ASIMO Balance Control' },

  // ===== NISSAN =====
  'nissan-240z': { engine: '2.4L SOHC Inline-6', drivetrain: 'RWD', transmission: '4/5-Speed Manual', highlightMetric: 'Long-Nose Z Pioneer' },
  'nissan-gtr-r35': { engine: '3.8L Twin-Turbo VR38DETT V6', drivetrain: 'ATTESA E-TS AWD', transmission: '6-Speed Rear Transaxle', highlightMetric: 'Takumi Hand-Built' },
  'nissan-leaf': { engine: '160 kW AC Synchronous EV', drivetrain: 'FWD', transmission: 'Single-Speed Fixed', highlightMetric: 'V2H Home Battery' },
  'nissan-hyper-force': { engine: '1,000 kW Solid-State EV', drivetrain: 'e-4ORCE AWD', transmission: 'Direct Electric', highlightMetric: 'Gran Turismo Cockpit' },

  // ===== SUBARU =====
  'subaru-impreza-22b': { engine: '2.2L Turbo EJ22G Flat-4', drivetrain: 'Symmetrical AWD', transmission: '5-Speed STI Manual', highlightMetric: 'Only 424 Built' },
  'subaru-wrx-sti': { engine: '2.5L Turbo EJ25 Boxer', drivetrain: 'Symmetrical DCCD AWD', transmission: '6-Speed Manual', highlightMetric: 'Water-Mist Intercooler' },
  'subaru-outback-wilderness': { engine: '2.4L Turbo FA24 Boxer', drivetrain: 'Symmetrical X-Mode', transmission: 'High-Torque CVT', highlightMetric: '9.5-In Ground Clear' },
  'subaru-viziv-gt': { engine: 'Quad-Motor Boxer-Heritage EV', drivetrain: 'e-Symmetrical AWD', transmission: 'Direct Electric', highlightMetric: 'Carbon Flare Armor' },

  // ===== MAZDA =====
  'mazda-787b': { engine: '2.6L 26B Quad-Rotor Wankel', drivetrain: 'Mid-Engine RWD', transmission: '5-Speed Mazda/Porsche', highlightMetric: '9,000-RPM Le Mans King' },
  'mazda-rx7-fd': { engine: '1.3L Twin-Turbo 13B-REW', drivetrain: 'Front-Mid RWD', transmission: '5-Speed Manual', highlightMetric: 'Suitcase-Sized Engine' },
  'mazda-mx5-miata': { engine: '2.0L Skyactiv-G Inline-4', drivetrain: 'RWD', transmission: '6-Speed Direct Manual', highlightMetric: '2,366 lb Featherweight' },
  'mazda-iconic-sp': { engine: '2-Rotor Range-Extender + EV', drivetrain: 'RWD Electric', transmission: 'Direct Electric', highlightMetric: 'H2 / e-Fuel Ready' },

  // ===== LEXUS =====
  'lexus-ls400': { engine: '4.0L 1UZ-FE Quad-Cam V8', drivetrain: 'RWD', transmission: '4-Speed Smooth Auto', highlightMetric: '15 Champagne Glasses' },
  'lexus-lfa': { engine: '4.8L Yamaha-Tuned V10', drivetrain: 'Front-Mid RWD', transmission: '6-Speed ASG Transaxle', highlightMetric: '0.6s Idle-to-9,000 RPM' },
  'lexus-lc500': { engine: '5.0L 2UR-GSE Natural V8', drivetrain: 'RWD', transmission: '10-Speed Direct Auto', highlightMetric: 'Infinity Mirror Lights' },
  'lexus-lf-zc': { engine: 'Direct4 Next-Gen Prism EV', drivetrain: 'Direct4 AWD', transmission: 'Steer-By-Wire Yoke', highlightMetric: '0.20 Cd Bamboo Luxury' },

  // ===== MITSUBISHI =====
  'mitsubishi-3000gt': { engine: '2.0L Titanium-Turbo 4G63', drivetrain: 'AWD + Yaw Control', transmission: '5-Speed Close-Ratio', highlightMetric: '4× Straight WRC Wins' },
  'mitsubishi-evo-x': { engine: '2.0L Turbo 4B11T Aluminum', drivetrain: 'Super-AWC AWD', transmission: '6-Speed Twin-Clutch SST', highlightMetric: 'Active Corner Brakes' },
  'mitsubishi-pajero-evo': { engine: '3.5L MIVEC Quad-Cam V6', drivetrain: 'Super Select 4WD', transmission: '5-Speed Tiptronic/Man', highlightMetric: 'Bat-Wing Dakar Racer' },
  'mitsubishi-dx': { engine: 'Dual-Motor Rugged PHEV', drivetrain: 'S-AWC Electric 4WD', transmission: 'Direct Hybrid', highlightMetric: 'See-Thru Nose Glass' },

  // ===== ISUZU =====
  'isuzu-117-coupe': { engine: '1.6L DOHC G161W Inline-4', drivetrain: 'RWD', transmission: '4/5-Speed Manual', highlightMetric: 'Hand-Beaten Giugiaro' },
  'isuzu-elf-ev': { engine: '150 kW Modular Battery EV', drivetrain: 'RWD Cab-Over', transmission: 'Direct Electric', highlightMetric: 'Swap 2–5 Pack Sizing' },
  'isuzu-giga': { engine: '15.7L 6WG1 Turbo-Diesel', drivetrain: '6x4 Heavy Duty', transmission: '12-Speed Smoother-Gx', highlightMetric: '2,255 Nm Mountain Haul' },
  'isuzu-vehicross': { engine: '3.5L DOHC V6 + Gas Shocks', drivetrain: 'Torque-on-Demand 4x4', transmission: '4-Speed Auto', highlightMetric: 'Piggyback Racing Shock' },

  // ===== HYUNDAI =====
  'hyundai-pony-1975': { engine: '1.2L Mitsubishi Saturn I4', drivetrain: 'RWD', transmission: '4-Speed Manual', highlightMetric: 'Giugiaro Korea 1st' },
  'hyundai-ioniq5-n': { engine: 'Dual-Motor 800V 84 kWh EV', drivetrain: 'AWD Drift Optimizer', transmission: 'N e-Shift Virtual 8', highlightMetric: '10s Grin Boost 641 HP' },
  'hyundai-elantra-n': { engine: '2.0L Flat-Power Turbo I4', drivetrain: 'FWD + e-LSD', transmission: '8-Speed Wet DCT / 6M', highlightMetric: 'Exhaust Crackle Mode' },
  'hyundai-n-vision-74': { engine: 'Hydrogen Fuel Cell + 62 kWh EV', drivetrain: 'Twin-Motor RWD', transmission: 'Direct Hybrid', highlightMetric: '5-Min H2 Refueling' },

  // ===== KIA =====
  'kia-brisa': { engine: '1.0L Mazda-Origin Inline-4', drivetrain: 'RWD', transmission: '4-Speed Manual', highlightMetric: 'Korea’s Bike-To-Car' },
  'kia-ev6-gt': { engine: '430 kW 800V Dual-Motor EV', drivetrain: 'AWD + e-LSD Drift', transmission: 'Single-Speed Fixed', highlightMetric: '18-Min 10–80% Charge' },
  'kia-ev9': { engine: '99.8 kWh Dual-Motor EV', drivetrain: 'AWD 3-Row', transmission: 'Single-Speed Fixed', highlightMetric: 'Swivel 2nd-Row Seats' },
  'kia-pv5-concept': { engine: 'Modular PBV Flat Skate EV', drivetrain: 'FWD / AWD', transmission: 'Direct Electric', highlightMetric: 'Snap-On Swap Bodies' },

  // ===== BMW =====
  'bmw-m1': { engine: '3.5L M88 DOHC Inline-6', drivetrain: 'Mid-Engine RWD', transmission: '5-Speed ZF Manual', highlightMetric: 'Only 453 Crafted' },
  'bmw-m3-e46': { engine: '3.0L S58 Twin-Turbo I6', drivetrain: 'M xDrive AWD / RWD', transmission: '8-Speed M Steptronic', highlightMetric: 'Carbon Roof Balance' },
  'bmw-i8': { engine: '1.5L Turbo + Front E-Motor', drivetrain: 'e-AWD Hybrid', transmission: '6-Spd Auto + 2-Spd EV', highlightMetric: 'Butterfly Doors & Carbon' },
  'bmw-i-vision-dee': { engine: 'Neue Klasse 6th-Gen EV', drivetrain: 'Dual-Motor AWD', transmission: 'Direct Electric', highlightMetric: '240 E-Ink Color Zones' },

  // ===== AUDI =====
  'audi-quattro-s1': { engine: '2.1L 5-Cyl Turbocharged', drivetrain: 'Full-Time quattro', transmission: '5-Speed Manual', highlightMetric: 'Singing 5-Cyl Rally' },
  'audi-r8-v10': { engine: '5.2L Naturally Aspirated V10', drivetrain: 'quattro AWD', transmission: '7-Speed S tronic', highlightMetric: '8,700-RPM Exotic V10' },
  'audi-rs-etron-gt': { engine: '800V Dual-Motor 912-HP EV', drivetrain: 'quattro Torque-Vector', transmission: '2-Speed Rear EV Box', highlightMetric: 'Push-To-Pass Boost' },
  'audi-activesphere': { engine: 'PPE 800V Electric Trail', drivetrain: 'quattro AWD', transmission: 'Direct Electric', highlightMetric: 'Rear Pickup Conversion' },

  // ===== VOLKSWAGEN =====
  'vw-beetle-1963': { engine: '1.2L Air-Cooled Flat-4', drivetrain: 'Rear-Engine RWD', transmission: '4-Speed Manual', highlightMetric: 'Floats Briefly on Water' },
  'vw-golf-gti': { engine: '2.0L EA888 Evo4 Turbo I4', drivetrain: '4Motion Torque-Vector', transmission: '7-Speed DSG DCT', highlightMetric: 'Originated Hot Hatches' },
  'vw-id-buzz': { engine: '91 kWh Underfloor MEB EV', drivetrain: '4Motion Dual AWD', transmission: 'Direct Electric', highlightMetric: 'Retro 1950 Bus Revival' },
  'vw-xl1': { engine: '0.8L TDI 2-Cyl + E-Motor', drivetrain: 'Mid-Engine RWD', transmission: '7-Speed DSG', highlightMetric: '261 MPG / 0.189 Cd!' },

  // ===== FIAT =====
  'fiat-500-1957': { engine: '479cc Air-Cooled 2-Cyl', drivetrain: 'Rear-Engine RWD', transmission: '4-Speed Non-Synchro', highlightMetric: '9.7 Feet City Tiny' },
  'fiat-abarth-595': { engine: '1.4L T-Jet Garrett Turbo I4', drivetrain: 'FWD', transmission: '5-Speed Short Manual', highlightMetric: 'Quad Monza Pops!' },
  'fiat-500e': { engine: '42 kWh Urban Electric EV', drivetrain: 'FWD', transmission: 'Direct Electric', highlightMetric: 'Sings Opera Chimes' },
  'fiat-centoventi': { engine: 'Modular Slide-In Pack EV', drivetrain: 'FWD Electric', transmission: 'Direct Electric', highlightMetric: '3D-Print Swap Cabin' },

  // ===== ALFA ROMEO =====
  'alfa-33-stradale': { engine: '2.0L Tipo 33 Quad-Cam V8', drivetrain: 'Mid-Engine RWD', transmission: '6-Speed Colotti', highlightMetric: '10,000-RPM Beauty' },
  'alfa-giulia-qf': { engine: '2.9L Bi-Turbo 90° V6', drivetrain: 'RWD + Torque Diff', transmission: '8-Speed ZF Paddle', highlightMetric: 'Active Carbon Aero Lip' },
  'alfa-33-stradale-new': { engine: '3.0L TT V6 / 750-HP Tri-EV', drivetrain: 'AWD / RWD', transmission: '8-Spd DCT / Direct', highlightMetric: 'Only 33 Built' },
  'alfa-carabo': { engine: '2.0L Race V8 Concept', drivetrain: 'Mid-Engine RWD', transmission: '6-Speed Manual', highlightMetric: '1st Scissor Doors 1968' },

  // ===== PAGANI =====
  'pagani-zonda-c12': { engine: '7.3L AMG Natural V12', drivetrain: 'Mid-Engine RWD', transmission: '6-Speed Manual', highlightMetric: 'Quad Circle Titanium' },
  'pagani-huayra-bc': { engine: '6.0L Twin-Turbo AMG V12', drivetrain: 'Mid-Engine RWD', transmission: '7-Speed Xtrac Paddle', highlightMetric: '4 Moving Aero Flaps' },
  'pagani-utopia': { engine: '6.0L TT M158 Evolution V12', drivetrain: 'Mid-Engine RWD', transmission: '7-Speed Open Gate', highlightMetric: 'Swiss-Watch Dial Art' },
  'pagani-imola': { engine: '6.0L Long-Tail TT V12', drivetrain: 'Mid-Engine RWD', transmission: '7-Speed Xtrac', highlightMetric: '14-In Stretched Tail' },

  // ===== MCLAREN =====
  'mclaren-f1': { engine: '6.1L BMW S70/2 Natural V12', drivetrain: 'Mid-Engine RWD', transmission: '6-Speed Transverse', highlightMetric: 'Gold-Lined 240.1 MPH' },
  'mclaren-p1': { engine: '3.8L TT V8 + E-Motor (IPAS)', drivetrain: 'Mid-Engine RWD', transmission: '7-Speed SSG DCT', highlightMetric: '12-Inch Track Wing' },
  'mclaren-speedtail': { engine: '4.0L TT V8 + Wireless Hybrid', drivetrain: 'Mid-Engine RWD', transmission: '7-Speed Graziano', highlightMetric: 'Bendable Carbon Tail' },
  'mclaren-solus-gt': { engine: '5.2L Judd Naturally Asp V10', drivetrain: 'Single-Seat RWD', transmission: '7-Speed Sequential', highlightMetric: '10,000+ RPM Sim-Real' },

  // ===== ASTON MARTIN =====
  'aston-db5': { engine: '4.0L DOHC Triple-Carb I6', drivetrain: 'RWD', transmission: '5-Speed ZF Manual', highlightMetric: '007 Silver Legend' },
  'aston-dbs': { engine: '5.2L Twin-Turbo AE31 V12', drivetrain: 'Rear Transaxle RWD', transmission: '8-Speed ZF Auto', highlightMetric: '12° Curb-Clear Swan' },
  'aston-valkyrie': { engine: '6.5L Cosworth V12 + Rimac EV', drivetrain: 'Mid-Engine RWD', transmission: '7-Speed Ricardo', highlightMetric: '70-Micron Crest Foil' },
  'aston-valhalla': { engine: '4.0L Flat-Plane V8 + 3 E-Motors', drivetrain: 'Hybrid e-AWD', transmission: '8-Speed DCT (EV Rev)', highlightMetric: 'No Mechanical Reverse!' },

  // ===== LAND ROVER =====
  'landrover-series1': { engine: '1.6L Inlet-Over-Exhaust I4', drivetrain: 'Select 4WD + PTO', transmission: '4-Speed + Low Range', highlightMetric: 'Aircraft Aluminum Body' },
  'landrover-defender-octa': { engine: '4.4L Mild-Hybrid TT V8', drivetrain: '6D Hydraulic AWD', transmission: '8-Speed + Low Range', highlightMetric: 'Bass-Vibe Body Seats' },
  'landrover-range-rover-sv': { engine: '3.0L / 4.4L Plug-In Hybrid', drivetrain: 'All-Wheel Steer AWD', transmission: '8-Speed Auto + Locks', highlightMetric: 'Louvre Design Museum' },
  'landrover-dc100': { engine: 'Hybrid / Spike-Tire Concept', drivetrain: 'Full-Time 4WD', transmission: '8-Speed Terrain Concept', highlightMetric: 'Sonar Water Scanner' },

  // ===== ROLLS-ROYCE =====
  'rolls-silver-ghost': { engine: '7.4L Side-Valve Smooth I6', drivetrain: 'RWD', transmission: '4-Speed Manual', highlightMetric: 'Standing Coin Smooth' },
  'rolls-phantom-viii': { engine: '6.75L Twin-Turbo N74 V12', drivetrain: 'RWD Flagbearer', transmission: '8-Speed GPS Satellite', highlightMetric: '286 lbs Sound Foam' },
  'rolls-spectre': { engine: '102 kWh Dual-Motor Magic EV', drivetrain: 'AWD Air-Suspension', transmission: 'Direct Electric', highlightMetric: '4,796 Door Starlight' },
  'rolls-103ex': { engine: 'Zero-Driver AI Electric Lounge', drivetrain: 'Hub Electric Drive', transmission: 'Direct Autonomous', highlightMetric: 'Silk Sofa Cinema Room' },

  // ===== MINI =====
  'mini-classic-cooper': { engine: '1.07L Transverse BMC A-Series', drivetrain: 'Front-Wheel Drive', transmission: '4-Speed Sump Gearbox', highlightMetric: 'Sideways Space Genius' },
  'mini-jcw-gp': { engine: '2.0L TwinPower Turbo I4', drivetrain: 'FWD + Torsen LSD', transmission: '8-Speed Paddle Auto', highlightMetric: 'Carbon Scrap Wing' },
  'mini-cooper-se': { engine: '54.2 kWh Underfloor EV', drivetrain: 'FWD Go-Kart', transmission: 'Direct Electric', highlightMetric: '1st Round Car OLED' },
  'mini-aceman-concept': { engine: 'All-Electric Urban Lounge', drivetrain: 'FWD Electric', transmission: 'Direct Electric', highlightMetric: 'Knit Ceiling Projector' },

  // ===== BUGATTI =====
  'bugatti-type-35': { engine: '2.3L Supercharged Straight-8', drivetrain: 'RWD Hollow Axle', transmission: '4-Speed Open Gate', highlightMetric: '2,000+ Race Victories' },
  'bugatti-veyron-ss': { engine: '8.0L Quad-Turbo W16', drivetrain: 'Full-Time Haldex AWD', transmission: '7-Speed Ricardo DCT', highlightMetric: '10 Cooling Radiators' },
  'bugatti-chiron-ss': { engine: '8.0L Quad-Turbo Thor W16', drivetrain: 'AWD', transmission: '7-Speed Dual-Clutch', highlightMetric: '304.77 MPH Verified!' },
  'bugatti-bolide': { engine: '8.0L Quad-Turbo Track W16', drivetrain: 'Track AWD', transmission: '7-Speed Motorsport', highlightMetric: 'Dimpled Morphing Roof' },

  // ===== RENAULT =====
  'renault-5-turbo': { engine: '1.4L Cléon-Fonte Turbo I4', drivetrain: 'Mid-Engine RWD', transmission: '5-Speed Manual', highlightMetric: 'Back-Seat Engine Swap' },
  'renault-clio-v6': { engine: '3.0L ESL 60-Deg V6', drivetrain: 'Mid-Engine RWD', transmission: '6-Speed Manual', highlightMetric: 'Pocket Hatch Supercar' },
  'renault-5-etech': { engine: '52 kWh Compact City EV', drivetrain: 'FWD', transmission: 'Direct Electric', highlightMetric: 'Baguette Holder + "5"' },
  'renault-trezor': { engine: '350-HP Formula E Motor EV', drivetrain: 'RWD Electric', transmission: 'Direct Electric', highlightMetric: 'Red-Tint Canopy Lift' },

  // ===== PEUGEOT =====
  'peugeot-205-t16': { engine: '1.8L Twin-Cam Turbo I4', drivetrain: 'Mid-Engine AWD', transmission: '5-Speed Rally Box', highlightMetric: 'Double WRC Champion' },
  'peugeot-908': { engine: '5.5L Twin-Turbo 100° V12', drivetrain: 'Mid-Engine RWD', transmission: '6-Speed Pneumatic', highlightMetric: '213-MPH Le Mans Diesel' },
  'peugeot-e208': { engine: '51 kWh 156-HP French EV', drivetrain: 'FWD', transmission: 'Direct Electric', highlightMetric: 'Tiny Over-Rim Dial' },
  'peugeot-inception': { engine: '800V Dual-Motor Hypersquare', drivetrain: 'AWD Steer-By-Wire', transmission: 'Direct Electric', highlightMetric: 'Thumb-Steer Gamepad' },

  // ===== KOENIGSEGG =====
  'koenigsegg-cc8s': { engine: '4.7L Rotrex Supercharged V8', drivetrain: 'Mid-Engine RWD', transmission: '6-Speed Cima Manual', highlightMetric: 'Age-22 Debut Dream' },
  'koenigsegg-jesko-absolut': { engine: '5.0L Zero-Flywheel TT V8', drivetrain: 'Mid-Engine RWD', transmission: '9-Speed Light Speed', highlightMetric: '0-250-0 MPH in 27.8s' },
  'koenigsegg-gemera': { engine: 'HV8 + Dark Matter E-Motor', drivetrain: '4-Wheel Torque Vector', transmission: 'Light Speed Tourbillon', highlightMetric: '2,300 HP Family 4-Seat' },
  'koenigsegg-cc850': { engine: '5.0L Twin-Turbo 1,385-HP V8', drivetrain: 'Mid-Engine RWD', transmission: 'ESS Manual / 9-Spd Auto', highlightMetric: 'Shape-Shift Stick Box' },

  // ===== SAAB =====
  'saab-92-ursaab': { engine: '764cc Transverse 2-Stroke', drivetrain: 'FWD', transmission: '3-Speed Manual', highlightMetric: '0.30 Cd 1949 Airfoil!' },
  'saab-900-turbo': { engine: '2.0L APC Intercooled Turbo I4', drivetrain: 'FWD Longitudinal', transmission: '5-Speed Under-Engine', highlightMetric: 'Reverse-Lock Key Slot' },
  'saab-9-3-turbo-x': { engine: '2.8L Twin-Scroll Turbo V6', drivetrain: 'Haldex XWD + eLSD', transmission: '6-Speed Sentronic/Man', highlightMetric: 'Night Panel Cockpit' },
  'saab-aero-x': { engine: '2.8L Bio-Ethanol Twin-Turbo', drivetrain: '7-Spd AWD', transmission: '7-Speed Sequential', highlightMetric: 'Fighter Glass Canopy' },

  // ===== GEELY =====
  'geely-haoqing': { engine: '1.0L Daihatsu-Derived I4', drivetrain: 'FWD', transmission: '5-Speed Manual', highlightMetric: '1st Private China Car' },
  'geely-galaxy-e8': { engine: '800V Silicon-Carbide Dual EV', drivetrain: 'AWD', transmission: 'Direct Electric', highlightMetric: '45-Inch 8K Cinema Dash' },
  'geely-zeekr-001fr': { engine: 'Quad Silicon-Carbide Motors', drivetrain: '4-Wheel Tank-Turn AWD', transmission: 'Direct Electric', highlightMetric: '360° Zero-Radius Spin' },
  'geely-galaxy-light': { engine: 'Long-Range Aero Shield EV', drivetrain: 'AWD Electric', transmission: 'Direct Electric', highlightMetric: 'Drone + Sat Nav Dock' },

  // ===== NIO =====
  'nio-es8-first': { engine: 'Twin AC/PM 644-HP Motors', drivetrain: 'AWD Air Suspension', transmission: 'Single-Speed Swap', highlightMetric: '3-Min Battery Swap' },
  'nio-ep9': { engine: '4 Inboard Liquid-Cooled EV', drivetrain: 'Quad Torque-Vector AWD', transmission: '4× Single-Speed Boxes', highlightMetric: '3G Track Downforce' },
  'nio-et9': { engine: '900V SkyRide Active EV', drivetrain: 'Steer-By-Wire AWD', transmission: 'Direct Electric', highlightMetric: 'Shakes Snow Off Roof!' },
  'nio-eve': { engine: 'NOMI AI Dual-Motor Lounge', drivetrain: 'AWD Autonomous', transmission: 'Direct Electric', highlightMetric: 'Sky-View Living Room' },

  // ===== XIAOMI =====
  'xiaomi-su7-std': { engine: '220 kW HyperEngine V6 EV', drivetrain: 'RWD', transmission: 'Direct Electric', highlightMetric: '0.195 Cd Aero Slip' },
  'xiaomi-su7-max': { engine: 'Dual HyperEngine V6s (664 HP)', drivetrain: 'AWD', transmission: 'Direct Electric', highlightMetric: 'Magnetic Snap Buttons' },
  'xiaomi-su7-ultra': { engine: 'Tri-Motor 2×V8s + V6s EV', drivetrain: 'Tri-Motor AWD', transmission: 'Carbon-Sleeve 27.2k RPM', highlightMetric: '217-MPH 4-Door Record' },
  'xiaomi-yu7-concept': { engine: 'HyperOS Panoramic EV', drivetrain: 'AWD Electric', transmission: 'Direct Electric', highlightMetric: 'Full-Width Dash Beam' },

  // ===== FAW (JIEFANG) =====
  'faw-ca10': { engine: '5.6L Inline-6 Gasoline', drivetrain: '4x2 Rear Axle', transmission: '5-Speed Heavy Box', highlightMetric: '1956 China #1 Truck' },
  'faw-j7': { engine: '12.5L CA6DM3 Turbo-Diesel', drivetrain: '6x4 Long-Haul', transmission: '12-Speed ZF TraXon', highlightMetric: '2,800 Nm Semi Muscle' },
  'faw-bestune-pony': { engine: '1.5T Super-Hybrid PHEV', drivetrain: 'FWD Hybrid', transmission: 'E-CVT Dedicated', highlightMetric: 'High-Efficiency Fleet' },
  'faw-j7-autonomous': { engine: 'High-Power Hydrogen Stack', drivetrain: '6x4 e-Axle Fuel Cell', transmission: 'Direct Electric', highlightMetric: 'Streamlined Bullet Rig' },
};
