import type { BrandSession } from '../../types/brand';

export const tataBrand: BrandSession = {
  id: 'tata',
  name: 'Tata Motors',
  pronunciation: 'TAH-tah',
  country: 'India',
  countryCode: 'IN',
  flagEmoji: '🇮🇳',
  region: 'Asia',
  mapCoords: { x: 69.5, y: 45.5 },
  foundedYear: 1945,
  status: 'active',
  accentPrimary: '#2563eb',
  accentSecondary: '#38bdf8',
  badgeText: 'Blue T Emblem',
  superpowerTagline: 'India’s Automotive Giant — Building Mountain Trucks, Affordable EVs & Owning Jaguar Land Rover!',
  heroSummary:
    'Founded in 1945 as a locomotive (train!) builder, Tata Motors became India’s biggest truck and EV champion — powering highways with Prima heavy haulers, rugged 4x4s, futuristic Avinya concepts, and even rescuing Jaguar & Land Rover!',
  soundProfile: 'diesel',
  vehicleTypes: ['Heavy Truck', 'Off-Road 4x4', 'Everyday Icon', 'Concept Car'],
  powertrains: ['ICE-Diesel', 'EV', 'ICE-Gas'],
  quickStats: [
    { label: 'Founded', value: '1945', emoji: '🚂' },
    { label: 'Started With', value: 'Trains!', emoji: '🚆' },
    { label: 'India EV Share', value: '#1', unit: 'Market Leader', emoji: '⚡' },
    { label: 'Truck Races', value: 'T1 Prima', unit: 'Track Trucks!', emoji: '🏁' },
  ],
  timeline: [
    {
      year: '1945',
      title: 'TELCO Builds Steam Trains!',
      description:
        'Tata Engineering and Locomotive Company starts out building heavy train locomotives before switching to tough trucks in 1954.',
      emoji: '🚂',
    },
    {
      year: '1991',
      title: 'Tata Sierra & First Indian-Designed Cars',
      description:
        'With huge wrap-around rear glass, the Tata Sierra becomes India’s first home-designed SUV icon.',
      emoji: '🏔️',
    },
    {
      year: '2008',
      title: 'Tata Buys Jaguar & Land Rover!',
      description:
        'In a huge surprise twist, India’s Tata Motors buys famous British luxury brands Jaguar and Land Rover!',
      emoji: '🐆',
    },
    {
      year: '2014',
      title: 'T1 Prima Truck Racing League!',
      description:
        'Tata creates India’s first heavy-truck racing championship — 5-ton diesel semi-trucks racing bumper-to-bumper at 80+ mph!',
      emoji: '🚛',
    },
    {
      year: '2022–2025',
      title: 'Nexon EV & Avinya Concept',
      description:
        'Tata becomes India’s #1 electric car maker and unveils the sleek butterfly-door Avinya EV concept!',
      emoji: '⚡',
    },
  ],
  flagships: [
    {
      id: 'tata-sierra',
      brandId: 'tata',
      brandName: 'Tata Motors',
      name: 'Tata Sierra (1991 Classic)',
      year: '1991',
      tagline: 'India’s First Homegrown 4x4 SUV Classic With Alpine Windows',
      powertrain: 'ICE-Diesel',
      tags: ['Legacy Classic', 'Off-Road 4x4'],
      wikiPageTitle: 'Tata Sierra',
      imageUrl: '',
      imageFallbackType: 'classic',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 90,
        torqueNm: 190,
        topSpeedMph: 85,
        zeroToSixtySec: 16.5,
        weightTons: 1.85,
      },
      kidScaleFact:
        'Famous for giant wrap-around glass windows in the back so passengers felt like they were sitting in a spaceship observation dome!',
      isClassic: true,
    },
    {
      id: 'tata-prima',
      brandId: 'tata',
      brandName: 'Tata Motors',
      name: 'Tata Prima 5530.S Heavy Truck',
      year: '2024',
      tagline: 'Mountain-Conquering Diesel Semi & T1 Track Racing Truck',
      powertrain: 'ICE-Diesel',
      tags: ['Heavy Truck'],
      wikiPageTitle: 'Tata Prima',
      imageUrl: '',
      imageFallbackType: 'truck',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 300,
        torqueNm: 1100,
        topSpeedMph: 70,
        zeroToSixtySec: 26.0,
        weightTons: 55.0,
      },
      kidScaleFact:
        'Built to pull up to 55 TONS — that’s as heavy as 9 full-grown African elephants across steep Himalayan mountain roads!',
    },
    {
      id: 'tata-nexon-ev',
      brandId: 'tata',
      brandName: 'Tata Motors',
      name: 'Tata Nexon.ev',
      year: '2024',
      tagline: 'India’s #1 Selling Family Electric SUV',
      powertrain: 'EV',
      tags: ['Everyday Icon'],
      wikiPageTitle: 'Tata Nexon',
      imageUrl: '',
      imageFallbackType: 'sedan',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 143,
        torqueNm: 215,
        topSpeedMph: 93,
        zeroToSixtySec: 8.9,
        weightTons: 1.4,
      },
      kidScaleFact:
        'Weather-sealed for India’s heavy monsoon floods and includes "Vehicle-to-Load" — it can power camping lights or charge another EV!',
    },
    {
      id: 'tata-avinya',
      brandId: 'tata',
      brandName: 'Tata Motors',
      name: 'Tata Avinya Concept',
      year: 'Concept 2023',
      tagline: 'Butterfly-Door Electric Lounge Charging 310 Miles in 30 Mins',
      powertrain: 'EV',
      tags: ['Concept Car', 'Everyday Icon'],
      wikiPageTitle: 'Tata Motors',
      imageUrl: '',
      imageFallbackType: 'concept',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 320,
        torqueNm: 500,
        topSpeedMph: 120,
        zeroToSixtySec: 5.5,
        weightTons: 1.9,
      },
      kidScaleFact:
        'Has NO giant dashboard screen! Designers removed clutter and put an aroma diffuser and butterfly doors so it feels like a calm lounge!',
      isConcept: true,
    },
  ],
  mechanicsLabId: 'diesel-vs-gas',
  mechanicsBrandTieIn:
    'Tata’s heavy trucks climb crazy mountain switchbacks across India using high-compression Diesel engines that make huge pulling torque without spark plugs!',
  videos: [
    {
      youtubeId: 'R3x8V2mN7qY',
      title: 'Tata Prima Truck Racing & Avinya EV Concept Showcase',
      caption: 'See 5-ton diesel semi-trucks battle on a racetrack and explore Tata’s futuristic EVs!',
      duration: '1:15',
      highlights: [
        'Watch giant racing trucks drift around corners',
        'See how high-compression diesel creates huge hauling torque',
      ],
    },
  ],
  funFacts: [
    {
      id: 'tata-ff-1',
      emoji: '🚆',
      front: 'What kind of giant machines did Tata build before trucks and cars?',
      back: 'Steam train locomotives! That’s why Tata knew how to build super-strong steel frames for heavy trucks.',
    },
    {
      id: 'tata-ff-2',
      emoji: '🎨',
      front: 'Why are Tata cargo trucks across India decorated like rolling art galleries?!',
      back: 'Indian truck drivers hand-paint bright peacocks, flowers, lucky eyes, and poetic jokes like "Horn OK Please" on their trucks so they feel like a second home!',
    },
    {
      id: 'tata-ff-3',
      emoji: '🐆',
      front: 'Which famous British luxury car brands are owned by India’s Tata Motors?',
      back: 'Jaguar AND Land Rover! Tata bought both in 2008 and helped launch amazing new models like the Defender and Range Rover.',
    },
    {
      id: 'tata-ff-4',
      emoji: '💰',
      front: 'Tata once built the world’s cheapest new car — for about $2,500!',
      back: 'Called the Tata Nano (2008), it was designed to give families riding scooters a safer 4-wheeled car with a roof for rainy season!',
    },
  ],
  spotterGuide: {
    logoStory:
      'Two swooping silver lines forming a modern "T" inside an oval — meant to look like a fountain of trust and forward motion.',
    clues: [
      {
        title: 'Colorful Painted Trucks',
        detail: 'Look for Tata badges on brightly painted Indian cargo trucks and school buses!',
        emoji: '🚚',
      },
      {
        title: 'Full-Width Light Bar',
        detail: 'New Tata EVs like the Nexon.ev wear a glowing LED eyebrow strip across the whole front!',
        emoji: '✨',
      },
      {
        title: '5-Star Crash Badges',
        detail: 'Tata builds super-safe steel cages and proudly badges its 5-star crash-test rating.',
        emoji: '⭐',
      },
    ],
  },
  quiz: [
    {
      id: 'tata-q1',
      question: 'Which famous British luxury brands belong to India’s Tata Motors?',
      options: [
        'Ferrari & Lamborghini',
        'Jaguar & Land Rover',
        'Peterbilt & Jeep',
      ],
      correctIndex: 1,
      hint: 'One has a leaping big cat; the other builds Defenders!',
      explanation:
        'Tata Motors acquired Jaguar and Land Rover in 2008 and turned them into a global powerhouse.',
    },
    {
      id: 'tata-q2',
      question: 'Why don’t Diesel engines (like in the Tata Prima truck) need spark plugs?',
      options: [
        'They squeeze air so tight it gets super hot and ignites diesel fuel automatically!',
        'Drivers light a match inside',
        'They run on magnets',
      ],
      correctIndex: 0,
      hint: 'Remember our Diesel vs. Gas Lab: extreme 20:1 compression!',
      explanation:
        'Compression ignition heats air above 500°C so fuel ignites instantly on spray, creating massive torque.',
    },
    {
      id: 'tata-q3',
      question: 'What did Tata Motors originally build when founded in 1945?',
      options: ['Train locomotives', 'Bicycles', 'Speedboats'],
      correctIndex: 0,
      hint: 'Choo-choo! Heavy steel vehicles that run on rails!',
      explanation:
        'TELCO started making steam locomotives before moving to heavy commercial trucks in 1954.',
    },
    {
      id: 'tata-q4',
      question: 'What is cool about Tata’s futuristic Avinya Concept EV?',
      options: [
        'It has butterfly doors and removes dashboard clutter for a calm lounge feel',
        'It has 18 wheels',
        'It runs on coal',
      ],
      correctIndex: 0,
      hint: 'Its doors open upward like wings!',
      explanation:
        'The Avinya previews ultra-fast charging and calm, spacious electric interiors.',
    },
  ],
};
