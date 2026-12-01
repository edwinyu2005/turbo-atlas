import type { BrandSession } from '../../types/brand';

export const volvoBrand: BrandSession = {
  id: 'volvo',
  name: 'Volvo',
  pronunciation: 'VOL-voh ("I Roll" in Latin)',
  country: 'Sweden',
  countryCode: 'SE',
  flagEmoji: '🇸🇪',
  region: 'Europe',
  mapCoords: { x: 52.8, y: 17.5 },
  foundedYear: 1927,
  status: 'active',
  accentPrimary: '#0284c7',
  accentSecondary: '#e2e8f0',
  badgeText: 'Iron Mark',
  superpowerTagline: 'Safety Heroes Who Saved Millions of Lives — Plus 780 HP Mountain Trucks!',
  heroSummary:
    'Built in Gothenburg, Sweden to survive icy moose-filled winters, Volvo invented the modern 3-point seatbelt and gave the patent away FREE to save lives! Today Volvo builds sleek EVs, record-breaking classics, and giant FH16 trucks.',
  soundProfile: 'diesel',
  vehicleTypes: ['Heavy Truck', 'Everyday Icon', 'Legacy Classic', 'Concept Car'],
  powertrains: ['ICE-Diesel', 'EV', 'PHEV'],
  quickStats: [
    { label: 'Founded', value: '1927', emoji: '📅' },
    { label: 'Lives Saved', value: '1M+', unit: 'Seatbelt Gift', emoji: '🛡️' },
    { label: 'P1800 Record', value: '3.2M', unit: 'Miles Driven!', emoji: '🏅' },
    { label: 'FH16 Power', value: '780', unit: 'HP Truck!', emoji: '🚛' },
  ],
  timeline: [
    {
      year: '1927',
      title: 'Born for Swedish Winters',
      description:
        'First Volvo (ÖV 4) rolls out of Gothenburg — named from Latin "Volvo," meaning "I roll!"',
      emoji: '❄️',
    },
    {
      year: '1959',
      title: 'The Greatest Gift in Car History',
      description:
        'Volvo engineer Nils Bohlin invents the 3-point lap-and-shoulder seatbelt. Instead of keeping it secret, Volvo gives the patent away FREE to every car company!',
      emoji: '🦺',
    },
    {
      year: '1966',
      title: 'One P1800 Drives 3.2 Million Miles!',
      description:
        'Teacher Irv Gordon buys a red Volvo P1800S and drives it 3,250,257 miles — equal to driving to the Moon and back almost 7 times!',
      emoji: '🌙',
    },
    {
      year: '2012',
      title: 'Jean-Claude Van Damme Epic Split!',
      description:
        'Volvo’s ultra-precise truck steering holds two huge reversing FH trucks completely steady for the most famous truck stunt ever filmed!',
      emoji: '🤸',
    },
    {
      year: '2024',
      title: 'FH16 780 & EX90 Electric Shield',
      description:
        'Volvo launches Europe’s strongest 780-HP truck engine alongside the laser-LiDAR EX90 electric SUV and autonomous Vera concept!',
      emoji: '⚡',
    },
  ],
  flagships: [
    {
      id: 'volvo-p1800',
      brandId: 'volvo',
      brandName: 'Volvo',
      name: 'P1800S (3.2-Million-Mile Champ)',
      year: '1966',
      tagline: 'Guinness World Record Highest-Mileage Car in History',
      powertrain: 'ICE-Gas',
      tags: ['Legacy Classic', 'Everyday Icon'],
      wikiPageTitle: 'Volvo P1800',
      imageUrl: '',
      imageFallbackType: 'classic',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 115,
        torqueNm: 150,
        topSpeedMph: 110,
        zeroToSixtySec: 10.2,
        weightTons: 1.24,
      },
      kidScaleFact:
        'Holds the Guinness World Record at 3.25 million miles on its original engine — that’s 130 trips all the way around Earth!',
      isClassic: true,
    },
    {
      id: 'volvo-fh16',
      brandId: 'volvo',
      brandName: 'Volvo',
      name: 'FH16 780 Aero',
      year: '2024',
      tagline: '780 HP & 3,800 Nm Heavy-Haul Champion With Air Brakes',
      powertrain: 'ICE-Diesel',
      tags: ['Heavy Truck'],
      wikiPageTitle: 'Volvo FH',
      imageUrl: '',
      imageFallbackType: 'truck',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 780,
        torqueNm: 3800,
        topSpeedMph: 56,
        zeroToSixtySec: 18.5,
        weightTons: 65.0,
      },
      kidScaleFact:
        'One of the strongest highway trucks ever built! Volvo even proved a stock FH16 could pull a 750-ton cargo train of 40 containers!',
    },
    {
      id: 'volvo-ex90',
      brandId: 'volvo',
      brandName: 'Volvo',
      name: 'EX90 Electric Flagship',
      year: '2024',
      tagline: 'Roof-LiDAR Electric Family Fortress',
      powertrain: 'EV',
      tags: ['Everyday Icon', 'Luxury'],
      wikiPageTitle: 'Volvo EX90',
      imageUrl: '',
      imageFallbackType: 'sedan',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 510,
        torqueNm: 910,
        topSpeedMph: 112,
        zeroToSixtySec: 4.7,
        weightTons: 2.9,
      },
      kidScaleFact:
        'Wears a laser LiDAR bump on its roof that can spot a small dark tire lying in the road 820 feet ahead in pitch darkness!',
    },
    {
      id: 'volvo-vera',
      brandId: 'volvo',
      brandName: 'Volvo',
      name: 'Volvo Vera Concept',
      year: 'Concept 2018',
      tagline: 'Flat-Deck Self-Driving Electric Port Tractor',
      powertrain: 'EV',
      tags: ['Concept Car', 'Heavy Truck'],
      wikiPageTitle: 'Volvo Trucks',
      imageUrl: '',
      imageFallbackType: 'concept',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 250,
        torqueNm: 850,
        topSpeedMph: 25,
        zeroToSixtySec: 18.0,
        weightTons: 32.0,
      },
      kidScaleFact:
        'Looks like a sleek giant electric skateboard that slides underneath shipping trailers and moves them silently around ports!',
      isConcept: true,
    },
  ],
  mechanicsLabId: 'air-brakes',
  mechanicsBrandTieIn:
    'Volvo’s giant FH16 haulers use high-pressure Air Brakes and powerful Engine Compression Brakes to descend steep snowy fjords safely!',
  videos: [
    {
      youtubeId: '1xK8mN4vP2w',
      title: 'Volvo FH16 Pulls 750-Ton Train & Air-Brake Mountain Safety',
      caption: 'Watch a Volvo heavy truck haul 40 shipping containers and see why safety comes first!',
      duration: '1:22',
      highlights: [
        'See a single truck pull 750 metric tons from a standstill',
        'Learn how air-brake fail-safes protect downhill haulers',
      ],
    },
  ],
  funFacts: [
    {
      id: 'volvo-ff-1',
      emoji: '🦺',
      front: 'Why didn’t Volvo keep its 1959 seatbelt invention a secret?',
      back: 'Volvo decided saving human lives was more important than money — so they let EVERY rival carmaker copy the 3-point seatbelt for free, saving over 1 million lives!',
    },
    {
      id: 'volvo-ff-2',
      emoji: '🫎',
      front: 'What is the "Moose Test" that Volvo engineers run?!',
      back: 'In Sweden, giant moose suddenly step onto icy roads! Every Volvo must pass sudden swerve-and-recover crash-avoidance tests named after moose.',
    },
    {
      id: 'volvo-ff-3',
      emoji: '🔨',
      front: 'Look at the headlights on modern Volvos — what Norse god weapon are they shaped like?',
      back: 'Thor’s Hammer! That sideways "T" LED shape inside Volvo headlights is officially nicknamed "Thor’s Hammer"!',
    },
    {
      id: 'volvo-ff-4',
      emoji: '👶',
      front: 'Volvo also invented the rear-facing baby car seat!',
      back: 'In 1972, inspired by how astronauts sit backward during rocket launches to protect their necks, Volvo created the first rear-facing child safety seat!',
    },
  ],
  spotterGuide: {
    logoStory:
      'The ancient iron symbol (a circle with an arrow pointing top-right) crossed by a bold diagonal slash across the grille — symbolizing Swedish steel strength!',
    clues: [
      {
        title: 'Diagonal Grille Slash',
        detail: 'Spot that diagonal bar cutting across the front grille? Instant Volvo ID — on BOTH cars and semi-trucks!',
        emoji: '↗️',
      },
      {
        title: 'Thor’s Hammer Headlights',
        detail: 'Look for sideways T-shaped glowing daytime lights on modern Volvo SUVs and sedans.',
        emoji: '🔨',
      },
      {
        title: 'Roof LiDAR Bump',
        detail: 'New electric EX90s look like they wear a little taxi sign on top of the windshield — that’s the safety laser!',
        emoji: '📡',
      },
    ],
  },
  quiz: [
    {
      id: 'volvo-q1',
      question: 'What life-saving invention did Volvo give away FREE to every other carmaker in 1959?',
      options: [
        'Cupholders',
        'The 3-point seatbelt',
        'Pop-up headlights',
      ],
      correctIndex: 1,
      hint: 'You buckle it across your lap and shoulder every time you ride!',
      explanation:
        'Engineer Nils Bohlin’s 3-point seatbelt is estimated to have saved more than 1,000,000 lives worldwide.',
    },
    {
      id: 'volvo-q2',
      question: 'How do a semi-truck’s Spring Air Brakes react if an air hose suddenly snaps?',
      options: [
        'They lock SHUT automatically as a fail-safe!',
        'The truck speeds up',
        'Nothing happens',
      ],
      correctIndex: 0,
      hint: 'Air pressure holds the powerful springs OPEN while driving!',
      explanation:
        'Losing air pressure lets heavy steel springs clamp the brakes shut immediately — keeping runaway trailers safe.',
    },
    {
      id: 'volvo-q3',
      question: 'How many miles did Irv Gordon’s famous classic Volvo P1800S drive?',
      options: [
        '50,000 miles',
        'Over 3.2 MILLION miles (world record!)',
        '100 miles',
      ],
      correctIndex: 1,
      hint: 'Nearly 7 round-trips to the Moon!',
      explanation:
        'Built like a tank and carefully maintained, Irv’s red 1966 P1800S holds the Guinness mileage record.',
    },
    {
      id: 'volvo-q4',
      question: 'What Norse mythology nickname do Volvo’s T-shaped headlights have?',
      options: ['Loki’s Hat', 'Thor’s Hammer', 'Odin’s Boat'],
      correctIndex: 1,
      hint: 'A mighty glowing hammer!',
      explanation:
        'Volvo’s signature LED daytime running lights are shaped like Mjölnir — Thor’s Hammer.',
    },
  ],
};
