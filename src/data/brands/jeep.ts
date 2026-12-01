import type { BrandSession } from '../../types/brand';

export const jeepBrand: BrandSession = {
  id: 'jeep',
  name: 'Jeep',
  pronunciation: 'JEEP',
  country: 'USA',
  countryCode: 'US',
  flagEmoji: '🇺🇸',
  region: 'North America',
  mapCoords: { x: 24.5, y: 34.5 },
  foundedYear: 1941,
  status: 'active',
  accentPrimary: '#65a30d',
  accentSecondary: '#f59e0b',
  badgeText: 'Seven-Slot Grille',
  superpowerTagline: 'Born for Battlefields, Built to Crawl Boulders & Silent Electric Trails',
  heroSummary:
    'Invented in just 49 days in 1940 as a tough go-anywhere scout vehicle, Jeep became the world symbol for 4x4 adventure — now rolling out Plug-In Hybrid 4xe crawlers and stick-shift EV concepts!',
  soundProfile: 'v8',
  vehicleTypes: ['Off-Road 4x4', 'Legacy Classic', 'Concept Car'],
  powertrains: ['ICE-Gas', 'PHEV', 'EV'],
  quickStats: [
    { label: 'Born', value: '1941', emoji: '📅' },
    { label: 'Built In', value: '49', unit: 'Days!', emoji: '⏱️' },
    { label: 'Grille Slots', value: '7', unit: 'Always 7!', emoji: '🪜' },
    { label: 'Water Ford', value: '33.5', unit: 'Inches Deep', emoji: '🌊' },
  ],
  timeline: [
    {
      year: '1941',
      title: 'Willys MB Go-Anywhere Hero',
      description:
        'Created in record speed, the Willys MB can climb 60% slopes, fold its windshield flat, and even be lifted by soldiers out of mud!',
      emoji: '🪖',
    },
    {
      year: '1945',
      title: 'CJ ("Civilian Jeep") Hits Farms & Trails',
      description:
        'After the war, Jeep becomes the first mass-produced civilian 4x4 for farmers, explorers, and campers.',
      emoji: '🌲',
    },
    {
      year: '1986',
      title: 'Wrangler Launches the Modern Legend',
      description:
        'Removable doors, fold-down windshield, and solid axles make the Wrangler an instant off-road playground.',
      emoji: '🏔️',
    },
    {
      year: '2021',
      title: 'Wrangler 4xe Plug-In Hybrid',
      description:
        'America’s best-selling PHEV lets explorers crawl quietly through forests on pure battery power to hear the birds!',
      emoji: '🔌',
    },
    {
      year: '2023',
      title: 'Magneto 3.0 Concept',
      description:
        'An electric rock-crawler concept with 650 HP AND a real 6-speed stick shift — proving EVs can rock-crawl hard!',
      emoji: '🧲',
    },
  ],
  flagships: [
    {
      id: 'jeep-willys',
      brandId: 'jeep',
      brandName: 'Jeep',
      name: 'Willys MB',
      year: '1941',
      tagline: 'The 49-Day Classic That Invented the 4x4 SUV',
      powertrain: 'ICE-Gas',
      tags: ['Legacy Classic', 'Off-Road 4x4'],
      wikiPageTitle: 'Willys MB',
      imageUrl: '',
      imageFallbackType: 'classic',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 60,
        torqueNm: 142,
        topSpeedMph: 65,
        zeroToSixtySec: 24.0,
        weightTons: 1.1,
      },
      kidScaleFact:
        'So light and compact that 4 strong people could pick up a corner to free it from deep mud — and it shipped worldwide in flat wooden crates!',
      isClassic: true,
    },
    {
      id: 'jeep-wrangler-rubicon',
      brandId: 'jeep',
      brandName: 'Jeep',
      name: 'Wrangler Rubicon 392',
      year: '2024',
      tagline: 'Rock-Locking V8 Trail Beast With Removable Doors',
      powertrain: 'ICE-Gas',
      tags: ['Off-Road 4x4'],
      wikiPageTitle: 'Jeep Wrangler',
      imageUrl: '',
      imageFallbackType: 'offroad',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 470,
        torqueNm: 637,
        topSpeedMph: 112,
        zeroToSixtySec: 4.5,
        weightTons: 2.6,
      },
      kidScaleFact:
        'With a push of a button, its front anti-roll sway bar disconnects so each wheel can stretch extra far over giant boulders!',
    },
    {
      id: 'jeep-wrangler-4xe',
      brandId: 'jeep',
      brandName: 'Jeep',
      name: 'Wrangler 4xe',
      year: '2024',
      tagline: 'Plug-In Hybrid Crawler That Creeps Silently in Nature',
      powertrain: 'PHEV',
      tags: ['Off-Road 4x4', 'Everyday Icon'],
      wikiPageTitle: 'Jeep Wrangler (JL)',
      imageUrl: '',
      imageFallbackType: 'offroad',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 375,
        torqueNm: 637,
        topSpeedMph: 112,
        zeroToSixtySec: 5.8,
        weightTons: 2.55,
      },
      kidScaleFact:
        'Its battery pack is waterproofed inside an aluminum shield so it can splash through 31.5-inch-deep streams without getting zapped!',
    },
    {
      id: 'jeep-magneto',
      brandId: 'jeep',
      brandName: 'Jeep',
      name: 'Wrangler Magneto Concept',
      year: 'Concept 2023',
      tagline: 'Electric Rock-Crawler Concept With a Manual Stick Shift!',
      powertrain: 'EV',
      tags: ['Concept Car', 'Off-Road 4x4'],
      wikiPageTitle: 'Jeep Wrangler',
      imageUrl: '',
      imageFallbackType: 'concept',
      imageAttribution: 'Wikimedia Commons',
      specs: {
        horsepower: 650,
        torqueNm: 1220,
        topSpeedMph: 110,
        zeroToSixtySec: 3.9,
        weightTons: 2.6,
      },
      kidScaleFact:
        'Has 1,220 Nm of electric crawling torque — and special "Hill Descent Regen" so it crawls down steep cliffs using only its electric motor!',
      isConcept: true,
    },
  ],
  mechanicsLabId: 'four-by-four',
  mechanicsBrandTieIn:
    'Jeep Rubicon models pack 4-Low transfer cases AND locking front & rear differentials so all 4 tires spin together over boulders!',
  videos: [
    {
      youtubeId: '9W7l3N5tR0Q',
      title: 'How Jeep 4-Low & Locking Differentials Conquer Moab Rocks',
      caption: 'Watch a Wrangler climb nearly vertical slickrock trails and splash through rivers!',
      duration: '1:15',
      highlights: [
        'See wheel articulation when sway bars disconnect',
        'Hear silent electric rock-crawling in 4xe mode',
      ],
    },
  ],
  funFacts: [
    {
      id: 'jeep-ff-1',
      emoji: '🦆',
      front: 'Why do Jeep owners leave cute rubber ducks on each other’s doors?!',
      back: 'It’s called "Jeep Ducking"! Started in 2020 by a driver spreading kindness, leaving a rubber duck on a cool Jeep means "Awesome ride!"',
    },
    {
      id: 'jeep-ff-2',
      emoji: '🥚',
      front: 'Hidden "Easter Eggs" all over every Jeep!',
      back: 'Designers hide tiny silhouettes of spiders, Bigfoot, lizards, flip-flops, and miniature Willys Jeeps in windshields, headlights, and cupholders!',
    },
    {
      id: 'jeep-ff-3',
      emoji: '7️⃣',
      front: 'Count the slots on the front grille of almost every Jeep!',
      back: 'Seven vertical slots + two round headlights! Jeep’s 7-slot grille is supposed to symbolize the 7 continents of Earth it can explore.',
    },
    {
      id: 'jeep-ff-4',
      emoji: '📦',
      front: 'Wait — Jeep actually means "GP"?',
      back: 'Many people think the name came from "GP" (General Purpose) — AND from Eugene the Jeep, a magical go-anywhere creature in old Popeye cartoons!',
    },
  ],
  spotterGuide: {
    logoStory:
      'Jeep doesn’t even need an animal crest — its seven vertical grille slots and round headlights ARE its world-famous face!',
    clues: [
      {
        title: '7 Vertical Grille Slots',
        detail: 'Count them at the next stoplight: 1, 2, 3, 4, 5, 6, 7!',
        emoji: '🪜',
      },
      {
        title: 'Trapezoid Wheel Arches',
        detail: 'Even Jeep SUVs like the Grand Cherokee use flat-topped wheel arches inspired by the original 1941 Willys.',
        emoji: '📐',
      },
      {
        title: 'Blue Tow Hooks = 4xe Hybrid!',
        detail: 'Spot electric-blue tow hooks on the bumper? That’s a Plug-In Hybrid Jeep 4xe!',
        emoji: '🔵',
      },
    ],
  },
  quiz: [
    {
      id: 'jeep-q1',
      question: 'How many vertical slots are in the classic Jeep grille?',
      options: ['3', '7', '12'],
      correctIndex: 1,
      hint: 'One for each continent on Earth!',
      explanation:
        'The famous 7-slot grille and round headlights make a Jeep recognizable from a mile away.',
    },
    {
      id: 'jeep-q2',
      question: 'What happens when a Jeep driver engages "Diff Lock" on slippery rocks?',
      options: [
        'All doors lock automatically',
        'Both wheels on an axle are forced to spin together so the wheel with grip pulls the truck forward',
        'The horn honks continuously',
      ],
      correctIndex: 1,
      hint: 'Remember our 4x4 Lab: open diffs spin the loose tire!',
      explanation:
        'Locking differentials stop power from leaking out of an airborne or muddy wheel.',
    },
    {
      id: 'jeep-q3',
      question: 'Why do Jeep Wrangler 4xe owners love driving in silent EV mode on forest trails?',
      options: [
        'They can hear nature and wildlife without loud engine noise!',
        'The tires turn invisible',
        'It makes the Jeep fly',
      ],
      correctIndex: 0,
      hint: 'Electric motors make almost zero noise!',
      explanation:
        'Plug-in hybrid power lets off-roaders enjoy quiet trails while still having gas backup to get home.',
    },
    {
      id: 'jeep-q4',
      question: 'What friendly surprise do Jeep fans leave on cool Jeeps in parking lots?',
      options: ['Bananas', 'Rubber Ducks!', 'Basketballs'],
      correctIndex: 1,
      hint: 'Quack, quack! Look at dashboards of parked Wranglers!',
      explanation:
        '"Jeep Ducking" is a fun worldwide tradition where fans leave rubber ducks as compliments.',
    },
  ],
};
