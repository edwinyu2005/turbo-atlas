import type { BrandSession } from '../../types/brand';

export const pontiacBrand: BrandSession = {
  id: 'pontiac',
  name: 'Pontiac',
  pronunciation: 'PON-tee-ak',
  country: 'USA',
  countryCode: 'US',
  flagEmoji: '🇺🇸',
  region: 'North America',
  mapCoords: { x: 25.8, y: 31.8 },
  foundedYear: 1926,
  defunctYear: 2010,
  status: 'disappeared',
  accentPrimary: '#e11d48',
  accentSecondary: '#f59e0b',
  badgeText: 'Red Arrowhead (1926–2010)',
  superpowerTagline: 'Disappeared Legend! The Creators of the First Muscle Car & Movie Icons',
  heroSummary:
    'Even though Pontiac shut down in 2010, its cars are still superstars at every car show! Pontiac invented the American Muscle Car with the 1964 GTO, starred in Knight Rider & Smokey and the Bandit, and dreamed up wild concept cars.',
  soundProfile: 'muscle',
  vehicleTypes: ['Muscle Car', 'Legacy Classic', 'Concept Car'],
  powertrains: ['ICE-Gas'],
  quickStats: [
    { label: 'Active Era', value: '1926–2010', unit: '84 Years', emoji: '⏳' },
    { label: 'Status', value: 'Retired', unit: 'Time Capsule', emoji: '🏛️' },
    { label: 'Famous First', value: '1964 GTO', unit: 'Muscle Car!', emoji: '💪' },
    { label: 'TV Star', value: 'KITT', unit: 'Talking Car!', emoji: '📺' },
  ],
  timeline: [
    {
      year: '1926',
      title: 'Born in Pontiac, Michigan',
      description:
        'Launched by General Motors as a speedy companion to Oakland — and quickly outsold Oakland completely!',
      emoji: '🏁',
    },
    {
      year: '1964',
      title: 'The GTO Invents the Muscle Car',
      description:
        'Engineers sneak a huge 6.4-liter V8 into a mid-size coupe. It’s fast, loud, affordable — and sparks the Muscle Car era!',
      emoji: '💪',
    },
    {
      year: '1977–1982',
      title: 'Firebird Trans Am & Talking KITT!',
      description:
        'With a giant Firebird "Screaming Chicken" on the hood, the Trans Am becomes a movie legend — and a black 1982 Trans Am stars as KITT in Knight Rider!',
      emoji: '🦅',
    },
    {
      year: '1988',
      title: 'Banshee IV Concept Wows Auto Shows',
      description:
        'A sleek red wedge concept with heads-up windshield displays and spaceship looks that inspired Pontiacs of the 1990s.',
      emoji: '🛸',
    },
    {
      year: '2010',
      title: 'Final Pontiac Rolls Off the Line',
      description:
        'After the 2008 financial crisis, GM retires Pontiac alongside Saturn and Hummer to focus on fewer brands — locking Pontiac into automotive history!',
      emoji: '🕰️',
    },
  ],
  disappearedStory: {
    headline: 'Why Do Famous Car Brands Sometimes Disappear?',
    reasons: [
      'Big parent companies (like GM) sometimes shrink from 8 brands down to 4 during tough economic times to focus money on their best-sellers.',
      'Even when factories stop building new badges, millions of classic Pontiacs, Saabs, DeLoreans, and Oldsmobiles stay loved on the road!',
      'Sometimes a disappeared brand’s best engineering lives on inside sister brands (like Chevrolet Camaro sharing Firebird DNA).',
    ],
    legacyToday:
      'Over 25 famous car brands in our World Atlas — including Pontiac, Saab, DeLorean, Oldsmobile, Holden, and Studebaker — are retired Time Capsule legends!',
  },
  flagships: [
    {
      id: 'pontiac-gto',
      brandId: 'pontiac',
      brandName: 'Pontiac',
      name: 'Pontiac GTO (The Judge)',
      year: '1969',
      tagline: 'The Original American Muscle Car Legend',
      powertrain: 'ICE-Gas',
      tags: ['Muscle Car', 'Legacy Classic'],
      wikiPageTitle: 'Pontiac GTO',
      imageUrl: '',
      imageFallbackType: 'classic',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 370,
        torqueNm: 603,
        topSpeedMph: 125,
        zeroToSixtySec: 5.5,
        weightTons: 1.75,
      },
      kidScaleFact:
        'Its hood even had an outside tachometer gauge mounted right in front of the windshield so the driver could see engine RPM without looking down!',
      isClassic: true,
    },
    {
      id: 'pontiac-trans-am',
      brandId: 'pontiac',
      brandName: 'Pontiac',
      name: 'Firebird Trans Am',
      year: '1977 / 1982',
      tagline: 'Giant Hood Phoenix & Famous Knight Rider Star!',
      powertrain: 'ICE-Gas',
      tags: ['Muscle Car', 'Legacy Classic'],
      wikiPageTitle: 'Pontiac Firebird',
      imageUrl: '',
      imageFallbackType: 'supercar',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 220,
        torqueNm: 434,
        topSpeedMph: 124,
        zeroToSixtySec: 6.7,
        weightTons: 1.72,
      },
      kidScaleFact:
        'Look at the hood shaker scoop: it bolted straight onto the V8 engine, so it physically shook left and right when you revved the gas!',
      isClassic: true,
    },
    {
      id: 'pontiac-fiero',
      brandId: 'pontiac',
      brandName: 'Pontiac',
      name: 'Fiero GT',
      year: '1988',
      tagline: 'America’s Mid-Engine Pop-Up Headlight Sports Car',
      powertrain: 'ICE-Gas',
      tags: ['Legacy Classic', 'Everyday Icon'],
      wikiPageTitle: 'Pontiac Fiero',
      imageUrl: '',
      imageFallbackType: 'classic',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 135,
        torqueNm: 224,
        topSpeedMph: 125,
        zeroToSixtySec: 7.5,
        weightTons: 1.38,
      },
      kidScaleFact:
        'Its entire outer body was made of dent-proof plastic panels bolted onto a steel skeleton — and it even had speakers built into the headrests!',
      isClassic: true,
    },
    {
      id: 'pontiac-banshee',
      brandId: 'pontiac',
      brandName: 'Pontiac',
      name: 'Banshee IV Concept',
      year: 'Concept 1988',
      tagline: 'Jet-Fighter Glass Canopy Concept With Windshield Display',
      powertrain: 'ICE-Gas',
      tags: ['Concept Car', 'Muscle Car'],
      wikiPageTitle: 'Pontiac Banshee',
      imageUrl: '',
      imageFallbackType: 'concept',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 230,
        torqueNm: 380,
        topSpeedMph: 145,
        zeroToSixtySec: 6.2,
        weightTons: 1.48,
      },
      kidScaleFact:
        'Looked so futuristic in 1988 that it had a steering wheel packed with 20+ buttons and projected speed numbers straight onto the windshield!',
      isConcept: true,
    },
  ],
  mechanicsLabId: 'four-stroke',
  mechanicsBrandTieIn:
    'Pontiac’s 4-stroke V8 muscle engines packed huge displacement cylinders — producing massive low-down rumble and rear-tire smoke!',
  videos: [
    {
      youtubeId: 'g7K2mP5nL8s',
      title: 'Why Pontiac Disappeared — Plus GTO & Firebird Muscle Legends',
      caption: 'Explore the rise and retirement of Pontiac, from 1964 muscle cars to futuristic Banshee concepts!',
      duration: '1:25',
      highlights: [
        'See the Shaker hood scoop wiggle on a V8 Firebird',
        'Understand why GM retired Pontiac in 2010',
      ],
    },
  ],
  funFacts: [
    {
      id: 'pontiac-ff-1',
      emoji: '📺',
      front: 'Which TV car could talk, drive itself, and leap over trucks using Turbo Boost?',
      back: 'KITT from Knight Rider! KITT was actually a customized 1982 Pontiac Firebird Trans Am with a glowing red scanner bar in the nose!',
    },
    {
      id: 'pontiac-ff-2',
      emoji: '🕵️',
      front: 'How did engineers sneak the 1964 Pontiac GTO past company rules?!',
      back: 'GM banned big engines in mid-size cars — so clever Pontiac engineers listed the huge V8 as an "option package" instead of a separate car model!',
    },
    {
      id: 'pontiac-ff-3',
      emoji: '💨',
      front: 'Wait — Pontiac once built a car with a SEE-THROUGH plastic body?!',
      back: 'True! At the 1939 World’s Fair, Pontiac unveiled the "Ghost Car" made of clear Plexiglas so crowds could watch every moving gear and piston inside!',
    },
    {
      id: 'pontiac-ff-4',
      emoji: '⏳',
      front: 'Are there other famous disappeared car brands?',
      back: 'Dozens! Saab ("Born From Jets"), DeLorean (Back to the Future!), Oldsmobile, Studebaker, Plymouth, and Australia’s Holden all retired — check them out in our Time Capsule Atlas!',
    },
  ],
  spotterGuide: {
    logoStory:
      'A sleek crimson Arrowhead dart with a silver four-point star inside — plus split twin-kidney grilles on almost every model!',
    clues: [
      {
        title: 'Split Twin Grilles',
        detail: 'From the 1950s to 2010, Pontiac split its front nose into two side-by-side grilles!',
        emoji: '👃',
      },
      {
        title: 'Hood-Mounted Gauge',
        detail: 'Spot a little round dial sitting outside on the hood of an old GTO? That’s the famous hood tachometer!',
        emoji: '⏱️',
      },
      {
        title: 'Giant Hood Firebird',
        detail: '1970s Trans Ams wear a huge golden eagle/phoenix decal stretching across the entire hood.',
        emoji: '🦅',
      },
    ],
  },
  quiz: [
    {
      id: 'pontiac-q1',
      question: 'Why does Pontiac have "1926–2010" on its badge?',
      options: [
        'It only sells cars on Mars now',
        'It is a retired ("disappeared") brand that GM shut down in 2010 after 84 years',
        'It only makes motorcycles now',
      ],
      correctIndex: 1,
      hint: 'Check its Time Capsule status!',
      explanation:
        'During the 2008–2010 financial crisis, GM retired Pontiac, Saturn, and Hummer — though classics remain loved worldwide!',
    },
    {
      id: 'pontiac-q2',
      question: 'Which 1964 Pontiac kicked off the American Muscle Car era?',
      options: ['Prius', 'Pontiac GTO', 'Unimog'],
      correctIndex: 1,
      hint: 'Named after three letters borrowed from racing — GTO!',
      explanation:
        'Putting a giant V8 inside a lighter mid-size coupe created the blueprint for every muscle car that followed.',
    },
    {
      id: 'pontiac-q3',
      question: 'What did Pontiac build for the 1939 World’s Fair called the "Ghost Car"?',
      options: [
        'A car with a see-through clear Plexiglas body showing all the parts inside',
        'A white painted wagon',
        'An invisible bicycle',
      ],
      correctIndex: 0,
      hint: 'Like an X-ray of a car!',
      explanation:
        'The clear-bodied 1939 Pontiac Deluxe Six let visitors inspect the entire chassis and engine at work.',
    },
    {
      id: 'pontiac-q4',
      question: 'In a 4-Stroke Engine, which stroke is the ONLY one that creates pushing power?',
      options: [
        'Intake stroke',
        'Power (Combustion) stroke when the spark ignites fuel!',
        'Exhaust stroke',
      ],
      correctIndex: 1,
      hint: 'Suck, Squeeze, BANG, Blow!',
      explanation:
        'The spark plug ignites compressed air and fuel on the Power stroke, blasting the piston down to spin the crankshaft.',
    },
  ],
};
