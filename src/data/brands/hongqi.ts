import type { BrandSession } from '../../types/brand';

export const hongqiBrand: BrandSession = {
  id: 'hongqi',
  name: 'Hongqi (Red Flag)',
  pronunciation: 'hong-CHEE ("Red Flag")',
  country: 'China',
  countryCode: 'CN',
  flagEmoji: '🇨🇳',
  region: 'Asia',
  mapCoords: { x: 80.5, y: 29.0 },
  foundedYear: 1958,
  status: 'active',
  accentPrimary: '#dc2626',
  accentSecondary: '#f59e0b',
  badgeText: 'Red Flag Crest',
  superpowerTagline: 'China’s Historic National Flagship — From State Limos to 1,400 HP Hypercars!',
  heroSummary:
    'Built by FAW (First Automobile Works) in Changchun in 1958, Hongqi — meaning "Red Flag" — is China’s oldest and most prestigious luxury brand, crafting everything from historic parade limos to futuristic electric SUVs and the 1,400-HP S9 hypercar!',
  soundProfile: 'v8',
  vehicleTypes: ['Luxury', 'Legacy Classic', 'Hypercar', 'Concept Car'],
  powertrains: ['ICE-Gas', 'PHEV', 'EV'],
  quickStats: [
    { label: 'Founded', value: '1958', emoji: '🚩' },
    { label: 'Parent Group', value: 'FAW', unit: 'China #1', emoji: '🏭' },
    { label: 'Meaning', value: 'Red Flag', emoji: '🇨🇳' },
    { label: 'S9 Power', value: '1,400', unit: 'HP Hybrid!', emoji: '🚀' },
  ],
  timeline: [
    {
      year: '1958',
      title: 'First Hongqi CA72 Built in 33 Days!',
      description:
        'FAW engineers in northern China work around the clock to build China’s first home-built luxury parade car!',
      emoji: '🚩',
    },
    {
      year: '1966',
      title: 'Iconic CA770 State Limousine',
      description:
        'Featuring round retro headlights, a waterfall grille, and red-flag hood fin, the CA770 becomes an unforgettable classic.',
      emoji: '🕰️',
    },
    {
      year: '2013',
      title: 'L5 Modern Heritage Giant',
      description:
        'Hongqi revives the classic CA770 look with a modern V12 engine, jade-stone door handles, and lacquer craftsmanship.',
      emoji: '👑',
    },
    {
      year: '2020',
      title: 'E-HS9 Electric Flagship SUV',
      description:
        'A massive, whisper-quiet luxury EV SUV exported to Europe and the Middle East with glowing red-flag LED strips.',
      emoji: '⚡',
    },
    {
      year: '2021+',
      title: 'S9 1,400 HP Hybrid Hypercar',
      description:
        'Designed with former Alfa Romeo & Ferrari chief Walter de Silva, the twin-turbo V8 + 3-motor S9 targets 248 mph!',
      emoji: '🏎️',
    },
  ],
  flagships: [
    {
      id: 'hongqi-ca770',
      brandId: 'hongqi',
      brandName: 'Hongqi',
      name: 'CA770 State Limousine',
      year: '1966',
      tagline: 'Historic V8 Parade Limo With Folding Silk Sunflowers & Red Flag Crest',
      powertrain: 'ICE-Gas',
      tags: ['Legacy Classic', 'Luxury'],
      wikiPageTitle: 'Hongqi CA770',
      imageUrl: '',
      imageFallbackType: 'classic',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 220,
        torqueNm: 412,
        topSpeedMph: 100,
        zeroToSixtySec: 15.0,
        weightTons: 2.73,
      },
      kidScaleFact:
        'Its grille was shaped like a traditional folding Chinese silk fan, and its taillights were styled like glowing paper lanterns!',
      isClassic: true,
    },
    {
      id: 'hongqi-ehs9',
      brandId: 'hongqi',
      brandName: 'Hongqi',
      name: 'E-HS9 Electric SUV',
      year: '2023',
      tagline: 'All-Electric Luxury Cruiser With Glowing Red Flag Strip',
      powertrain: 'EV',
      tags: ['Luxury', 'Everyday Icon'],
      wikiPageTitle: 'Hongqi E-HS9',
      imageUrl: '',
      imageFallbackType: 'sedan',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 544,
        torqueNm: 750,
        topSpeedMph: 124,
        zeroToSixtySec: 4.8,
        weightTons: 2.7,
      },
      kidScaleFact:
        'Has SEVEN digital screens inside — including screens for passengers — and air suspension that raises or lowers at a tap!',
    },
    {
      id: 'hongqi-s9',
      brandId: 'hongqi',
      brandName: 'Hongqi',
      name: 'S9 Hybrid Hypercar',
      year: '2022',
      tagline: '1,400 HP Twin-Turbo V8 + 3 Electric Motors Hypercar',
      powertrain: 'PHEV',
      tags: ['Hypercar', 'Supercar'],
      wikiPageTitle: 'Hongqi S9',
      imageUrl: '',
      imageFallbackType: 'supercar',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 1400,
        torqueNm: 1450,
        topSpeedMph: 248,
        zeroToSixtySec: 1.9,
        weightTons: 1.59,
      },
      kidScaleFact:
        'Accelerates 0–60 mph in just 1.9 seconds — and its headlight intakes funnel air straight into the twin turbochargers!',
    },
    {
      id: 'hongqi-els',
      brandId: 'hongqi',
      brandName: 'Hongqi',
      name: 'E-LS Concept SUV',
      year: 'Concept 2022',
      tagline: 'Crystal-Grille Ultra-Luxury Electric Concept',
      powertrain: 'EV',
      tags: ['Concept Car', 'Luxury'],
      wikiPageTitle: 'Hongqi',
      imageUrl: '',
      imageFallbackType: 'concept',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 800,
        torqueNm: 1000,
        topSpeedMph: 155,
        zeroToSixtySec: 3.5,
        weightTons: 2.6,
      },
      kidScaleFact:
        'Even has glowing chandelier-style welcome lights projected onto the ground and a rear lounge made for stargazing!',
      isConcept: true,
    },
  ],
  mechanicsLabId: 'turbo-boost',
  mechanicsBrandTieIn:
    'The Hongqi S9 pairs twin high-pressure turbochargers with instant electric boost — eliminating turbo lag completely!',
  videos: [
    {
      youtubeId: '5G8h9R1zX2E',
      title: 'Hongqi CA770 Classic to 1,400 HP S9 Hypercar & E-HS9 EV',
      caption: 'Compare China’s historic 1960s Red Flag limousine with its futuristic EV and hypercar lineup!',
      duration: '1:18',
      highlights: [
        'See the glowing red flag light bar along the hood',
        'Check out the twin-turbo V8 + hybrid S9 design',
      ],
    },
  ],
  funFacts: [
    {
      id: 'hongqi-ff-1',
      emoji: '🚩',
      front: 'What does "Hongqi" literally mean in English?',
      back: '"Red Flag"! Every Hongqi car wears a famous red flag crest running right down the center of the hood.',
    },
    {
      id: 'hongqi-ff-2',
      emoji: '☀️',
      front: 'Look at the center of a Hongqi steering wheel — what symbol is on it?',
      back: 'A golden sunflower! On classic CA770 models, designers chose a sunflower badge paired with red lacquer inside.',
    },
    {
      id: 'hongqi-ff-3',
      emoji: '🏮',
      front: 'Hidden Chinese art treasures inside Hongqi cars!',
      back: 'Classic and flagship Hongqi models feature grilles shaped like folding fans, taillights shaped like palace lanterns, and hand-painted lacquer wood!',
    },
    {
      id: 'hongqi-ff-4',
      emoji: '🏭',
      front: 'What giant Chinese automaker builds Hongqi?',
      back: 'FAW (First Automobile Works) — founded in 1953, FAW also builds giant Jiefang ("Liberation") heavy trucks seen all across Asia!',
    },
  ],
  spotterGuide: {
    logoStory:
      'A sleek red ribbon/flag sweeping vertically right down the center of the hood and waterfall grille!',
    clues: [
      {
        title: 'Glowing Red Hood Stripe',
        detail: 'At night, modern Hongqi EVs and sedans light up a bright red LED strip straight down the nose!',
        emoji: '🚨',
      },
      {
        title: 'Waterfall Vertical Grille',
        detail: 'Huge upright chrome bars inspired by mountain waterfalls and traditional silk fans.',
        emoji: '🌊',
      },
      {
        title: 'Gold Sunflower Wheel Cap',
        detail: 'On heritage models like the L5 and CA770, look for the golden sunflower emblem!',
        emoji: '🌻',
      },
    ],
  },
  quiz: [
    {
      id: 'hongqi-q1',
      question: 'What does the Chinese brand name "Hongqi" mean?',
      options: ['Silver Dragon', 'Red Flag', 'Lightning Wheel'],
      correctIndex: 1,
      hint: 'Look at the glowing red crest on the hood!',
      explanation:
        'Hongqi translates to "Red Flag" and was founded in 1958 by FAW as China’s flagship carmaker.',
    },
    {
      id: 'hongqi-q2',
      question: 'What traditional Chinese objects inspired the classic Hongqi CA770’s grille and taillights?',
      options: [
        'A folding silk fan and palace lanterns',
        'Basketball hoops',
        'Rocket boosters',
      ],
      correctIndex: 0,
      hint: 'Think of beautiful objects used in festivals and palaces!',
      explanation:
        'Designers blended cultural art — a fan-shaped grille and lantern taillights — right into the car’s bodywork.',
    },
    {
      id: 'hongqi-q3',
      question: 'How fast can the 1,400 HP Hongqi S9 Hybrid Hypercar hit 60 mph?',
      options: ['In about 1.9 seconds!', 'In 18 seconds', 'It only goes 30 mph'],
      correctIndex: 0,
      hint: 'Twin-turbo V8 + 3 electric motors = hypercar launch!',
      explanation:
        'Combining instant electric motors with a twin-turbo V8 gives explosive hypercar acceleration.',
    },
    {
      id: 'hongqi-q4',
      question: 'What giant parent company founded Hongqi in 1958 (and also makes Jiefang trucks)?',
      options: ['FAW (First Automobile Works)', 'Ferrari', 'Pontiac'],
      correctIndex: 0,
      hint: 'It was literally China’s "First" automobile company!',
      explanation:
        'FAW started in Changchun in 1953 and launched both Jiefang trucks and Hongqi luxury cars.',
    },
  ],
};
