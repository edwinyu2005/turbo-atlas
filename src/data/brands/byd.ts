import type { BrandSession } from '../../types/brand';

export const bydBrand: BrandSession = {
  id: 'byd',
  name: 'BYD',
  pronunciation: 'bee-why-dee ("Build Your Dreams")',
  country: 'China',
  countryCode: 'CN',
  flagEmoji: '🇨🇳',
  region: 'Asia',
  mapCoords: { x: 76.5, y: 40.5 },
  foundedYear: 1995,
  status: 'active',
  accentPrimary: '#0ea5e9',
  accentSecondary: '#22d3ee',
  badgeText: 'Build Your Dreams',
  superpowerTagline: 'From Phone Batteries to Dancing Supercars & Electric City Buses!',
  heroSummary:
    'Started in Shenzhen, China making tiny mobile-phone batteries, BYD became the world’s largest Electric & Plug-In Hybrid vehicle builder — making everything from quiet K9 city buses to the jumping, floating Yangwang U9 supercar!',
  soundProfile: 'ev',
  vehicleTypes: ['Everyday Icon', 'Hypercar', 'Electric Bus', 'Concept Car'],
  powertrains: ['EV', 'PHEV'],
  quickStats: [
    { label: 'Founded', value: '1995', emoji: '📅' },
    { label: 'Started With', value: 'Batteries', emoji: '🔋' },
    { label: 'U9 Power', value: '1,287', unit: 'HP EV!', emoji: '⚡' },
    { label: 'Cool Trick', value: 'Jumps!', unit: 'Active Susp.', emoji: '🦘' },
  ],
  timeline: [
    {
      year: '1995',
      title: 'Phone Battery Lab With 20 People',
      description:
        'Chemist Wang Chuanfu starts BYD in Shenzhen making rechargeable batteries for cell phones!',
      emoji: '🔋',
    },
    {
      year: '2008',
      title: 'F3DM: Early Plug-In Hybrid',
      description:
        'BYD launches one of the world’s earliest mass-produced plug-in hybrid cars years ahead of most rivals.',
      emoji: '🔌',
    },
    {
      year: '2010',
      title: 'K9 Electric Bus Fleet',
      description:
        'BYD sends giant zero-emission electric buses to cities across Asia, Europe, and the USA!',
      emoji: '🚌',
    },
    {
      year: '2020',
      title: 'Nail-Proof "Blade Battery"',
      description:
        'BYD invents a super-flat battery pack shaped like sword blades that passes extreme nail-puncture safety tests without catching fire!',
      emoji: '🛡️',
    },
    {
      year: '2024',
      title: 'Yangwang U9 & Super 9 Concept',
      description:
        'A 1,287-HP quad-motor electric supercar that can jump over potholes, drive on 3 wheels, and spin 360° in place like a tank!',
      emoji: '🦘',
    },
  ],
  flagships: [
    {
      id: 'byd-f3dm',
      brandId: 'byd',
      brandName: 'BYD',
      name: 'F3DM (Early PHEV Pioneer)',
      year: '2008',
      tagline: 'One of the World’s First Mass-Market Plug-In Hybrids',
      powertrain: 'PHEV',
      tags: ['Legacy Classic', 'Everyday Icon'],
      wikiPageTitle: 'BYD F3DM',
      imageUrl: '',
      imageFallbackType: 'classic',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 168,
        torqueNm: 400,
        topSpeedMph: 99,
        zeroToSixtySec: 10.5,
        weightTons: 1.56,
      },
      kidScaleFact:
        'Launched two years before most global automakers sold a plug-in hybrid — proving a battery company could build real cars!',
      isClassic: true,
    },
    {
      id: 'byd-k9',
      brandId: 'byd',
      brandName: 'BYD',
      name: 'K9 Electric Transit Bus',
      year: '2011–Present',
      tagline: 'Whisper-Quiet Giant Carrying 70+ Riders With Zero Smoke',
      powertrain: 'EV',
      tags: ['Electric Bus', 'Heavy Truck'],
      wikiPageTitle: 'BYD K9',
      imageUrl: '',
      imageFallbackType: 'bus',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 402,
        torqueNm: 1100,
        topSpeedMph: 60,
        zeroToSixtySec: 25.0,
        weightTons: 19.5,
      },
      kidScaleFact:
        'Has massive 324 kWh batteries — about 500 times bigger than a tablet battery — and silently cruises London, Los Angeles, and Shenzhen!',
    },
    {
      id: 'byd-yangwang-u9',
      brandId: 'byd',
      brandName: 'BYD',
      name: 'Yangwang U9',
      year: '2024',
      tagline: '4-Motor EV Supercar That Can Dance, Jump & Tank-Turn!',
      powertrain: 'EV',
      tags: ['Hypercar', 'Supercar'],
      wikiPageTitle: 'Yangwang U9',
      imageUrl: '',
      imageFallbackType: 'supercar',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 1287,
        torqueNm: 1680,
        topSpeedMph: 243,
        zeroToSixtySec: 2.3,
        weightTons: 2.47,
      },
      kidScaleFact:
        'Because each wheel has its own electric motor and hydraulic suspension, it can hop all 4 tires off the ground at once to jump over spikes!',
    },
    {
      id: 'byd-super-9',
      brandId: 'byd',
      brandName: 'BYD',
      name: 'Fangchengbao Super 9',
      year: 'Concept 2024',
      tagline: 'Open-Roof Speedster Concept With Spaceship Steering Yoke',
      powertrain: 'EV',
      tags: ['Concept Car', 'Supercar'],
      wikiPageTitle: 'BYD Auto',
      imageUrl: '',
      imageFallbackType: 'concept',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 950,
        torqueNm: 1100,
        topSpeedMph: 215,
        zeroToSixtySec: 2.4,
        weightTons: 1.85,
      },
      kidScaleFact:
        'Has TWO separate open cockpits without a windshield, twin rear wing blades, and butterfly doors straight out of a racing anime!',
      isConcept: true,
    },
  ],
  mechanicsLabId: 'electric-ev',
  mechanicsBrandTieIn:
    'BYD’s quad-motor EV architecture puts one instant-torque electric motor at EACH wheel — letting cars spin 360° in place and recover braking energy!',
  videos: [
    {
      youtubeId: 'tJ7h9e8P4xM',
      title: 'Watch the Electric Yangwang U9 Jump & Tank-Turn + Blade Battery',
      caption: 'See how 4 independent electric motors and active suspension do impossible stunts!',
      duration: '1:20',
      highlights: [
        'Watch a supercar jump clear over road obstacles',
        'See how instant EV torque launches faster than gas',
      ],
    },
  ],
  funFacts: [
    {
      id: 'byd-ff-1',
      emoji: '🦘',
      front: 'Wait — can a car REALLY jump in the air without a ramp?!',
      back: 'YES! The BYD Yangwang U9’s DiSus-X hydraulic suspension shoots down so hard it hops all 4 wheels completely off the pavement while speeding down a track!',
    },
    {
      id: 'byd-ff-2',
      emoji: '🌊',
      front: 'Another BYD (the Yangwang U8) can even FLOAT on water?!',
      back: 'True! If a flood hits, the Yangwang U8 SUV seals its cabin, turns off its engine, and spins its 4 wheels like boat propellers to float and steer for 30 minutes!',
    },
    {
      id: 'byd-ff-3',
      emoji: '🔄',
      front: 'What is a "Tank Turn" in an EV?',
      back: 'With 4 separate electric motors, the left tires spin forward while the right tires spin backward — making the vehicle spin like a helicopter rotor on one spot!',
    },
    {
      id: 'byd-ff-4',
      emoji: '🐬',
      front: 'Why are some BYD cars named Dolphin, Seal, and Seagull?',
      back: 'BYD’s "Ocean Series" names eco-friendly EVs after sea animals — and even hides wave shapes inside the door handles and dashboards!',
    },
  ],
  spotterGuide: {
    logoStory:
      'Sleek silver letters B-Y-D (standing for "Build Your Dreams") — or ocean-wave emblems on their Seal and Dolphin models.',
    clues: [
      {
        title: 'Spinning Center Tablet',
        detail: 'Peek inside a parked BYD: the dashboard screen can rotate sideways between portrait and landscape at the tap of a button!',
        emoji: '📱',
      },
      {
        title: 'Quiet Green City Buses',
        detail: 'In dozens of world cities, check the front of quiet electric buses for the BYD badge.',
        emoji: '🚌',
      },
      {
        title: 'Dragon-Face Light Bar',
        detail: 'BYD’s Dynasty models (like Han & Tang) feature chrome trim inspired by dragon whiskers!',
        emoji: '🐉',
      },
    ],
  },
  quiz: [
    {
      id: 'byd-q1',
      question: 'What did BYD make BEFORE it started building cars and buses?',
      options: [
        'Cell-phone rechargeable batteries',
        'Pizza boxes',
        'Airplane wings',
      ],
      correctIndex: 0,
      hint: 'That’s why BYD is so good at EV battery tech today!',
      explanation:
        'Founded in 1995 as a battery maker, BYD used its battery superpowers to leap into electric vehicles.',
    },
    {
      id: 'byd-q2',
      question: 'How can the Yangwang U9 EV do a 360-degree "Tank Turn" on one spot?',
      options: [
        'It lifts itself up with a giant crane',
        'It has 4 separate electric motors so left and right wheels can spin in opposite directions!',
        'It uses giant fans on the roof',
      ],
      correctIndex: 1,
      hint: 'One motor per wheel gives total control!',
      explanation:
        'Independent wheel motors let one side push forward while the other pulls backward.',
    },
    {
      id: 'byd-q3',
      question: 'Why does an electric motor launch so fast right from 0 mph?',
      options: [
        'It makes 100% instant magnetic torque at 0 RPM without needing to shift gears first',
        'It burns rocket fuel',
        'It weighs 50 pounds',
      ],
      correctIndex: 0,
      hint: 'Check out the Electric EV Lab!',
      explanation:
        'Unlike gas engines that have to rev up, magnetic fields deliver full twisting force immediately.',
    },
    {
      id: 'byd-q4',
      question: 'What happens during Regenerative Braking in a BYD EV or Bus?',
      options: [
        'The tires fall off',
        'The electric motor reverses to slow the vehicle and charge the battery back up',
        'Water sprays out the exhaust',
      ],
      correctIndex: 1,
      hint: 'It’s like turning the motor into a bike dynamo!',
      explanation:
        'Regen braking captures rolling energy and puts electricity right back into the battery.',
    },
  ],
};
