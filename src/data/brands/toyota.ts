import type { BrandSession } from '../../types/brand';

export const toyotaBrand: BrandSession = {
  id: 'toyota',
  name: 'Toyota',
  pronunciation: 'toy-OH-tah',
  country: 'Japan',
  countryCode: 'JP',
  flagEmoji: '🇯🇵',
  region: 'Asia',
  mapCoords: { x: 84.5, y: 36.5 },
  foundedYear: 1937,
  status: 'active',
  accentPrimary: '#ef4444',
  accentSecondary: '#38bdf8',
  badgeText: 'Triple Loops',
  superpowerTagline: 'Hybrid (HEV) Inventors, Unbreakable 4x4s & Moon Rovers!',
  heroSummary:
    'Toyota started out building cloth-weaving looms — then grew into the world’s #1 automaker, inventing the self-charging Prius Hybrid, desert-crossing Land Cruisers, and even a Lunar Rover for astronauts!',
  soundProfile: 'hybrid',
  vehicleTypes: [
    'Everyday Icon',
    'Off-Road 4x4',
    'Legacy Classic',
    'Concept Car',
  ],
  powertrains: ['HEV', 'ICE-Gas', 'FCEV'],
  quickStats: [
    { label: 'Founded', value: '1937', emoji: '📅' },
    { label: 'First Car', value: 'Model AA', emoji: '🕰️' },
    { label: 'Hybrids Sold', value: '25M+', unit: 'Worldwide', emoji: '🔋' },
    { label: 'Moon Target', value: '2031', unit: 'Lunar Cruiser', emoji: '🌙' },
  ],
  timeline: [
    {
      year: '1926',
      title: 'Automatic Looms First!',
      description:
        'Sakichi Toyoda invents a smart weaving loom that stops automatically if a thread snaps — teaching Toyota its obsession with quality.',
      emoji: '🧵',
    },
    {
      year: '1951',
      title: 'Land Cruiser Climbs Mt. Fuji',
      description:
        'The rugged Toyota BJ drives higher up Mount Fuji than any vehicle ever had before, birthing the Land Cruiser legend.',
      emoji: '🗻',
    },
    {
      year: '1967',
      title: '2000GT Movie & Speed Icon',
      description:
        'Japan’s first world-class sports car breaks 16 international speed records and stars in a James Bond film.',
      emoji: '🏎️',
    },
    {
      year: '1997',
      title: 'Prius Launches the Hybrid Era',
      description:
        'The world’s first mass-produced HEV pairs a gas engine with an electric motor and regenerative brakes!',
      emoji: '⚡',
    },
    {
      year: '2024+',
      title: 'Lunar Cruiser for the Moon',
      description:
        'Toyota and Japan’s space agency JAXA are building a pressurized Hydrogen Fuel-Cell Moon RV for astronauts!',
      emoji: '🚀',
    },
  ],
  flagships: [
    {
      id: 'toyota-2000gt',
      brandId: 'toyota',
      brandName: 'Toyota',
      name: '2000GT',
      year: '1967',
      tagline: 'Japan’s First Exotic Legacy Sports Car',
      powertrain: 'ICE-Gas',
      tags: ['Legacy Classic', 'Supercar'],
      wikiPageTitle: 'Toyota 2000GT',
      imageUrl: '',
      imageFallbackType: 'classic',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 150,
        torqueNm: 175,
        topSpeedMph: 135,
        zeroToSixtySec: 8.6,
        weightTons: 1.24,
      },
      kidScaleFact:
        'Only 351 were ever made! Its dashboard used rosewood polished by the same artisans who made Yamaha grand pianos.',
      isClassic: true,
    },
    {
      id: 'toyota-prius',
      brandId: 'toyota',
      brandName: 'Toyota',
      name: 'Prius (HEV Pioneer)',
      year: '1997–2025',
      tagline: 'The Self-Charging Hybrid That Changed Everything',
      powertrain: 'HEV',
      tags: ['Everyday Icon'],
      wikiPageTitle: 'Toyota Prius',
      imageUrl: '',
      imageFallbackType: 'sedan',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 196,
        torqueNm: 188,
        topSpeedMph: 112,
        zeroToSixtySec: 7.1,
        weightTons: 1.54,
      },
      kidScaleFact:
        'Gets up to 57 miles per gallon — meaning it can drive from Los Angeles to Las Vegas and back on a single small tank!',
    },
    {
      id: 'toyota-land-cruiser',
      brandId: 'toyota',
      brandName: 'Toyota',
      name: 'Land Cruiser (J70 / 300)',
      year: '1951–Present',
      tagline: 'The Unstoppable Desert & Jungle 4x4 Legend',
      powertrain: 'ICE-Gas',
      tags: ['Off-Road 4x4', 'Legacy Classic'],
      wikiPageTitle: 'Toyota Land Cruiser',
      imageUrl: '',
      imageFallbackType: 'offroad',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 409,
        torqueNm: 650,
        topSpeedMph: 130,
        zeroToSixtySec: 6.7,
        weightTons: 2.8,
      },
      kidScaleFact:
        'Famous for crossing the Sahara Desert, Australian Outback, and Arctic snow where no tow truck can reach!',
    },
    {
      id: 'toyota-lunar-cruiser',
      brandId: 'toyota',
      brandName: 'Toyota',
      name: 'Lunar Cruiser (JAXA Concept)',
      year: 'Concept 2030',
      tagline: 'Pressurized Hydrogen Moon Camper With Airless Tires',
      powertrain: 'FCEV',
      tags: ['Concept Car', 'Off-Road 4x4'],
      wikiPageTitle: 'Lunar Cruiser',
      imageUrl: '',
      imageFallbackType: 'concept',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 260,
        torqueNm: 900,
        topSpeedMph: 15,
        zeroToSixtySec: 12.0,
        weightTons: 6.0,
      },
      kidScaleFact:
        'Built to drive 6,200 miles across Moon craters so astronauts can take off their spacesuits and sleep inside!',
      isConcept: true,
    },
  ],
  mechanicsLabId: 'hybrid-hev',
  mechanicsBrandTieIn:
    'Toyota invented the planetary Power-Split device inside the Prius so gas power and electric power blend seamlessly with zero clutch!',
  videos: [
    {
      youtubeId: 'zY8W2wV3x4E',
      title: 'How Toyota’s Hybrid Power-Split Works & Lunar Cruiser Preview',
      caption: 'See how electric motors and gas engines share the workload — plus a peek at Toyota’s Moon rover!',
      duration: '1:25',
      highlights: [
        'Watch power switch from EV Stealth to Hybrid Boost',
        'See how Lunar Cruiser uses water-making Fuel Cells',
      ],
    },
  ],
  funFacts: [
    {
      id: 'toyota-ff-1',
      emoji: '🔤',
      front: 'Why is the company spelled TOYOTA instead of the family name TOYODA?',
      back: 'In Japanese brush writing, "Toyota" takes 8 strokes — a super lucky number! Plus it sounded crisper for car badges.',
    },
    {
      id: 'toyota-ff-2',
      emoji: '🎯',
      front: 'Hide-and-seek inside the Toyota logo!',
      back: 'Look closely at the three overlapping ovals: together they spell every single letter of T-O-Y-O-T-A AND show a thread passing through a sewing needle (honoring their loom history)!',
    },
    {
      id: 'toyota-ff-3',
      emoji: '🌙',
      front: 'How can a truck drive on the Moon if there’s no oxygen for gas engines?',
      back: 'Toyota’s Lunar Cruiser carries Hydrogen + Oxygen tanks to make electricity silently using a Fuel Cell — and makes drinking water for astronauts as exhaust!',
    },
    {
      id: 'toyota-ff-4',
      emoji: '🌋',
      front: 'Can a Toyota truck survive being dropped into the ocean?',
      back: 'On a famous TV challenge, a classic Toyota Hilux pickup was flooded by ocean tides, hit with a wrecking ball, and STILL started back up with basic hand tools!',
    },
  ],
  spotterGuide: {
    logoStory:
      'Three silver overlapping ovals forming a "T" inside a steering wheel — and blue-halos or "HEV" / "Hybrid" badges on their eco models!',
    clues: [
      {
        title: 'Blue "HEV" Badges',
        detail: 'Modern Toyota hybrids sport a crisp blue circle badge next to the word HEV.',
        emoji: '🔵',
      },
      {
        title: 'TRD Pro Skid Plates',
        detail: 'Off-road Toyotas often wear red/black "TRD" badges and chunky mud tires.',
        emoji: '🪨',
      },
      {
        title: 'Teardrop Prius Roof',
        detail: 'Prius cars have a swoopy wedge roof shaped specifically to slice through wind.',
        emoji: '💧',
      },
    ],
  },
  quiz: [
    {
      id: 'toyota-q1',
      question: 'What did Toyota build BEFORE it ever built cars?',
      options: [
        'Rollercoasters',
        'Automatic cloth-weaving looms',
        'Submarines',
      ],
      correctIndex: 1,
      hint: 'Look at the needle-and-thread secret in the Toyota logo!',
      explanation:
        'Sakichi Toyoda invented high-tech weaving looms before his son Kiichiro founded Toyota Motor Corporation in 1937.',
    },
    {
      id: 'toyota-q2',
      question: 'How does a standard HEV (like the Prius) recharge its hybrid battery?',
      options: [
        'It uses regenerative braking and the gas engine — no wall plug needed!',
        'Only with giant solar sails',
        'You swap AA batteries every morning',
      ],
      correctIndex: 0,
      hint: 'HEV = Self-Charging Hybrid!',
      explanation:
        'Every time the driver slows down or coasts downhill, the electric motor runs in reverse to recharge the battery.',
    },
    {
      id: 'toyota-q3',
      question: 'What makes the Toyota Lunar Cruiser Concept special?',
      options: [
        'It floats on oceans',
        'It is designed for astronauts to drive and live inside on the Moon',
        'It runs on banana peels',
      ],
      correctIndex: 1,
      hint: 'Its name includes the word "Lunar"!',
      explanation:
        'Built with space agency JAXA, the Lunar Cruiser uses fuel cells and flexible metal tires to explore Moon craters.',
    },
    {
      id: 'toyota-q4',
      question: 'Which legendary Toyota 4x4 proved itself by climbing Mount Fuji in 1951?',
      options: ['Prius', '2000GT', 'Land Cruiser'],
      correctIndex: 2,
      hint: 'Its name literally says it cruises across rugged land!',
      explanation:
        'The Land Cruiser has conquered deserts, mountains, and jungles for more than 70 years.',
    },
  ],
};
