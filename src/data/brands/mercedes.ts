import type { BrandSession } from '../../types/brand';

export const mercedesBrand: BrandSession = {
  id: 'mercedes',
  name: 'Mercedes-Benz',
  pronunciation: 'mer-SAY-deez BENZ',
  country: 'Germany',
  countryCode: 'DE',
  flagEmoji: '🇩🇪',
  region: 'Europe',
  mapCoords: { x: 51.0, y: 26.5 },
  foundedYear: 1886,
  status: 'active',
  accentPrimary: '#94a3b8',
  accentSecondary: '#38bdf8',
  badgeText: 'Three-Pointed Star',
  superpowerTagline: 'Inventors of the Very First Car Ever — Plus Unimog Mountain Beasts!',
  heroSummary:
    'Karl Benz built the world’s first gasoline car in 1886! Since then, Mercedes-Benz has built Gullwing racers, indestructible Unimog 4x4 mountain trucks, giant Actros semis, and glowing crab-walking concept cars.',
  soundProfile: 'v8',
  vehicleTypes: [
    'Legacy Classic',
    'Off-Road 4x4',
    'Heavy Truck',
    'Concept Car',
  ],
  powertrains: ['ICE-Gas', 'ICE-Diesel', 'EV'],
  quickStats: [
    { label: 'First Car Ever', value: '1886', emoji: '🏛️' },
    { label: 'Top Speed (1st)', value: '10', unit: 'mph!', emoji: '🐢' },
    { label: 'Unimog Climb', value: '45°', unit: 'Steep Slope', emoji: '⛰️' },
    { label: 'Star Points', value: '3', unit: 'Land Sea Air', emoji: '⭐' },
  ],
  timeline: [
    {
      year: '1886',
      title: 'The Birth Certificate of the Automobile',
      description:
        'Karl Benz patents the 3-wheeled Patent-Motorwagen — officially the first gasoline car ever made!',
      emoji: '🛞',
    },
    {
      year: '1888',
      title: 'Bertha Benz’s Secret Road Trip',
      description:
        'Karl’s wife Bertha sneaks the car out for a 66-mile trip with her two sons — buying fuel at a pharmacy and inventing brake pads on the way!',
      emoji: '🦸‍♀️',
    },
    {
      year: '1951',
      title: 'Unimog — The Swiss Army Knife Truck',
      description:
        'Short for "Universal Motor Machine," the Unimog can plow snow, climb volcanoes, and even drive on train tracks!',
      emoji: '🚜',
    },
    {
      year: '1954',
      title: '300 SL Gullwing Doors',
      description:
        'Because its race frame had high door sills, engineers swung the doors UP like seagull wings!',
      emoji: '🕊️',
    },
    {
      year: '2020',
      title: 'Vision AVTR Crab-Walking Concept',
      description:
        'Inspired by the movie Avatar, this glowing concept car has spherical wheels that drive sideways like a crab and 33 moving bionic flaps!',
      emoji: '🛸',
    },
  ],
  flagships: [
    {
      id: 'mercedes-motorwagen',
      brandId: 'mercedes',
      brandName: 'Mercedes-Benz',
      name: 'Benz Patent-Motorwagen',
      year: '1886',
      tagline: 'The Grandparent of Every Gas Car on Earth',
      powertrain: 'ICE-Gas',
      tags: ['Legacy Classic'],
      wikiPageTitle: 'Benz Patent-Motorwagen',
      imageUrl: '',
      imageFallbackType: 'classic',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 1,
        torqueNm: 10,
        topSpeedMph: 10,
        zeroToSixtySec: 99.9,
        weightTons: 0.29,
      },
      kidScaleFact:
        'Made less than 1 horsepower (literally 0.75 HP)! You could run faster than its top speed of 10 mph, yet it changed human history forever.',
      isClassic: true,
    },
    {
      id: 'mercedes-unimog',
      brandId: 'mercedes',
      brandName: 'Mercedes-Benz',
      name: 'Unimog U 5023',
      year: '1951–Present',
      tagline: 'Portal-Axle Mountain & Volcano Explorer',
      powertrain: 'ICE-Diesel',
      tags: ['Off-Road 4x4', 'Heavy Truck'],
      wikiPageTitle: 'Unimog',
      imageUrl: '',
      imageFallbackType: 'offroad',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 231,
        torqueNm: 900,
        topSpeedMph: 56,
        zeroToSixtySec: 18.0,
        weightTons: 14.5,
      },
      kidScaleFact:
        'A Unimog climbed 21,962 feet up the world’s highest volcano in Chile — higher than Mount Kilimanjaro!',
    },
    {
      id: 'mercedes-actros',
      brandId: 'mercedes',
      brandName: 'Mercedes-Benz',
      name: 'Actros & eActros 600',
      year: '2024',
      tagline: 'MirrorCam Highway Heavy Hauler (Diesel & Electric!)',
      powertrain: 'EV',
      tags: ['Heavy Truck'],
      wikiPageTitle: 'Mercedes-Benz Actros',
      imageUrl: '',
      imageFallbackType: 'truck',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 625,
        torqueNm: 3000,
        topSpeedMph: 56,
        zeroToSixtySec: 22.0,
        weightTons: 44.0,
      },
      kidScaleFact:
        'Replaces giant side mirrors with sleek HD cameras and carries 600 kWh of batteries — enough to power a family home for 2 months!',
    },
    {
      id: 'mercedes-vision-avtr',
      brandId: 'mercedes',
      brandName: 'Mercedes-Benz',
      name: 'Vision AVTR',
      year: 'Concept 2020',
      tagline: 'Crab-Walking, Heartbeat-Sensing Sci-Fi Concept',
      powertrain: 'EV',
      tags: ['Concept Car'],
      wikiPageTitle: 'Mercedes-Benz Vision AVTR',
      imageUrl: '',
      imageFallbackType: 'concept',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 470,
        torqueNm: 700,
        topSpeedMph: 155,
        zeroToSixtySec: 4.0,
        weightTons: 1.9,
      },
      kidScaleFact:
        'Has NO steering wheel! You rest your hand on a glowing joystick pod that reads your pulse and steers sideways like a crab!',
      isConcept: true,
    },
  ],
  mechanicsLabId: 'four-by-four',
  mechanicsBrandTieIn:
    'The Mercedes-Benz Unimog uses 4-Low crawler gears, locking differentials, and high Portal Axles to step right over 1.2-meter deep water and boulders!',
  videos: [
    {
      youtubeId: 'S6v_g4cK89s',
      title: 'Mercedes Unimog Extreme Climbing & Vision AVTR Concept',
      caption: 'Watch the Unimog flex over boulders and see the futuristic Vision AVTR drive sideways!',
      duration: '1:20',
      highlights: [
        'Portal axles lifting the belly way above rocks',
        '33 bionic scales moving on the Vision AVTR roof',
      ],
    },
  ],
  funFacts: [
    {
      id: 'merc-ff-1',
      emoji: '⭐',
      front: 'What do the 3 points of the Mercedes-Benz star stand for?',
      back: 'Land, Sea, and Air! Gottlieb Daimler wanted his engines to power vehicles rolling on roads, sailing across oceans, and flying in the sky.',
    },
    {
      id: 'merc-ff-2',
      emoji: '👧',
      front: 'Who was "Mercedes" named after?',
      back: 'An 11-year-old girl named Mercédès Jellinek! Her dad ordered 36 race cars in 1900 on one condition: they had to be named after his daughter.',
    },
    {
      id: 'merc-ff-3',
      emoji: '💊',
      front: 'Where did the first road-tripper buy gasoline in 1888?',
      back: 'At a pharmacy (drugstore)! Gas stations didn’t exist yet, so Bertha Benz bought cleaning fluid called ligroin in glass bottles!',
    },
    {
      id: 'merc-ff-4',
      emoji: '🔥',
      front: 'How did Bertha Benz invent brake pads?',
      back: 'Her wooden brakes wore down on steep hills, so she asked a shoemaker to nail thick leather onto the brake blocks — creating the first brake linings!',
    },
  ],
  spotterGuide: {
    logoStory:
      'The silver Three-Pointed Star inside a chrome ring — either standing upright on the hood or big and bold in the center of the grille.',
    clues: [
      {
        title: 'Square Boxy G-Wagen / Unimog',
        detail: 'Look for exposed door hinges, flat glass, and giant ground clearance on Mercedes off-roaders.',
        emoji: '📦',
      },
      {
        title: 'Big Star Truck Grilles',
        detail: 'In Europe and Asia, look for giant cab-over Actros trucks wearing the biggest star emblem on the highway!',
        emoji: '🚚',
      },
      {
        title: 'Seat-Shaped Door Switches',
        detail: 'Peek inside a Mercedes window and you’ll see little seat-shaped buttons right on the door panel.',
        emoji: '💺',
      },
    ],
  },
  quiz: [
    {
      id: 'merc-q1',
      question: 'What was special about the 1886 Benz Patent-Motorwagen?',
      options: [
        'It was the fastest jet car ever',
        'It was the very first gasoline-powered car in history',
        'It drove underwater',
      ],
      correctIndex: 1,
      hint: 'Its top speed was only 10 mph, yet every car followed it!',
      explanation:
        'Karl Benz built it with 3 spoked wheels and a tiny 0.75-HP engine, starting the entire automotive age.',
    },
    {
      id: 'merc-q2',
      question: 'What do the 3 points of the Mercedes star represent?',
      options: [
        'Breakfast, Lunch, Dinner',
        'Land, Sea, and Air',
        'Red, Yellow, Blue',
      ],
      correctIndex: 1,
      hint: 'Cars, boats, and airplanes!',
      explanation:
        'Daimler built engines for land vehicles, ships, and aircraft — symbolized by the 3-pointed star.',
    },
    {
      id: 'merc-q3',
      question: 'Why can the Mercedes-Benz Unimog climb over such giant boulders?',
      options: [
        'It has rocket boosters under the bumper',
        'It uses high Portal Axles, 4-Low gears, and Diff Locks',
        'It shrinks its tires',
      ],
      correctIndex: 1,
      hint: 'Check out the 4x4 Lab!',
      explanation:
        'Portal axles lift the truck’s belly high above rocks while locking diffs send traction to every wheel.',
    },
    {
      id: 'merc-q4',
      question: 'How do you steer the futuristic Vision AVTR concept car?',
      options: [
        'With a glowing hand-pod joystick — no steering wheel!',
        'By whistling at the windshield',
        'With bicycle handlebars',
      ],
      correctIndex: 0,
      hint: 'It reads your heartbeat and lets the car crab-walk sideways!',
      explanation:
        'The Vision AVTR replaces the traditional steering wheel with a biometric center console controller.',
    },
  ],
};
