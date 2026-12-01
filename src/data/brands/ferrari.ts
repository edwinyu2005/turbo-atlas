import type { BrandSession } from '../../types/brand';

export const ferrariBrand: BrandSession = {
  id: 'ferrari',
  name: 'Ferrari',
  pronunciation: 'feh-RAH-ree',
  country: 'Italy',
  countryCode: 'IT',
  flagEmoji: '🇮🇹',
  region: 'Europe',
  mapCoords: { x: 52.5, y: 31.5 },
  foundedYear: 1947,
  status: 'active',
  accentPrimary: '#dc2626',
  accentSecondary: '#facc15',
  badgeText: 'Prancing Horse',
  superpowerTagline: 'Masters of Racing Speed, Wind-Sculpted Aero & Screaming V12s',
  heroSummary:
    'Born in Maranello, Italy, Ferrari is the most famous Formula 1 racing team in history — turning track secrets into red road rockets, hybrid hypercars, and wild spaceship concepts!',
  soundProfile: 'v12',
  vehicleTypes: ['Supercar', 'Hypercar', 'Legacy Classic', 'Concept Car'],
  powertrains: ['ICE-Gas', 'PHEV'],
  quickStats: [
    { label: 'Founded', value: '1947', emoji: '📅' },
    { label: 'F1 World Titles', value: '16', unit: 'Constructors', emoji: '🏆' },
    { label: 'Top Redline', value: '9,500', unit: 'RPM', emoji: '🔥' },
    { label: 'Secret Weapon', value: 'Aero', unit: 'Wind Tunnel', emoji: '🌬️' },
  ],
  timeline: [
    {
      year: '1929',
      title: 'Scuderia Ferrari Racing Team',
      description:
        'Enzo Ferrari starts a racing team in Modena, Italy before building his own cars.',
      emoji: '🏁',
    },
    {
      year: '1947',
      title: 'The Very First Ferrari (125 S)',
      description:
        'Ferrari rolls out the 125 S with a tiny 1.5-liter V12 engine — and wins its second race ever!',
      emoji: '🐎',
    },
    {
      year: '1962',
      title: '250 GTO Legend',
      description:
        'The sleek 250 GTO dominates world racing and later becomes one of the most valuable collector cars on Earth.',
      emoji: '🕰️',
    },
    {
      year: '1987',
      title: 'The F40 Breaks 200 mph',
      description:
        'Built for Ferrari’s 40th birthday with Kevlar and carbon fiber, the twin-turbo F40 becomes the first street car to pass 200 mph!',
      emoji: '🚀',
    },
    {
      year: '2019',
      title: 'SF90 Goes Plug-In Hybrid!',
      description:
        'Ferrari pairs a twin-turbo V8 with THREE electric motors for nearly 1,000 HP and silent electric city driving!',
      emoji: '⚡',
    },
  ],
  flagships: [
    {
      id: 'ferrari-250-gto',
      brandId: 'ferrari',
      brandName: 'Ferrari',
      name: '250 GTO',
      year: '1962',
      tagline: 'The Crown Jewel Legacy Classic of Racing History',
      powertrain: 'ICE-Gas',
      tags: ['Legacy Classic', 'Supercar'],
      wikiPageTitle: 'Ferrari 250 GTO',
      imageUrl: '',
      imageFallbackType: 'classic',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 300,
        torqueNm: 294,
        topSpeedMph: 174,
        zeroToSixtySec: 5.4,
        weightTons: 0.97,
      },
      kidScaleFact:
        'Only 36 were ever hand-built! It weighs less than a small city hatchback yet hit 174 mph in 1962.',
      isClassic: true,
    },
    {
      id: 'ferrari-f40',
      brandId: 'ferrari',
      brandName: 'Ferrari',
      name: 'F40',
      year: '1987',
      tagline: 'Raw Twin-Turbo 201 mph Poster Legend',
      powertrain: 'ICE-Gas',
      tags: ['Supercar', 'Legacy Classic'],
      wikiPageTitle: 'Ferrari F40',
      imageUrl: '',
      imageFallbackType: 'supercar',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 471,
        torqueNm: 577,
        topSpeedMph: 201,
        zeroToSixtySec: 3.8,
        weightTons: 1.25,
      },
      kidScaleFact:
        'To save weight, the F40 had string pull-cords instead of door handles and sliding plastic windows!',
      isClassic: true,
    },
    {
      id: 'ferrari-sf90',
      brandId: 'ferrari',
      brandName: 'Ferrari',
      name: 'SF90 Stradale',
      year: '2020',
      tagline: '986 HP Plug-In Hybrid Rocket With 4 Motors',
      powertrain: 'PHEV',
      tags: ['Hypercar', 'Supercar'],
      wikiPageTitle: 'Ferrari SF90 Stradale',
      imageUrl: '',
      imageFallbackType: 'supercar',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 986,
        torqueNm: 800,
        topSpeedMph: 211,
        zeroToSixtySec: 2.5,
        weightTons: 1.73,
      },
      kidScaleFact:
        'Accelerates 0–60 mph in 2.5 seconds — faster than a rollercoaster launch, yet can sneak silently in EV mode!',
    },
    {
      id: 'ferrari-modulo',
      brandId: 'ferrari',
      brandName: 'Ferrari',
      name: '512 S Modulo',
      year: '1970',
      tagline: 'Sliding-Canopy Spaceship Concept Car',
      powertrain: 'ICE-Gas',
      tags: ['Concept Car', 'Legacy Classic'],
      wikiPageTitle: 'Ferrari Modulo',
      imageUrl: '',
      imageFallbackType: 'concept',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 550,
        torqueNm: 450,
        topSpeedMph: 220,
        zeroToSixtySec: 3.1,
        weightTons: 0.99,
      },
      kidScaleFact:
        'It has NO side doors! The entire glass roof slides forward like a jet fighter canopy so you climb in from the top.',
      isConcept: true,
    },
  ],
  mechanicsLabId: 'aero-wind-tunnel',
  mechanicsBrandTieIn:
    'Ferrari tests every curve in its Maranello wind tunnel so air glues the car to race-track corners without needing giant ugly wings!',
  videos: [
    {
      youtubeId: 'nA4kP8m_h1Q',
      title: 'Inside Ferrari’s Maranello V12 & Wind Tunnel Craft',
      caption: 'See how Italian engineers sculpt airflow and hand-build roaring V12 engines.',
      duration: '1:15',
      highlights: [
        'Watch wind tunnel smoke reveal invisible downforce',
        'Hear a Ferrari V12 scream past 8,500 RPM',
      ],
    },
  ],
  funFacts: [
    {
      id: 'ferrari-ff-1',
      emoji: '✈️',
      front: 'Where did Ferrari’s famous Prancing Horse logo come from?',
      back: 'A heroic Italian World War I fighter pilot named Francesco Baracca painted a black horse on his airplane! His mother suggested Enzo Ferrari put it on his race cars for good luck.',
    },
    {
      id: 'ferrari-ff-2',
      emoji: '💛',
      front: 'Wait — why is the shield behind the black horse YELLOW instead of red?',
      back: 'Yellow is the official color of Modena, Enzo Ferrari’s hometown! Red only became Ferrari’s car color because Italy’s official international racing color in the 1920s was red.',
    },
    {
      id: 'ferrari-ff-3',
      emoji: '🎨',
      front: 'Paint so thin you can weigh it?',
      back: 'Ferrari’s F40 paint was sprayed so ultra-thin to save weight that you could actually see the woven carbon-fiber texture right through the red paint!',
    },
    {
      id: 'ferrari-ff-4',
      emoji: '🔌',
      front: 'Can a Ferrari drive without turning on its gas engine?',
      back: 'YES! The SF90 Stradale PHEV can cruise up to 15 miles in silent front-wheel-drive EV mode — perfect for sneaking out early in the morning.',
    },
  ],
  spotterGuide: {
    logoStory:
      'Look for the bright Modena-yellow rectangle or racing shield with the rearing black stallion and tiny green-white-red Italian flag stripes at the top.',
    clues: [
      {
        title: 'Quad Round Tailpipes',
        detail: 'Classic V8 & V12 Ferraris often show four big round exhaust pipes or twin center cannons.',
        emoji: '🔥',
      },
      {
        title: 'Air-Channel Scoops',
        detail: 'Look behind the doors for sculpted air tunnels feeding mid-mounted engines.',
        emoji: '🌬️',
      },
      {
        title: 'Fender Shields',
        detail: 'Many owners option the iconic yellow Scuderia shield right behind the front wheels!',
        emoji: '🛡️',
      },
    ],
  },
  quiz: [
    {
      id: 'ferrari-q1',
      question: 'Where did Ferrari’s Prancing Horse emblem originally appear?',
      options: [
        'On a World War I fighter pilot’s airplane',
        'On an Italian pizza oven',
        'On a medieval castle gate',
      ],
      correctIndex: 0,
      hint: 'Think of something that flies high in the sky!',
      explanation:
        'Italian flying ace Francesco Baracca painted the horse on his biplane, and his family gifted the emblem to Enzo Ferrari.',
    },
    {
      id: 'ferrari-q2',
      question: 'What kind of car is the Ferrari 512 S Modulo?',
      options: [
        'A farm tractor',
        'A wedge-shaped Concept Car with a sliding jet-style roof',
        'An electric city bus',
      ],
      correctIndex: 1,
      hint: 'Remember: it had no normal side doors!',
      explanation:
        'Built in 1970, the Modulo concept looked like a futuristic spaceship with a sliding glass canopy.',
    },
    {
      id: 'ferrari-q3',
      question: 'Why does the SF90 Stradale have a PHEV badge?',
      options: [
        'It only runs on diesel',
        'It pairs a V8 gas engine with plug-in electric motors',
        'It uses wind sails',
      ],
      correctIndex: 1,
      hint: 'PHEV stands for Plug-In Hybrid Electric Vehicle!',
      explanation:
        'Its twin-turbo V8 and 3 electric motors team up for 986 HP — and it can even drive silently on electricity.',
    },
    {
      id: 'ferrari-q4',
      question: 'What does high aerodynamic downforce do for a race car?',
      options: [
        'Makes it float into the air',
        'Pushes the tires onto the road for extra grip in fast corners',
        'Cools down the radio',
      ],
      correctIndex: 1,
      hint: 'Think of an airplane wing flipped upside down!',
      explanation:
        'Downforce acts like invisible giant hands pressing the car into the asphalt so it can turn at crazy speeds.',
    },
  ],
};
