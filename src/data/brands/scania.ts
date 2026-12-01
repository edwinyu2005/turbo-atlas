import type { BrandSession } from '../../types/brand';

export const scaniaBrand: BrandSession = {
  id: 'scania',
  name: 'Scania',
  pronunciation: 'SKAH-nee-ah',
  country: 'Sweden',
  countryCode: 'SE',
  flagEmoji: '🇸🇪',
  region: 'Europe',
  mapCoords: { x: 54.0, y: 18.5 },
  foundedYear: 1891,
  status: 'active',
  accentPrimary: '#1d4ed8',
  accentSecondary: '#ef4444',
  badgeText: 'Crowned Griffin',
  superpowerTagline: 'King of the Highway — 770 HP V8 Heavy Haulers & Cabless Robot Trucks!',
  heroSummary:
    'Wearing a fierce mythological Griffin crest from southern Sweden, Scania builds the most legendary V8 heavy-haul semi-trucks in Europe — plus mining dumpers and futuristic driverless concept trucks with NO cab at all!',
  soundProfile: 'diesel',
  vehicleTypes: ['Heavy Truck', 'Off-Road 4x4', 'Legacy Classic', 'Concept Car'],
  powertrains: ['ICE-Diesel', 'EV'],
  quickStats: [
    { label: 'Founded', value: '1891', emoji: '📅' },
    { label: 'Flagship V8', value: '770', unit: 'HP Diesel', emoji: '👑' },
    { label: 'Peak Torque', value: '3,700', unit: 'Nm!', emoji: '💪' },
    { label: 'Forward Gears', value: '12–14', unit: 'Speeds', emoji: '⚙️' },
  ],
  timeline: [
    {
      year: '1891',
      title: 'Train Wagons & Bicycles First!',
      description:
        'Started as Vabis making railway cars, then merged with Maskinfabriks-aktiebolaget Scania (bicycle makers!) in 1911.',
      emoji: '🚲',
    },
    {
      year: '1969',
      title: 'LB 140: The First "King of the Road" V8',
      description:
        'Scania launches a legendary 14-liter V8 truck engine — giving haulers unstoppable climbing muscle and a deep V8 rumble.',
      emoji: '🕰️',
    },
    {
      year: '2017',
      title: 'XT Extreme Off-Road Construction Range',
      description:
        'Steel bumpers, high ground clearance, and mud-clawing gearboxes built for mines and forests.',
      emoji: '🪨',
    },
    {
      year: '2019',
      title: 'AXL Autonomous Concept Truck',
      description:
        'No driver? No need for a cab! Scania shocks the world with a cabless robot mining truck guided by cameras and radar.',
      emoji: '🤖',
    },
    {
      year: '2020–Now',
      title: '770 S V8 & Electric Heavy Haulers',
      description:
        '3,700 Nm of twisting force makes the 770 S one of the strongest production trucks ever built — alongside quiet battery-electric trucks!',
      emoji: '⚡',
    },
  ],
  flagships: [
    {
      id: 'scania-140-v8',
      brandId: 'scania',
      brandName: 'Scania',
      name: 'Scania LB 140 V8',
      year: '1969',
      tagline: 'The Classic "King of the Road" That Started the V8 Truck Craze',
      powertrain: 'ICE-Diesel',
      tags: ['Legacy Classic', 'Heavy Truck'],
      wikiPageTitle: 'Scania 0-series',
      imageUrl: '',
      imageFallbackType: 'truck',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 350,
        torqueNm: 1245,
        topSpeedMph: 62,
        zeroToSixtySec: 28.0,
        weightTons: 38.0,
      },
      kidScaleFact:
        'Drivers loved its deep V8 rumble so much that truckers around the world still restore 1970s Scania 140s like priceless supercars!',
      isClassic: true,
    },
    {
      id: 'scania-770s',
      brandId: 'scania',
      brandName: 'Scania',
      name: '770 S V8 Highline',
      year: '2024',
      tagline: '3,700 Nm Heavy-Haul Titan With Flat-Floor Sleeper Cabin',
      powertrain: 'ICE-Diesel',
      tags: ['Heavy Truck'],
      wikiPageTitle: 'Scania S-series',
      imageUrl: '',
      imageFallbackType: 'truck',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 770,
        torqueNm: 3700,
        topSpeedMph: 56,
        zeroToSixtySec: 19.0,
        weightTons: 60.0,
      },
      kidScaleFact:
        'Makes 3,700 Nm of torque — more twisting force than FIVE Ferrari F40s combined — pulling 60+ tons of timber or wind-turbine blades!',
    },
    {
      id: 'scania-xt',
      brandId: 'scania',
      brandName: 'Scania',
      name: 'Scania XT Heavy Tipper',
      year: '2023',
      tagline: 'Armored Construction & Quarry 8x4 Monster',
      powertrain: 'ICE-Diesel',
      tags: ['Heavy Truck', 'Off-Road 4x4'],
      wikiPageTitle: 'Scania XT',
      imageUrl: '',
      imageFallbackType: 'offroad',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 560,
        torqueNm: 2800,
        topSpeedMph: 55,
        zeroToSixtySec: 24.0,
        weightTons: 42.0,
      },
      kidScaleFact:
        'Its steel front bumper has a heavy tow pin strong enough to pull a 40-ton stuck truck right out of quarry mud!',
    },
    {
      id: 'scania-axl',
      brandId: 'scania',
      brandName: 'Scania',
      name: 'Scania AXL Concept',
      year: 'Concept 2019',
      tagline: 'Zero-Driver, Cabless Robot Mining Truck!',
      powertrain: 'ICE-Diesel',
      tags: ['Concept Car', 'Heavy Truck'],
      wikiPageTitle: 'Scania AB',
      imageUrl: '',
      imageFallbackType: 'concept',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 500,
        torqueNm: 2500,
        topSpeedMph: 35,
        zeroToSixtySec: 30.0,
        weightTons: 40.0,
      },
      kidScaleFact:
        'Notice something missing? There are NO doors, NO windshield, and NO steering wheel — a computer brain with LiDAR & radar drives it!',
      isConcept: true,
    },
  ],
  mechanicsLabId: 'gear-ratios',
  mechanicsBrandTieIn:
    'Scania’s Opticruise 12-to-14-speed gearboxes let a giant 770 HP engine crawl slowly up icy Swedish hills in 1st gear and cruise calmly in 12th!',
  videos: [
    {
      youtubeId: 'K2L8W4mN9pQ',
      title: 'Scania 770 S V8 Heavy Haul & Cabless AXL Robot Truck',
      caption: 'Hear the deep Swedish V8 growl and watch the driverless AXL truck navigate a mine!',
      duration: '1:20',
      highlights: [
        'Hear how 12-speed gears keep the V8 in its sweet spot',
        'See the flat-roof cabless AXL autonomous dumper',
      ],
    },
  ],
  funFacts: [
    {
      id: 'scania-ff-1',
      emoji: '🦁',
      front: 'Why is there a half-eagle, half-lion Griffin wearing a crown on every Scania?',
      back: 'Scania’s home region in southern Sweden is called Skåne (Latin: Scania), and the crowned red Griffin is the region’s official coat of arms — and notice the Griffin is sitting inside a bicycle crank gear from 1900!',
    },
    {
      id: 'scania-ff-2',
      emoji: '🧱',
      front: 'Are Scania trucks built like giant LEGO sets?!',
      back: 'Almost! Scania invented a "Modular System" where different cabs, engines, axles, and frames snap together like building blocks to make thousands of custom trucks from fewer parts.',
    },
    {
      id: 'scania-ff-3',
      emoji: '🧊',
      front: 'How long are the timber trucks Scania pulls in Sweden?',
      back: 'In Scandinavia, "High Capacity" timber trucks can be 82 feet (25 meters) long and weigh over 74 TONS — longer than two school buses lined up!',
    },
    {
      id: 'scania-ff-4',
      emoji: '⚡',
      front: 'Can heavy trucks charge straight from highway cables like toy slot-cars?!',
      back: 'YES! Scania tested special e-Highway trucks in Sweden and Germany with fold-up roof arms (pantographs) that sip electricity from overhead wires while driving!',
    },
  ],
  spotterGuide: {
    logoStory:
      'A crowned red Griffin (eagle head + lion body) inside a blue circle — plus a proud "V8" badge on the grille of the biggest models!',
    clues: [
      {
        title: 'Flat-Nose Cab-Over Shape',
        detail: 'In Europe, Asia, and Australia, Scania trucks sit directly OVER the engine with a giant stacked "T-grille" face!',
        emoji: '🚚',
      },
      {
        title: 'The "V8" Grille Badge',
        detail: 'Spot a shiny V8 badge next to the headlights? You just saw one of the strongest semi-trucks on the road!',
        emoji: '👑',
      },
      {
        title: 'Roof Light Bars',
        detail: 'Nordic Scania truckers love mounting glowing roof beacons and extra spotlights for snowy winter nights.',
        emoji: '💡',
      },
    ],
  },
  quiz: [
    {
      id: 'scania-q1',
      question: 'What mythological creature sits inside the Scania logo?',
      options: [
        'A Unicorn',
        'A Crowned Griffin (half eagle, half lion)',
        'A Mermaid',
      ],
      correctIndex: 1,
      hint: 'It’s the proud symbol of Skåne in Sweden!',
      explanation:
        'The red Crowned Griffin originally sat on top of a bicycle chainring gear in Scania’s 1900 logo!',
    },
    {
      id: 'scania-q2',
      question: 'Why do heavy Scania trucks have 12 to 14 gears instead of just 5?',
      options: [
        'To multiply huge hill-climbing torque when starting heavy loads, then cruise smoothly on highways',
        'Because truck drivers get bored',
        'To go faster in reverse than forward',
      ],
      correctIndex: 0,
      hint: 'Check out the Gear Ratios Lab: small gear → big gear!',
      explanation:
        'Low crawler gears get 60 tons rolling up steep hills; tall overdrive gears save fuel at highway speed.',
    },
    {
      id: 'scania-q3',
      question: 'What major truck part is completely missing from the Scania AXL Concept?',
      options: ['Wheels', 'The driver’s cab (no windshield or steering wheel!)', 'Cargo bed'],
      correctIndex: 1,
      hint: 'It’s 100% autonomous (self-driving) inside closed mines!',
      explanation:
        'Without a human driver inside, engineers removed the entire cab and replaced it with sensors and radar.',
    },
    {
      id: 'scania-q4',
      question: 'Why are European trucks like Scania flat-nosed ("cab-over") instead of long-nosed like US semis?',
      options: [
        'Europe limits total truck+trailer length, so a shorter cab leaves more room for cargo!',
        'To look like buses',
        'Because long noses melt in Sweden',
      ],
      correctIndex: 0,
      hint: 'Think about fitting through tight old European streets!',
      explanation:
        'Putting the driver right over the engine makes the truck shorter, easier to turn, and carries longer trailers.',
    },
  ],
};
