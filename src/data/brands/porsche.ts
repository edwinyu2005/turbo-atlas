import type { BrandSession } from '../../types/brand';

export const porscheBrand: BrandSession = {
  id: 'porsche',
  name: 'Porsche',
  pronunciation: 'POR-shuh',
  country: 'Germany',
  countryCode: 'DE',
  flagEmoji: '🇩🇪',
  region: 'Europe',
  mapCoords: { x: 50.0, y: 27.8 },
  foundedYear: 1931,
  status: 'active',
  accentPrimary: '#eab308',
  accentSecondary: '#dc2626',
  badgeText: 'Stuttgart Crest',
  superpowerTagline: 'Rear-Engine Icons, Twin-Turbo Masters & Record-Smashing EVs',
  heroSummary:
    'From Stuttgart, Germany, Porsche perfected the 911 shape for over 60 years, pioneered street-car turbocharging, holds the all-time Le Mans victory record, and builds lightning-fast electric Taycans!',
  soundProfile: 'flat6',
  vehicleTypes: ['Supercar', 'Legacy Classic', 'Concept Car'],
  powertrains: ['ICE-Gas', 'EV', 'PHEV'],
  quickStats: [
    { label: 'Founded', value: '1931', emoji: '📅' },
    { label: 'Le Mans Wins', value: '19', unit: 'Record!', emoji: '🏆' },
    { label: 'First EV Porsche', value: '1898!', unit: 'P1 Egger-Lohner', emoji: '⚡' },
    { label: '911 Engine Spot', value: 'Rear', unit: 'Behind Axle', emoji: '⚙️' },
  ],
  timeline: [
    {
      year: '1898',
      title: 'Ferdinand Porsche’s Electric Surprise!',
      description:
        'Wait — Ferdinand Porsche’s VERY FIRST car (the P1) wasn’t gas at all — it was 100% electric, and he soon built the world’s first hybrid too!',
      emoji: '⚡',
    },
    {
      year: '1948',
      title: 'Porsche 356 Roadster',
      description:
        'Ferry Porsche couldn’t find the sports car of his dreams, so he built the nimble 356 himself!',
      emoji: '🕰️',
    },
    {
      year: '1963',
      title: 'The Iconic 911 Is Born',
      description:
        'Bug-eyed headlights, sloping roofline, and a flat-6 engine tucked in the rear — a silhouette famous for 60+ years!',
      emoji: '🏎️',
    },
    {
      year: '1975',
      title: '911 Turbo (930) Boost Revolution',
      description:
        'With its massive "whale tail" wing and roaring turbocharger, the 911 Turbo sets the supercar rulebook.',
      emoji: '🌀',
    },
    {
      year: '2024',
      title: 'Taycan Turbo GT & Mission X',
      description:
        'Over 1,000 electric horsepower rockets the Taycan Turbo GT from 0–60 in 2.1 seconds — while Mission X previews a hypercar future!',
      emoji: '🚀',
    },
  ],
  flagships: [
    {
      id: 'porsche-356',
      brandId: 'porsche',
      brandName: 'Porsche',
      name: '356 Speedster',
      year: '1954',
      tagline: 'The Lightweight Classic That Started the Porsche Story',
      powertrain: 'ICE-Gas',
      tags: ['Legacy Classic'],
      wikiPageTitle: 'Porsche 356',
      imageUrl: '',
      imageFallbackType: 'classic',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 70,
        torqueNm: 110,
        topSpeedMph: 109,
        zeroToSixtySec: 10.5,
        weightTons: 0.84,
      },
      kidScaleFact:
        'Weighed only 1,700 lbs — lighter than half of a modern SUV — so even 70 horsepower felt super zippy!',
      isClassic: true,
    },
    {
      id: 'porsche-911-gt3rs',
      brandId: 'porsche',
      brandName: 'Porsche',
      name: '911 GT3 RS',
      year: '2023',
      tagline: '9,000-RPM Track Weapon With F1-Style Active Wing',
      powertrain: 'ICE-Gas',
      tags: ['Supercar'],
      wikiPageTitle: 'Porsche 911 GT3',
      imageUrl: '',
      imageFallbackType: 'supercar',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 518,
        torqueNm: 465,
        topSpeedMph: 184,
        zeroToSixtySec: 3.0,
        weightTons: 1.6,
      },
      kidScaleFact:
        'Its giant rear wing is taller than the car’s roof and flips flat in 0.3 seconds on straightaways like a Formula 1 DRS wing!',
    },
    {
      id: 'porsche-taycan',
      brandId: 'porsche',
      brandName: 'Porsche',
      name: 'Taycan Turbo GT',
      year: '2024',
      tagline: '1,019 HP Electric Rocket With 2-Speed Gearbox',
      powertrain: 'EV',
      tags: ['Hypercar', 'Supercar'],
      wikiPageTitle: 'Porsche Taycan',
      imageUrl: '',
      imageFallbackType: 'sedan',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 1019,
        torqueNm: 1240,
        topSpeedMph: 190,
        zeroToSixtySec: 2.1,
        weightTons: 2.45,
      },
      kidScaleFact:
        'Wait — why is an electric car named "Turbo"? Porsche kept the name to mean "Fastest Version" — and it launches 0–60 in 2.1 seconds!',
    },
    {
      id: 'porsche-mission-x',
      brandId: 'porsche',
      brandName: 'Porsche',
      name: 'Mission X',
      year: 'Concept 2023',
      tagline: 'Le-Mans-Door Electric Hypercar Concept',
      powertrain: 'EV',
      tags: ['Concept Car', 'Hypercar'],
      wikiPageTitle: 'Porsche Mission X',
      imageUrl: '',
      imageFallbackType: 'concept',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 1500,
        torqueNm: 1400,
        topSpeedMph: 220,
        zeroToSixtySec: 1.9,
        weightTons: 1.65,
      },
      kidScaleFact:
        'Its doors open forward and upward like a Le Mans prototype race car, and its 900-volt battery charges twice as fast as regular EVs!',
      isConcept: true,
    },
  ],
  mechanicsLabId: 'turbo-boost',
  mechanicsBrandTieIn:
    'Porsche’s 911 Turbo made turbochargers famous on the street — recycling hot exhaust to pack icy-dense boost air into its flat-6 engine!',
  videos: [
    {
      youtubeId: 'Q5J_l4h3Y8M',
      title: 'Porsche 911 GT3 RS Active Aero & Taycan Turbo GT Track Run',
      caption: 'Hear a flat-6 scream to 9,000 RPM and see electric instant torque in action!',
      duration: '1:10',
      highlights: [
        'See the rear wing flatten and tilt automatically',
        'Watch the Taycan sprint off the starting line silently',
      ],
    },
  ],
  funFacts: [
    {
      id: 'porsche-ff-1',
      emoji: '🔑',
      front: 'Why is the ignition/start button on the LEFT side of the steering wheel in a Porsche?',
      back: 'In classic Le Mans races, drivers had to sprint across the track, jump in, start the car, and drive! With the key on the left, they could turn the key with their left hand while shifting into 1st gear with their right!',
    },
    {
      id: 'porsche-ff-2',
      emoji: '🔋',
      front: 'Did Porsche really build a Hybrid car over 120 years ago?!',
      back: 'YES! In 1900, Ferdinand Porsche built the "Lohner-Porsche Semper Vivus" — a gas-electric hybrid with electric motors built right inside the wheel hubs!',
    },
    {
      id: 'porsche-ff-3',
      emoji: '🐴',
      front: 'Why does the Porsche crest ALSO have a horse like Ferrari?',
      back: 'Stuttgart, Germany (Porsche’s hometown) was founded over 1,000 years ago as a horse farm — its city seal has a black horse in the middle!',
    },
    {
      id: 'porsche-ff-4',
      emoji: '🦕',
      front: 'Wait — Porsche designed a race car with a pink pig paint job?!',
      back: 'In 1971, Porsche’s wide 917/20 race car looked chunky, so they painted it bright pink with butcher-shop dashed lines and called it the "Pink Pig"!',
    },
  ],
  spotterGuide: {
    logoStory:
      'A golden shield combining antlers, red-and-black stripes (from Württemberg), and the leaping horse of Stuttgart in the center.',
    clues: [
      {
        title: 'Round Frog-Eye Headlights',
        detail: 'Look for tilted round or oval headlights sitting on tall front fenders — classic 911 DNA!',
        emoji: '🐸',
      },
      {
        title: 'Wide Rear Hips',
        detail: 'Because the 911 engine sits in the back, the rear fenders flare out super wide.',
        emoji: '🏎️',
      },
      {
        title: 'Light-Bar Tail',
        detail: 'Modern Porsches connect their taillights across the whole back with a glowing red stripe.',
        emoji: '🔴',
      },
    ],
  },
  quiz: [
    {
      id: 'porsche-q1',
      question: 'Why did Porsche put the start key on the LEFT side of the steering wheel?',
      options: [
        'So drivers at Le Mans could start the car with their left hand and shift gears with their right at the exact same time!',
        'Because German drivers don’t have right hands',
        'To hide it from passengers',
      ],
      correctIndex: 0,
      hint: 'Think about saving half a second at the start of a 24-hour race!',
      explanation:
        'During classic Le Mans starts, drivers ran to their cars — starting and shifting simultaneously gave Porsche a head start!',
    },
    {
      id: 'porsche-q2',
      question: 'Where is the engine mounted in a Porsche 911?',
      options: [
        'Under the front hood',
        'In the REAR behind the back wheels',
        'On the roof',
      ],
      correctIndex: 1,
      hint: 'That leaves an empty "frunk" (front trunk) up front!',
      explanation:
        'Keeping the flat-6 engine in the back gives the 911 incredible traction when blasting out of corners.',
    },
    {
      id: 'porsche-q3',
      question: 'What kind of powertrain is in the Porsche Taycan Turbo GT?',
      options: [
        '100% Electric (EV) — "Turbo" just means top speed tier!',
        'Coal steam engine',
        'Diesel V8',
      ],
      correctIndex: 0,
      hint: 'It has zero tailpipes!',
      explanation:
        'Even though it wears the Turbo badge, the Taycan is 100% electric with over 1,000 horsepower.',
    },
    {
      id: 'porsche-q4',
      question: 'What surprising fact happened in Ferdinand Porsche’s career back in 1898–1900?',
      options: [
        'He built electric and hybrid cars over 120 years ago!',
        'He invented skateboards',
        'He built space shuttles',
      ],
      correctIndex: 0,
      hint: 'EVs and Hybrids are actually older than most people think!',
      explanation:
        'Ferdinand Porsche’s very first car, the P1, was electric, followed quickly by the world’s first hybrid!',
    },
  ],
};
