import type { PowertrainType, VehicleTag } from '../types/brand';

export interface GlossaryEntry {
  code: string;
  shortLabel: string;
  fullName: string;
  emoji: string;
  colorClass: string;
  kidExplanation: string;
  example: string;
}

export const POWERTRAIN_GLOSSARY: Record<PowertrainType, GlossaryEntry> = {
  'ICE-Gas': {
    code: 'ICE-Gas',
    shortLabel: 'Gas Engine',
    fullName: 'Internal Combustion Engine (Gasoline)',
    emoji: '🔥',
    colorClass: 'bg-orange-500/20 text-orange-200 border-orange-400/50',
    kidExplanation:
      'Burns gasoline inside cylinders with tiny lightning sparks from spark plugs! Great for fast revving sports cars.',
    example: 'Ferrari F40, Pontiac GTO, Porsche 911 GT3 RS',
  },
  'ICE-Diesel': {
    code: 'ICE-Diesel',
    shortLabel: 'Diesel Engine',
    fullName: 'Compression-Ignition Diesel Engine',
    emoji: '🚛',
    colorClass: 'bg-amber-600/25 text-amber-200 border-amber-400/50',
    kidExplanation:
      'NO spark plugs! It squeezes air so hard that it gets super hot and ignites diesel fuel by itself — creating huge pulling power (torque) for heavy trucks.',
    example: 'Scania 770 S V8, Volvo FH16, Tata Prima',
  },
  HEV: {
    code: 'HEV',
    shortLabel: 'HEV Hybrid',
    fullName: 'Hybrid Electric Vehicle (Self-Charging)',
    emoji: '🔋⚡',
    colorClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50',
    kidExplanation:
      'Teams up a gasoline engine AND an electric motor! You never plug it in — it charges its own battery every time you slow down or brake.',
    example: 'Toyota Prius, Classic Hybrids',
  },
  PHEV: {
    code: 'PHEV',
    shortLabel: 'PHEV Plug-in Hybrid',
    fullName: 'Plug-In Hybrid Electric Vehicle',
    emoji: '🔌⚡',
    colorClass: 'bg-teal-500/20 text-teal-200 border-teal-400/50',
    kidExplanation:
      'A Hybrid with a bigger battery you CAN plug into a wall! It can drive silently on pure electricity for short trips, then use gas + electric boost for extreme speed or long journeys.',
    example: 'Ferrari SF90 Stradale, Jeep Wrangler 4xe, Hongqi S9',
  },
  EV: {
    code: 'EV',
    shortLabel: 'EV Electric',
    fullName: '100% Battery Electric Vehicle',
    emoji: '⚡',
    colorClass: 'bg-sky-500/20 text-sky-200 border-sky-400/50',
    kidExplanation:
      'Zero gas tank, zero exhaust pipe! Giant batteries power spinning magnetic motors that give instant rocket-launch torque from 0 mph.',
    example: 'BYD Yangwang U9, Porsche Taycan Turbo GT, Volvo EX90',
  },
  FCEV: {
    code: 'FCEV',
    shortLabel: 'Hydrogen FCEV',
    fullName: 'Fuel Cell Electric Vehicle',
    emoji: '💧',
    colorClass: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50',
    kidExplanation:
      'Uses hydrogen gas in a fuel cell to make electricity on the spot — and the only thing coming out of the tailpipe is pure water drops!',
    example: 'Toyota Mirai, Lunar Cruiser Concept',
  },
};

export const VEHICLE_TAG_GLOSSARY: Record<VehicleTag, GlossaryEntry> = {
  Supercar: {
    code: 'Supercar',
    shortLabel: 'Supercar',
    fullName: 'High-Performance Supercar',
    emoji: '🏎️',
    colorClass: 'bg-rose-500/20 text-rose-200 border-rose-400/50',
    kidExplanation:
      'Low, wide, ultra-fast road rockets built with lightweight carbon fiber, huge brakes, and race-track aerodynamics.',
    example: 'Ferrari F40, Lamborghini Countach',
  },
  Hypercar: {
    code: 'Hypercar',
    shortLabel: 'Hypercar',
    fullName: 'Extreme Hypercar (1,000+ HP)',
    emoji: '🚀',
    colorClass: 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/50',
    kidExplanation:
      'The rarest, fastest cars on Earth — often over 1,000 horsepower and 200+ mph using space-age tech.',
    example: 'Lamborghini Revuelto, Hongqi S9, BYD Yangwang U9',
  },
  'Heavy Truck': {
    code: 'Heavy Truck',
    shortLabel: 'Heavy Truck',
    fullName: 'Heavy-Duty Commercial Truck',
    emoji: '🚚',
    colorClass: 'bg-yellow-500/20 text-yellow-200 border-yellow-400/50',
    kidExplanation:
      'The muscle giants of the highway! Built to haul 40+ tons of cargo across mountains using air brakes, multi-speed gearboxes, and massive diesel torque.',
    example: 'Scania 770 S V8, Volvo FH16, Mercedes-Benz Actros',
  },
  'Off-Road 4x4': {
    code: 'Off-Road 4x4',
    shortLabel: 'Off-Road 4x4',
    fullName: 'All-Terrain 4x4 Explorer',
    emoji: '🏔️',
    colorClass: 'bg-lime-500/20 text-lime-200 border-lime-400/50',
    kidExplanation:
      'Built to climb boulders, splash through deep mud, and cross deserts with tall suspension, chunky tires, and locking differentials.',
    example: 'Mercedes-Benz Unimog, Jeep Wrangler Rubicon, Toyota Land Cruiser',
  },
  'Everyday Icon': {
    code: 'Everyday Icon',
    shortLabel: 'Everyday Icon',
    fullName: 'World-Changing Everyday Car',
    emoji: '🌍',
    colorClass: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/50',
    kidExplanation:
      'Cars so reliable, clever, or popular that millions of families drive them across every continent.',
    example: 'Toyota Prius, Tata Nexon EV, BYD Seal',
  },
  'Legacy Classic': {
    code: 'Legacy Classic',
    shortLabel: 'Legacy Classic',
    fullName: 'Historic Legacy Classic',
    emoji: '🕰️',
    colorClass: 'bg-amber-500/20 text-amber-200 border-amber-400/50',
    kidExplanation:
      'Famous cars from history that invented new ideas, broke world records, or became legends you still see in museums and car shows!',
    example: '1886 Benz Patent-Motorwagen, Ferrari 250 GTO, Pontiac GTO',
  },
  'Concept Car': {
    code: 'Concept Car',
    shortLabel: 'Concept Car',
    fullName: 'Experimental Concept Car',
    emoji: '🛸',
    colorClass: 'bg-violet-500/20 text-violet-200 border-violet-400/50',
    kidExplanation:
      'Wild "dream machines" built by engineers to test futuristic shapes, moon-rover tech, or crazy ideas — usually only 1 is ever built!',
    example: 'Toyota Lunar Cruiser, Mercedes Vision AVTR, Scania AXL',
  },
  'Electric Bus': {
    code: 'Electric Bus',
    shortLabel: 'Electric Bus',
    fullName: 'Zero-Emission City Bus',
    emoji: '🚌',
    colorClass: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50',
    kidExplanation:
      'Quiet, zero-smoke battery buses carrying dozens of passengers across cities all day on a single overnight charge.',
    example: 'BYD K9 Electric Bus',
  },
  'Muscle Car': {
    code: 'Muscle Car',
    shortLabel: 'Muscle Car',
    fullName: 'Classic American Muscle Car',
    emoji: '💪',
    colorClass: 'bg-red-500/20 text-red-200 border-red-400/50',
    kidExplanation:
      'Two-door cars packed with giant rumbling V8 engines built for thunderous sound and drag-strip acceleration!',
    example: 'Pontiac GTO, Pontiac Firebird Trans Am',
  },
  Luxury: {
    code: 'Luxury',
    shortLabel: 'Luxury',
    fullName: 'Flagship Luxury Cruiser',
    emoji: '👑',
    colorClass: 'bg-purple-500/20 text-purple-200 border-purple-400/50',
    kidExplanation:
      'Whisper-quiet rolling lounges packed with plush seats, smooth suspension, and flagship craftsmanship.',
    example: 'Hongqi CA770, Hongqi E-HS9',
  },
};
