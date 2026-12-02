import type { MechanicsLabId } from '../types/brand';

export interface MechanicsLabMeta {
  id: MechanicsLabId;
  title: string;
  shortTitle: string;
  badgeId: string;
  badgeName: string;
  badgeEmoji: string;
  difficulty: 'Starter' | 'Pro Tuner' | 'Master Engineer';
  summary: string;
  threeSteps: [
    { title: string; detail: string; emoji: string },
    { title: string; detail: string; emoji: string },
    { title: string; detail: string; emoji: string },
  ];
  funFact: string;
}

export const MECHANICS_LABS_META: Record<MechanicsLabId, MechanicsLabMeta> = {
  'four-stroke': {
    id: 'four-stroke',
    title: '4-Stroke Engine & Firing Order Lab',
    shortTitle: '4-Stroke V12',
    badgeId: 'badge-four-stroke',
    badgeName: 'Piston Wizard',
    badgeEmoji: '🔥',
    difficulty: 'Starter',
    summary:
      'See how pistons dance up and down to turn fuel and air into spinning wheel power — and hear why a V12 screams higher than an Inline-4!',
    threeSteps: [
      {
        title: '1. Suck & Squeeze',
        detail: 'Intake valve opens to pull in air + fuel, then the piston slams up to squeeze it tight.',
        emoji: '💨',
      },
      {
        title: '2. Bang! (Power)',
        detail: 'A lightning spark plug ignites the squeezed mist, blasting the piston down to spin the crankshaft!',
        emoji: '⚡',
      },
      {
        title: '3. Blow Out (Exhaust)',
        detail: 'Exhaust valve pops open and pushes used smoke out the tailpipe — thousands of times a minute!',
        emoji: '🏁',
      },
    ],
    funFact:
      'At 8,500 RPM, each piston in a supercar engine zooms up and down more than 140 times EVERY single second!',
  },
  'diesel-vs-gas': {
    id: 'diesel-vs-gas',
    title: 'Diesel Compression vs. Gas Spark Lab',
    shortTitle: 'Diesel vs Gas',
    badgeId: 'badge-diesel',
    badgeName: 'Torque Titan',
    badgeEmoji: '🚛',
    difficulty: 'Starter',
    summary:
      'Compare a spark-plug gasoline engine against a heavy-duty Diesel engine that uses pure squeezing heat to pull giant trucks!',
    threeSteps: [
      {
        title: '1. Ultra-Tight Squeeze',
        detail: 'Diesel pistons squeeze air twice as hard as gas engines — heating the air past 500°C!',
        emoji: '🌡️',
      },
      {
        title: '2. No Spark Plugs Needed',
        detail: 'Diesel fuel sprays into the super-hot air and explodes automatically on contact!',
        emoji: '💥',
      },
      {
        title: '3. Mountain-Moving Torque',
        detail: 'That long, heavy push gives trucks huge twisting power at low engine speeds.',
        emoji: '⛰️',
      },
    ],
    funFact:
      'Heavy-duty diesel engines are built so tough that many haul trucks run over 1,000,000 miles without wearing out!',
  },
  'turbo-boost': {
    id: 'turbo-boost',
    title: 'Turbocharger & Boost Pressure Lab',
    shortTitle: 'Turbo Boost',
    badgeId: 'badge-turbo',
    badgeName: 'Boost Master',
    badgeEmoji: '🌀',
    difficulty: 'Pro Tuner',
    summary:
      'Recycle hot exhaust gas to spin a jet-fast fan that packs extra oxygen into the engine for massive boost!',
    threeSteps: [
      {
        title: '1. Exhaust Spins Turbine',
        detail: 'Hot exhaust rushing out spins a red-hot turbine wheel at over 150,000 RPM!',
        emoji: '🔥',
      },
      {
        title: '2. Compressor Packs Air',
        detail: 'A steel shaft spins a cold intake wheel that squeezes extra oxygen into the engine.',
        emoji: '❄️',
      },
      {
        title: '3. More Air = More Power',
        detail: 'Extra oxygen lets the engine burn more fuel safely — and lifting off makes that famous "pssshhh!"',
        emoji: '🚀',
      },
    ],
    funFact:
      'A turbocharger spins faster than a commercial jet engine — up to 200,000 revolutions every minute!',
  },
  'four-by-four': {
    id: 'four-by-four',
    title: '4x4 Drivetrain, 4-Low & Diff Lock Lab',
    shortTitle: '4x4 & Diff Lock',
    badgeId: 'badge-4x4',
    badgeName: 'Trail Conqueror',
    badgeEmoji: '🏔️',
    difficulty: 'Pro Tuner',
    summary:
      'Test why 2WD cars get stuck in slippery mud — and how engaging 4-Low and Differential Locks conquers boulders!',
    threeSteps: [
      {
        title: '1. Open Diff Trap',
        detail: 'A normal differential sends power to the easiest-to-spin wheel — so one tire on ice spins uselessly!',
        emoji: '🧊',
      },
      {
        title: '2. Engage 4-Low Gear',
        detail: 'The transfer case sends power to ALL FOUR wheels and multiplies torque for slow rock crawling.',
        emoji: '⚙️',
      },
      {
        title: '3. Lock the Differentials',
        detail: 'Diff Locks force left and right wheels to spin together so the gripping tire pulls you out!',
        emoji: '🔒',
      },
    ],
    funFact:
      'A Mercedes-Benz Unimog also uses "Portal Axles" — raising the axle higher than the center of the wheel to step over huge rocks!',
  },
  'aero-wind-tunnel': {
    id: 'aero-wind-tunnel',
    title: 'Aerodynamics & Downforce Wind Tunnel',
    shortTitle: 'Aero Tunnel',
    badgeId: 'badge-aero',
    badgeName: 'Wind Whisperer',
    badgeEmoji: '🌬️',
    difficulty: 'Starter',
    summary:
      'Sculpt invisible air! Adjust car speed and rear wing angle to balance slippery top speed against glue-like cornering downforce.',
    threeSteps: [
      {
        title: '1. Upside-Down Airplane Wing',
        detail: 'Airplanes use wings to lift UP; race cars flip wings upside-down to push DOWN onto the road!',
        emoji: '✈️',
      },
      {
        title: '2. High-Speed Downforce',
        detail: 'The faster you go, the harder air pushes the tires into the asphalt for insane cornering grip.',
        emoji: '🏎️',
      },
      {
        title: '3. The Drag Trade-Off',
        detail: 'Steeper wings give mega grip in turns, while flatter wings slice through air for top speed!',
        emoji: '⚡',
      },
    ],
    funFact:
      'Modern Formula 1 and track hypercars make so much downforce at 150 mph they could theoretically drive upside down on a tunnel ceiling!',
  },
  'air-brakes': {
    id: 'air-brakes',
    title: 'Heavy Truck Air Brakes & Jake Brake Lab',
    shortTitle: 'Air Brakes',
    badgeId: 'badge-air-brakes',
    badgeName: 'Heavy Haul Pro',
    badgeEmoji: '🛑',
    difficulty: 'Master Engineer',
    summary:
      'Pilot a 40-ton semi-truck down a steep mountain! Learn why trucks use compressed air and engine braking instead of ordinary car brakes.',
    threeSteps: [
      {
        title: '1. Compressed Air Tanks',
        detail: 'Trucks pack high-pressure air in steel tanks so they can hook and unhook giant trailers safely.',
        emoji: '💨',
      },
      {
        title: '2. Fail-Safe Spring Locks',
        detail: 'If an air hose ever snaps, giant steel springs slam the brakes SHUT automatically!',
        emoji: '🛡️',
      },
      {
        title: '3. Engine Jake Brake',
        detail: 'Downhill, the engine turns into an air compressor to slow the truck without overheating wheel brakes!',
        emoji: '⛰️',
      },
    ],
    funFact:
      'That loud "PSHHHT!" sound when a big truck stops at a red light is compressed air releasing from its brake chambers!',
  },
  'gear-ratios': {
    id: 'gear-ratios',
    title: 'Gear Ratios & Torque Multiplication Lab',
    shortTitle: 'Gear Ratios',
    badgeId: 'badge-gears',
    badgeName: 'Gearbox Guru',
    badgeEmoji: '⚙️',
    difficulty: 'Pro Tuner',
    summary:
      'Shift real meshing cogs from 1st Crawler Gear to 12th Highway Overdrive to see how gear size trades speed for hill-climbing muscle!',
    threeSteps: [
      {
        title: '1. Small Gear → Big Gear',
        detail: 'In 1st gear, a small fast engine gear turns a giant wheel gear slowly — multiplying twisting torque!',
        emoji: '🏋️',
      },
      {
        title: '2. Climbing Up the Gears',
        detail: 'As the truck speeds up, you shift into mid gears so the engine stays in its happy power zone.',
        emoji: '📈',
      },
      {
        title: '3. Highway Overdrive',
        detail: 'In 12th gear, big gears turn small gears so the truck cruises at 65 mph with calm, quiet RPMs.',
        emoji: '🛣️',
      },
    ],
    funFact:
      'While most cars have 6 to 8 gears, heavy European trucks like Scania and Volvo often use 12 or even 14 forward gears!',
  },
  'hybrid-hev': {
    id: 'hybrid-hev',
    title: 'Hybrid (HEV) Power-Split Lab',
    shortTitle: 'Hybrid HEV',
    badgeId: 'badge-hybrid',
    badgeName: 'Power-Split Ace',
    badgeEmoji: '🔋',
    difficulty: 'Pro Tuner',
    summary:
      'Discover the clever teamwork inside a Hybrid! Switch between silent EV Stealth, Twin-Power Boost, and Battery-Charging Braking.',
    threeSteps: [
      {
        title: '1. Silent Electric Start',
        detail: 'At low speeds in traffic, the electric motor glides silently using battery energy — zero gas burned!',
        emoji: '🤫',
      },
      {
        title: '2. Twin-Power Boost',
        detail: 'Need fast acceleration? A planetary gearset blends Gas Engine + Electric Motor power together!',
        emoji: '🤝',
      },
      {
        title: '3. Free Brake Recharging',
        detail: 'Slowing down turns the electric motor backwards into a generator to refill the battery automatically!',
        emoji: '♻️',
      },
    ],
    funFact:
      'A Hybrid (HEV) never needs a wall plug, while a Plug-In Hybrid (PHEV) adds a bigger battery you can plug in at home!',
  },
  'electric-ev': {
    id: 'electric-ev',
    title: 'Electric Motor (EV) & Regen Braking Lab',
    shortTitle: 'Electric EV',
    badgeId: 'badge-ev',
    badgeName: 'Volt Commander',
    badgeEmoji: '⚡',
    difficulty: 'Starter',
    summary:
      'Spin invisible magnetic fields! See why electric motors deliver 100% instant launch torque at 0 RPM with only ONE moving part.',
    threeSteps: [
      {
        title: '1. Spinning Magnets',
        detail: 'Battery electricity energizes copper coils in the stator, pushing magnets on the rotor around!',
        emoji: '🧲',
      },
      {
        title: '2. Instant 0-RPM Torque',
        detail: 'Gas engines have to rev up to make power, but EV motors give maximum twisting force the very first millisecond!',
        emoji: '🚀',
      },
      {
        title: '3. One-Pedal Regen',
        detail: 'Lift your foot and the motor catches rolling energy to recharge the battery — saving brake pads too!',
        emoji: '🔋',
      },
    ],
    funFact:
      'A gas engine + gearbox has over 2,000 moving parts, while an electric motor drivetrain can have fewer than 20!',
  },
  'cvt-transmission': {
    id: 'cvt-transmission',
    title: 'Nissan Xtronic CVT (Steel Belt & Cone Pulleys)',
    shortTitle: 'Stepless CVT',
    badgeId: 'badge-cvt',
    badgeName: 'Belt-Drive Wizard',
    badgeEmoji: '♾️',
    difficulty: 'Pro Tuner',
    summary:
      'Trade stepped gear teeth for two squeezing cone pulleys and a flexible steel belt — unlocking infinite smooth ratios with zero shift pauses!',
    threeSteps: [
      {
        title: '1. Twin Conical Pulleys',
        detail: 'Instead of fixed cog wheels, two cone-shaped pulley halves slide closer together or farther apart.',
        emoji: '🔻',
      },
      {
        title: '2. Pushing Steel V-Belt',
        detail: 'Hundreds of stacked steel blocks clamp tightly inside the cones to transfer power smoothly.',
        emoji: '⛓️',
      },
      {
        title: '3. Infinite Ratio Sweet Spot',
        detail: 'Squeezing cones changes speed smoothly like a bicycle derailleur with zero gaps — holding ideal RPM!',
        emoji: '♾️',
      },
    ],
    funFact:
      'Nissan helped pioneer high-torque steel-belt CVTs across millions of family cars, keeping the engine in its quietest or strongest RPM band automatically!',
  },
  'rotary-wankel': {
    id: 'rotary-wankel',
    title: 'Mazda Wankel Rotary (Spinning Triangle Power)',
    shortTitle: 'Wankel Rotary',
    badgeId: 'badge-rotary',
    badgeName: 'Apex Seal Master',
    badgeEmoji: '🔺',
    difficulty: 'Master Engineer',
    summary:
      'Ditch up-and-down pistons completely! Watch a rounded triangle spin smoothly inside a peanut-shaped chamber doing 3 strokes at once!',
    threeSteps: [
      {
        title: '1. Spinning Reuleaux Rotor',
        detail: 'A curved triangle spins cleanly in one direction — eliminating slamming piston reversals!',
        emoji: '🔺',
      },
      {
        title: '2. All 3 Faces Work Together',
        detail: 'Each of the 3 rotor sides acts as its own moving cylinder chamber simultaneously!',
        emoji: '🔥',
      },
      {
        title: '3. Screaming 9,000 RPM Turbine',
        detail: 'With only three main moving parts in a two-rotor 13B, Mazda won Le Mans overall in 1991 with a 4-rotor!',
        emoji: '🏁',
      },
    ],
    funFact:
      'Mazda’s 1991 Le Mans-winning 787B quad-rotor engine screamed cleanly past 9,000 RPM and became the ONLY Japanese car to win Le Mans overall until 2018!',
  },
};

export const MECHANICS_LABS_LIST = Object.values(MECHANICS_LABS_META);
