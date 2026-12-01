import type { BrandSession } from '../../types/brand';

export const lamborghiniBrand: BrandSession = {
  id: 'lamborghini',
  name: 'Lamborghini',
  pronunciation: 'lam-bor-GEE-nee',
  country: 'Italy',
  countryCode: 'IT',
  flagEmoji: '🇮🇹',
  region: 'Europe',
  mapCoords: { x: 52.8, y: 30.8 },
  foundedYear: 1963,
  status: 'active',
  accentPrimary: '#facc15',
  accentSecondary: '#f97316',
  badgeText: 'Raging Bull',
  superpowerTagline: 'From Farm Tractors to Scissor-Door V12 & Plug-In Hybrid Monsters',
  heroSummary:
    'Ferruccio Lamborghini built sturdy farm tractors in Italy until an argument with Enzo Ferrari dared him to build a better sports car. The result? The wildest, sharpest-edged supercars on the planet!',
  soundProfile: 'v12',
  vehicleTypes: ['Supercar', 'Hypercar', 'Legacy Classic', 'Concept Car'],
  powertrains: ['ICE-Gas', 'PHEV', 'EV'],
  quickStats: [
    { label: 'Founded', value: '1963', emoji: '📅' },
    { label: 'First Factory', value: 'Tractors!', emoji: '🚜' },
    { label: 'Signature Doors', value: 'Scissor', unit: 'Swing Up!', emoji: '✂️' },
    { label: 'Newest V12', value: '1,001', unit: 'HP PHEV', emoji: '⚡' },
  ],
  timeline: [
    {
      year: '1948',
      title: 'Lamborghini Builds Tractors',
      description:
        'Using leftover World War II truck parts, Ferruccio Lamborghini creates tough farm tractors and gets super rich.',
      emoji: '🚜',
    },
    {
      year: '1963',
      title: 'The Famous Ferrari Dare',
      description:
        'Ferruccio complains about his Ferrari’s clutch; Enzo replies "Stick to driving tractors!" So Ferruccio launches Automobili Lamborghini!',
      emoji: '🐂',
    },
    {
      year: '1966',
      title: 'Miura Invents the Supercar',
      description:
        'Engineers put a massive V12 right behind the driver’s head in a jaw-dropping body — creating the world’s first true "supercar"!',
      emoji: '🕰️',
    },
    {
      year: '1974',
      title: 'Countach & Scissor Doors',
      description:
        'With wedge angles straight out of a sci-fi movie and upward-swinging scissor doors, the Countach becomes the ultimate dream wall poster.',
      emoji: '📐',
    },
    {
      year: '2023',
      title: 'Revuelto: 1,001 HP Hybrid Bull',
      description:
        'Lamborghini keeps its roaring V12 alive by adding THREE electric motors in a wild Plug-In Hybrid hypercar!',
      emoji: '⚡',
    },
  ],
  flagships: [
    {
      id: 'lambo-miura',
      brandId: 'lamborghini',
      brandName: 'Lamborghini',
      name: 'Miura P400',
      year: '1966',
      tagline: 'The Original Mid-Engine Supercar Classic',
      powertrain: 'ICE-Gas',
      tags: ['Legacy Classic', 'Supercar'],
      wikiPageTitle: 'Lamborghini Miura',
      imageUrl: '',
      imageFallbackType: 'classic',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 350,
        torqueNm: 355,
        topSpeedMph: 171,
        zeroToSixtySec: 5.5,
        weightTons: 1.43,
      },
      kidScaleFact:
        'Check out its headlights! When turned off, they fold flat like sleepy eyelashes.',
      isClassic: true,
    },
    {
      id: 'lambo-countach',
      brandId: 'lamborghini',
      brandName: 'Lamborghini',
      name: 'Countach LP5000 QV',
      year: '1985',
      tagline: 'Wedge-Shaped Icon With Upward Scissor Doors',
      powertrain: 'ICE-Gas',
      tags: ['Legacy Classic', 'Supercar'],
      wikiPageTitle: 'Lamborghini Countach',
      imageUrl: '',
      imageFallbackType: 'supercar',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 449,
        torqueNm: 500,
        topSpeedMph: 185,
        zeroToSixtySec: 4.5,
        weightTons: 1.64,
      },
      kidScaleFact:
        'The rear window was so tiny that drivers had to open the scissor door and sit on the sill to see backwards when parking!',
      isClassic: true,
    },
    {
      id: 'lambo-revuelto',
      brandId: 'lamborghini',
      brandName: 'Lamborghini',
      name: 'Revuelto',
      year: '2024',
      tagline: '1,001 HP V12 + 3 Electric Motors PHEV Monster',
      powertrain: 'PHEV',
      tags: ['Hypercar', 'Supercar'],
      wikiPageTitle: 'Lamborghini Revuelto',
      imageUrl: '',
      imageFallbackType: 'supercar',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 1001,
        torqueNm: 1062,
        topSpeedMph: 217,
        zeroToSixtySec: 2.5,
        weightTons: 1.95,
      },
      kidScaleFact:
        'Has NO reverse gear in its transmission! When you back up, the electric front motors simply spin backwards!',
    },
    {
      id: 'lambo-terzo',
      brandId: 'lamborghini',
      brandName: 'Lamborghini',
      name: 'Terzo Millennio',
      year: 'Concept 2017',
      tagline: 'Self-Healing Carbon Electric Concept Built With MIT',
      powertrain: 'EV',
      tags: ['Concept Car', 'Hypercar'],
      wikiPageTitle: 'Lamborghini Terzo Millennio',
      imageUrl: '',
      imageFallbackType: 'concept',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 1200,
        torqueNm: 1300,
        topSpeedMph: 230,
        zeroToSixtySec: 2.0,
        weightTons: 1.5,
      },
      kidScaleFact:
        'Designed with MIT scientists to store electricity inside its carbon-fiber body panels AND automatically heal tiny cracks!',
      isConcept: true,
    },
  ],
  mechanicsLabId: 'four-stroke',
  mechanicsBrandTieIn:
    'Lamborghini’s legendary 12-cylinder engines spin to 9,500 RPM — 12 pistons firing in rapid musical harmony every split second!',
  videos: [
    {
      youtubeId: 'V9j7M1m5K0w',
      title: 'How a Lamborghini V12 Roars & Revuelto Hybrid Demo',
      caption: 'See 12 cylinders in action and check out the crazy scissor-door Revuelto!',
      duration: '1:18',
      highlights: [
        'Watch 12 pistons fire in smooth sequence',
        'See how electric motors fill every gearshift gap',
      ],
    },
  ],
  funFacts: [
    {
      id: 'lambo-ff-1',
      emoji: '🐂',
      front: 'Why are Lamborghinis named things like Miura, Aventador, and Revuelto?',
      back: 'Almost all Lamborghini models are named after famous Spanish fighting bulls — because Ferruccio’s zodiac sign was Taurus (the Bull)!',
    },
    {
      id: 'lambo-ff-2',
      emoji: '🚓',
      front: 'Wait — Italian police actually drive a Lamborghini?!',
      back: 'YES! The Polizia Stradale uses a blue-and-white Lamborghini with a refrigerated trunk to rush life-saving donor organs across Italy at supercar speeds!',
    },
    {
      id: 'lambo-ff-3',
      emoji: '😲',
      front: 'What does the name "Countach" actually mean?',
      back: 'It’s an Italian dialect exclamation meaning "WHOA!" — what a stunned worker shouted the very first time he saw the prototype!',
    },
    {
      id: 'lambo-ff-4',
      emoji: '✈️',
      front: 'Why do modern Lamborghinis look like stealth fighter jets?',
      back: 'Designers drew inspiration directly from the F-22 Raptor and F-117 stealth jets — hexagons, Y-shaped lights, and razor-sharp creases everywhere!',
    },
  ],
  spotterGuide: {
    logoStory:
      'A black-and-gold shield featuring a charging golden bull — muscles tensed and ready to sprint!',
    clues: [
      {
        title: 'Y-Shaped Lights',
        detail: 'Modern Lamborghinis hide glowing "Y" shapes inside their headlights AND taillights.',
        emoji: '✨',
      },
      {
        title: 'Hexagon Everything',
        detail: 'Count the sides on exhaust pipes, vents, and dashboard buttons — almost all are 6-sided hexagons!',
        emoji: '⬡',
      },
      {
        title: 'Skyward Scissor Doors',
        detail: 'Flagship V12 models swing their doors straight up like scissors instead of outward.',
        emoji: '✂️',
      },
    ],
  },
  quiz: [
    {
      id: 'lambo-q1',
      question: 'What vehicles did Ferruccio Lamborghini make BEFORE building supercars?',
      options: ['Farm Tractors', 'Hot Air Balloons', 'Pirate Ships'],
      correctIndex: 0,
      hint: 'They work in fields pulling plows!',
      explanation:
        'Lamborghini Trattori built tough farm tractors — and still exists as a tractor company today!',
    },
    {
      id: 'lambo-q2',
      question: 'What famous feature did the Countach introduce to flagship Lamborghinis?',
      options: [
        'Pedals for passengers',
        'Upward-swinging Scissor Doors',
        'Wooden wheels',
      ],
      correctIndex: 1,
      hint: 'Look at how the doors open in tight parking spots!',
      explanation:
        'Scissor doors swing straight up, letting the super-wide car open its doors even in narrow garages.',
    },
    {
      id: 'lambo-q3',
      question: 'How does the hybrid Revuelto drive in reverse?',
      options: [
        'Its front electric motors simply spin backwards!',
        'You push it with your feet',
        'It flips around on a turntable',
      ],
      correctIndex: 0,
      hint: 'Electric motors can spin forwards or backwards effortlessly!',
      explanation:
        'Removing the mechanical reverse gear saved weight because the electric motors handle reversing silently.',
    },
    {
      id: 'lambo-q4',
      question: 'What shapes do Lamborghini designers hide all over their cars?',
      options: [
        'Circles and polka dots',
        'Hexagons and Y-shapes (inspired by stealth fighter jets)',
        'Stars and moons',
      ],
      correctIndex: 1,
      hint: 'Count 6 sides on the exhaust tips and vents!',
      explanation:
        'From the dashboard start-button cover to the taillights, hexagons and Y-shapes are Lamborghini’s signature.',
    },
  ],
};
