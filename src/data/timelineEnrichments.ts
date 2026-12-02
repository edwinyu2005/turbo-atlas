import type { ReferenceLink } from '../types/brand';

export interface TimelineEnrichment {
  eraTag: string;
  wikiPageTitle: string;
  imageCaption: string;
  highlights: string[];
  extraRefs?: ReferenceLink[];
}

export const TIMELINE_ENRICHMENTS: Record<string, TimelineEnrichment> = {
  // ===== FERRARI =====
  'ferrari:1929': {
    eraTag: 'Racing Roots',
    wikiPageTitle: 'Scuderia Ferrari',
    imageCaption: 'Early Scuderia Ferrari racing days before Enzo built road cars.',
    highlights: [
      'Founded in Modena, Italy to prepare and race Alfa Romeo competition cars.',
      'Adopted the Prancing Horse crest in 1932 for good luck on the racetrack.',
    ],
    extraRefs: [
      {
        title: 'Enzo Ferrari Museum Modena',
        url: 'https://www.ferrari.com/en-EN/museums/enzo-ferrari-modena',
        source: 'Ferrari Official',
        emoji: '🏛️',
        description: 'Explore Enzo Ferrari’s birthplace workshop in Modena where Scuderia Ferrari began.',
      },
    ],
  },
  'ferrari:1947': {
    eraTag: 'First Maranello Car',
    wikiPageTitle: 'Ferrari 125 S',
    imageCaption: 'The 1947 Ferrari 125 S — the very first car to carry the Ferrari badge.',
    highlights: [
      'Powered by Gioachino Colombo’s tiny 1.5-liter V12 spinning past 7,000 RPM.',
      'Won the Rome Grand Prix just two weeks after its debut race.',
    ],
  },
  'ferrari:1962': {
    eraTag: 'Golden Collector Icon',
    wikiPageTitle: 'Ferrari 250 GTO',
    imageCaption: 'Hand-sculpted 1962 Ferrari 250 GTO — a wind-cheating GT world champion.',
    highlights: [
      'Only 36 cars were crafted, blending grand-touring style with pure endurance speed.',
      'Captured three straight FIA World Championship titles (1962–1964).',
    ],
  },
  'ferrari:1987': {
    eraTag: 'Twin-Turbo Breakthrough',
    wikiPageTitle: 'Ferrari F40',
    imageCaption: 'The featherweight Kevlar and carbon-fiber Ferrari F40 supercar.',
    highlights: [
      'Used Kevlar and Nomex honeycomb panels to stay around 2,750 lbs.',
      'Became the world’s first production street car verified past 200 mph (201 mph).',
    ],
  },
  'ferrari:2019': {
    eraTag: 'Hybrid Hypercar Era',
    wikiPageTitle: 'Ferrari SF90 Stradale',
    imageCaption: 'SF90 Stradale combining a 769-HP V8 with three electric motors.',
    highlights: [
      'Two front electric motors enable instant all-wheel torque vectoring in corners.',
      'Capable of silent 15-mile front-wheel electric cruising before unleashing 986 HP.',
    ],
  },

  // ===== TOYOTA =====
  'toyota:1926': {
    eraTag: 'Industrial Invention',
    wikiPageTitle: 'Sakichi Toyoda',
    imageCaption: 'Sakichi Toyoda’s automated loom company funded Toyota’s future car factory.',
    highlights: [
      'Built automatic Type G looms that stopped instantly if a single thread snapped (Jidoka).',
      'Sold UK weaving patent rights in 1929 to bankroll Kiichiro Toyoda’s automotive division.',
    ],
  },
  'toyota:1951': {
    eraTag: 'Go-Anywhere 4x4',
    wikiPageTitle: 'Toyota Land Cruiser',
    imageCaption: 'Toyota BJ/Land Cruiser climbing rugged volcanic trails on Mount Fuji.',
    highlights: [
      'Scaled Mount Fuji’s steep Station 6 in 1951 — a trail only horses had climbed before.',
      'Earned a reputation across deserts, jungles, and mountains for extreme durability.',
    ],
  },
  'toyota:1967': {
    eraTag: 'Japanese Supercar',
    wikiPageTitle: 'Toyota 2000GT',
    imageCaption: 'The sweeping 1967 Toyota 2000GT coupe built with Yamaha.',
    highlights: [
      'Shattered 16 international speed and endurance world records during a 72-hour test.',
      'A custom convertible version famously starred in the 1967 James Bond film.',
    ],
  },
  'toyota:1997': {
    eraTag: 'Hybrid Pioneer',
    wikiPageTitle: 'Toyota Prius',
    imageCaption: 'The original 1997 Prius — the world’s first mass-produced gasoline-electric hybrid.',
    highlights: [
      'Introduced the planetary Power-Split device replacing clutch and stepped gears.',
      'Recaptured braking energy to charge its battery automatically with no plug required.',
    ],
  },
  'toyota:2024+': {
    eraTag: 'Moon Exploration',
    wikiPageTitle: 'Lunar Cruiser',
    imageCaption: 'Toyota and JAXA’s pressurized fuel-cell Moon rover concept.',
    highlights: [
      'Pressurized cabin lets two astronauts live inside up to 14 days without spacesuits.',
      'Regenerative fuel cells recycle hydrogen and oxygen power across lunar craters.',
    ],
  },

  // ===== MERCEDES-BENZ =====
  'mercedes:1886': {
    eraTag: 'Dawn of the Automobile',
    wikiPageTitle: 'Benz Patent-Motorwagen',
    imageCaption: 'Karl Benz’s 1886 Patent-Motorwagen — universally recognized as the first modern car.',
    highlights: [
      'Featured a lightweight steel tubular chassis, wire wheels, and a 0.75-HP 4-stroke engine.',
      'Awarded German Imperial Patent No. 37435 on January 29, 1886.',
    ],
    extraRefs: [
      {
        title: 'Mercedes-Benz Museum Stuttgart',
        url: 'https://www.mercedes-benz.com/en/art-and-culture/museum/',
        source: 'Mercedes-Benz Official',
        emoji: '🏛️',
        description: 'Walk chronologically through 135+ years of automotive history starting from 1886.',
      },
    ],
  },
  'mercedes:1888': {
    eraTag: 'First Road Trip',
    wikiPageTitle: 'Bertha Benz',
    imageCaption: 'Bertha Benz proved automobiles were practical on a 66-mile dawn journey.',
    highlights: [
      'Drove from Mannheim to Pforzheim with her two sons to show the invention worked.',
      'Invented leather brake-pad linings with a shoemaker and cleaned the fuel line with a hatpin.',
    ],
  },
  'mercedes:1951': {
    eraTag: 'Portal-Axle Legend',
    wikiPageTitle: 'Unimog',
    imageCaption: 'Mercedes-Benz Unimog — engineered to plow farms, climb boulders, and ride train rails.',
    highlights: [
      'High-clearance portal axles lift differential housings safely above deep rocks.',
      'Includes built-in PTO shafts to power cranes, snowblowers, and farm tools.',
    ],
  },
  'mercedes:1954': {
    eraTag: 'Gullwing Icon',
    wikiPageTitle: 'Mercedes-Benz 300 SL',
    imageCaption: 'The 1954 300 SL coupe with its unmistakable upward-opening Gullwing doors.',
    highlights: [
      'High tubular spaceframe side sills inspired its famous roof-hinged doors.',
      'First production car with direct mechanical fuel injection — hitting 163 mph.',
    ],
  },
  'mercedes:2020': {
    eraTag: 'Biomimetic Future',
    wikiPageTitle: 'Mercedes-Benz',
    imageCaption: 'Vision AVTR concept featuring 33 bionic flaps and crab-walking spherical wheels.',
    highlights: [
      'Replaces the steering wheel with a glowing central palm-pulse control pad.',
      'Four independent electric wheel motors allow the car to glide sideways like a crab.',
    ],
  },

  // ===== PORSCHE =====
  'porsche:1898': {
    eraTag: 'Surprise EV Beginning',
    wikiPageTitle: 'Egger-Lohner C.2 Phaeton',
    imageCaption: 'Ferdinand Porsche’s 1898 electric C.2 Phaeton ("P1") with octangular motor.',
    highlights: [
      'Built before Porsche made any gas sports car — powered by a rear 3–5 HP electric motor.',
      'Won an 1899 Berlin electric-car race against rival gas carriages.',
    ],
  },
  'porsche:1948': {
    eraTag: 'Birth of Porsche Badge',
    wikiPageTitle: 'Porsche 356',
    imageCaption: 'The lightweight, nimble 1948 Porsche 356 Roadster crafted in Gmünd, Austria.',
    highlights: [
      'Mid-engine prototype No. 1 evolved into the iconic rear-engine aluminum 356.',
      'Proved that light weight and slippery aero beat giant heavy engines on twisty roads.',
    ],
  },
  'porsche:1963': {
    eraTag: 'Timeless Silhouette',
    wikiPageTitle: 'Porsche 911',
    imageCaption: 'First shown as the 901 in 1963 before becoming the immortal Porsche 911.',
    highlights: [
      'Positioned a distinctive air-cooled flat-six behind the rear axle for furious launch grip.',
      'Fastback roofline and round frog-eye headlights remain instantly recognizable today.',
    ],
  },
  'porsche:1975': {
    eraTag: 'Turbo Whale-Tail Era',
    wikiPageTitle: 'Porsche 930',
    imageCaption: 'The wide-hipped 1975 Porsche 911 Turbo (Type 930) with its iconic Whale Tail.',
    highlights: [
      'Adapted Le Mans race-car turbocharging tech for highway speeds.',
      'The signature whale-tail spoiler housed a cooling intercooler and added rear stability.',
    ],
  },
  'porsche:2024': {
    eraTag: 'Track Electric Speed',
    wikiPageTitle: 'Porsche Taycan',
    imageCaption: 'Porsche Taycan Turbo GT pushing 1,019 HP with its 2-speed rear EV gearbox.',
    highlights: [
      'Uses an 800-volt electrical architecture for repeatable track launches and ultra-fast charging.',
      'Rear two-speed transmission pairs explosive low-speed pull with 190 mph autobahn cruising.',
    ],
  },

  // ===== LAMBORGHINI =====
  'lamborghini:1948': {
    eraTag: 'Agricultural Muscle',
    wikiPageTitle: 'Lamborghini Trattori',
    imageCaption: 'Ferruccio Lamborghini built tough Italian farm tractors fifteen years before supercars.',
    highlights: [
      'Recycled surplus military parts in Cento, Italy to modernize postwar Italian farms.',
      'Success in tractors and heaters made Ferruccio wealthy enough to collect exotic sports cars.',
    ],
  },
  'lamborghini:1963': {
    eraTag: 'Bold Rivalry',
    wikiPageTitle: 'Lamborghini 350 GT',
    imageCaption: 'Born in 1963–64 after Ferruccio vowed to build an even finer V12 grand tourer.',
    highlights: [
      'Assembled a dream engineering team led by Giotto Bizzarrini and Gian Paolo Dallara.',
      'Founded Sant’Agata Bolognese’s factory under the charging-bull zodiac emblem.',
    ],
  },
  'lamborghini:1966': {
    eraTag: 'Supercar Inventor',
    wikiPageTitle: 'Lamborghini Miura',
    imageCaption: '1966 Lamborghini Miura — its transverse mid-mounted V12 reshaped performance cars.',
    highlights: [
      'Mounted a 3.9L V12 crossways behind the seats for ideal balance and eyelash headlights.',
      'Widely crowned the world’s very first true mid-engine exotic supercar.',
    ],
  },
  'lamborghini:1974': {
    eraTag: 'Scissor-Door Poster King',
    wikiPageTitle: 'Lamborghini Countach',
    imageCaption: 'Marcello Gandini’s dramatic wedge Countach debuted upward-swinging scissor doors.',
    highlights: [
      'Replaced curves with razor-sharp angles, NACA air ducts, and a periscope rearview tunnel.',
      'Scissor doors became Lamborghini’s signature trademark for every flagship V12 since.',
    ],
  },
  'lamborghini:2023': {
    eraTag: '1,001 HP Hybrid Bull',
    wikiPageTitle: 'Lamborghini Revuelto',
    imageCaption: 'Revuelto pairs an all-new naturally aspirated V12 with three electric motors.',
    highlights: [
      'Spins to a blistering 9,500 RPM while front electric motors provide torque vectoring.',
      'Lightweight carbon-fiber monofuselage sheds weight for 2.5-second 0–60 launches.',
    ],
  },

  // ===== JEEP =====
  'jeep:1941': {
    eraTag: 'Allied Trailblazer',
    wikiPageTitle: 'Willys MB',
    imageCaption: '1941 Willys MB lightweight 4x4 designed in just 49 days to cross mud and mountains.',
    highlights: [
      'Simple flat-fender body, Go-Devil engine, and low-range transfer case could climb 60% grades.',
      'Over 360,000 units saw action across every terrain on Earth.',
    ],
  },
  'jeep:1945': {
    eraTag: 'Civilian Adventure',
    wikiPageTitle: 'Jeep CJ',
    imageCaption: 'Post-war Willys CJ-2A ("Civilian Jeep") brought 4WD to farms, ranches, and parks.',
    highlights: [
      'Added a swinging tailgate, side spare tire, and bigger headlights for highway legality.',
      'Stamped the iconic seven-slot vertical grille design still used on Wranglers today.',
    ],
  },
  'jeep:1986': {
    eraTag: 'Modern Trail Icon',
    wikiPageTitle: 'Jeep Wrangler',
    imageCaption: 'Jeep Wrangler (YJ and TJ/JL) kept solid axles and removable tops alive for trails.',
    highlights: [
      'Retained removable doors, folding windshields, and heavy-duty Dana live axles.',
      'Rubicon trim later added locking differentials and push-button sway-bar disconnect.',
    ],
  },
  'jeep:2021': {
    eraTag: 'Silent Plug-In 4x4',
    wikiPageTitle: 'Jeep Wrangler (JL)',
    imageCaption: 'Wrangler 4xe combines a turbo engine and twin electric motors with solid-axle 4WD.',
    highlights: [
      'Delivers instant electric low-end torque without roaring over quiet forest trails.',
      'Waterproof battery pack lets it still ford up to 31.5 inches of water!',
    ],
  },
  'jeep:2023': {
    eraTag: 'Zero-Emission Rock Crawler',
    wikiPageTitle: 'Jeep',
    imageCaption: 'Jeep’s Magneto electric concepts pair battery power with a real 6-speed manual stick.',
    highlights: [
      'Produces 650 HP and 900 lb-ft of instantaneous silent rock-crawling twist.',
      'Proves zero-emission EVs can conquer Moab’s slickrock ledges.',
    ],
  },

  // ===== BYD =====
  'byd:1995': {
    eraTag: 'Battery Roots',
    wikiPageTitle: 'BYD Company',
    imageCaption: 'Wang Chuanfu started BYD in Shenzhen making rechargeable cell-phone batteries.',
    highlights: [
      'Founded in February 1995 with just 20 researchers and a bold lithium battery vision.',
      'Quickly became one of the world’s largest handset battery suppliers before buying an automaker.',
    ],
  },
  'byd:2008': {
    eraTag: 'Dual-Mode Hybrid Debut',
    wikiPageTitle: 'BYD F3DM',
    imageCaption: '2008 BYD F3DM — an early mass-produced plug-in hybrid sedan.',
    highlights: [
      'Combined a small 1.0L gasoline engine with electric drive and dual-mode switching.',
      'Paved the way for BYD’s ultra-efficient DM-i hybrid system.',
    ],
  },
  'byd:2010': {
    eraTag: 'Zero-Emission Transit',
    wikiPageTitle: 'BYD K9',
    imageCaption: 'BYD’s quiet electric K9 city buses replaced smoky diesel exhaust in cities worldwide.',
    highlights: [
      'Uses safe Iron-Phosphate batteries tucked under the floor and in roof compartments.',
      'Now operates across cities in Asia, Europe, South America, and North America.',
    ],
  },
  'byd:2020': {
    eraTag: 'Blade Battery Breakthrough',
    wikiPageTitle: 'Blade battery',
    imageCaption: 'Long, thin LFP Blade cells pack tightly without bulky module frames.',
    highlights: [
      'Survived extreme nail-penetration crush tests with zero flames and low surface temperature.',
      'Also boosts pack structural rigidity by acting like internal honeycomb beams.',
    ],
  },
  'byd:2024': {
    eraTag: 'Active Suspension Tech',
    wikiPageTitle: 'Yangwang U9',
    imageCaption: 'BYD’s 1,287-HP quad-motor Yangwang U9 supercar can bounce or drive on three wheels.',
    highlights: [
      'Four independent hub-near motors enable 360-degree tank turns on paved tarmac.',
      'DiSus-X hydraulic active suspension can hop the entire car cleanly over road hazards.',
    ],
  },

  // ===== HONGQI =====
  'hongqi:1958': {
    eraTag: '33-Day Engineering Sprint',
    wikiPageTitle: 'Hongqi CA72',
    imageCaption: 'First Auto Works engineers crafted the very first Hongqi ("Red Flag") in 33 days.',
    highlights: [
      'Featured a 200-HP V8 engine and traditional Chinese folding-fan inspired grille.',
      'Designed specifically as China’s ceremonial parade and state sedan.',
    ],
  },
  'hongqi:1966': {
    eraTag: 'Historic State Flagship',
    wikiPageTitle: 'Hongqi CA770',
    imageCaption: 'Classic three-row Hongqi CA770 with lantern taillights and carved walnut trim.',
    highlights: [
      'Equipped with folding jump seats for interpreters, hydraulic automatic transmission, and AC.',
      'Carried visiting presidents and heads of state for decades.',
    ],
  },
  'hongqi:2013': {
    eraTag: 'Modern Heritage Flagship',
    wikiPageTitle: 'Hongqi L5',
    imageCaption: 'Hongqi L5 brings back classic round headlights and massive V12 luxury.',
    highlights: [
      'Blends retro 1960s silhouette cues with digital jade-inlaid instrumentation.',
      'Powered by a hand-assembled V12 and four-wheel independent air suspension.',
    ],
  },
  'hongqi:2020': {
    eraTag: 'Full-Size Electric Luxury',
    wikiPageTitle: 'Hongqi E-HS9',
    imageCaption: 'Hongqi E-HS9 electric SUV features a glowing red-flag LED spine down the hood.',
    highlights: [
      'Twin electric motors push the big luxury SUV to 60 mph in under 5 seconds.',
      'Dashboard spans wide pillar-to-pillar touchscreens and heated/ventilated seats.',
    ],
  },
  'hongqi:2021+': {
    eraTag: 'Hybrid Hypercar Concept',
    wikiPageTitle: 'Hongqi S9',
    imageCaption: 'Walter de Silva styled Hongqi S9 hybrid hypercar targeting 1,400 horsepower.',
    highlights: [
      'Combines a twin-turbo V8 with tri-motor hybrid boost for 1.9-second 0–62 mph runs.',
      'Full forged carbon-fiber bodywork sculpted to channel cool air over brakes.',
    ],
  },

  // ===== TATA MOTORS =====
  'tata:1945': {
    eraTag: 'Locomotive Origins',
    wikiPageTitle: 'Tata Motors',
    imageCaption: 'Started as TELCO in Jamshedpur building steam train locomotives before trucks.',
    highlights: [
      'Built over 1,150 rugged steam locomotives before launching commercial diesel trucks with Daimler.',
      'Today supplies millions of commercial haulers, buses, and EVs across South Asia and beyond.',
    ],
  },
  'tata:1991': {
    eraTag: 'Homegrown Indian Design',
    wikiPageTitle: 'Tata Sierra',
    imageCaption: 'The 1991 Tata Sierra — India’s first domestically designed and built sport utility car.',
    highlights: [
      'Recognizable for panoramic wrap-around rear glass windows and off-road stance.',
      'Marked Tata’s bold leap from heavy commercial trucks into consumer passenger cars.',
    ],
  },
  'tata:2008': {
    eraTag: 'Global Luxury Acquisition',
    wikiPageTitle: 'Jaguar Land Rover',
    imageCaption: 'Tata Motors acquired British icons Jaguar and Land Rover to form JLR.',
    highlights: [
      'Invested heavily in lightweight aluminum engineering, Range Rovers, and new Defender 4x4s.',
      'Cross-pollinated safety and crash-testing expertise into Tata’s modern SUV lineup.',
    ],
  },
  'tata:2014': {
    eraTag: 'Big-Rig Track Racing',
    wikiPageTitle: 'T1 Prima Truck Racing Championship',
    imageCaption: 'Custom 5-ton Tata Prima semi tractors sliding side-by-side at Buddh International Circuit.',
    highlights: [
      'Stripped of trailers and boosted to 370+ HP to race past 85 mph on Grand Prix corners.',
      'Created India’s first professional championship exclusively for truck drivers.',
    ],
  },
  'tata:2022–2025': {
    eraTag: 'Clean EV Surge',
    wikiPageTitle: 'Tata Nexon',
    imageCaption: 'Nexon EV and butterfly-door Avinya concepts spearhead clean electric mobility.',
    highlights: [
      'Became India’s top-selling electric passenger SUV with 5-star crash ratings.',
      'Next-gen Avinya architecture adds ultra-fast charging and calm open-lounge cabins.',
    ],
  },

  // ===== SCANIA =====
  'scania:1891': {
    eraTag: 'Railways & Bicycles',
    wikiPageTitle: 'Scania AB',
    imageCaption: 'Founded in Södertälje in 1891 building railway cars before merging into Scania-Vabis.',
    highlights: [
      'Started as Vabis making train wagons, then Maskinfabriks-aktiebolaget Scania making bicycles.',
      'Adopted the crowned red Griffin emblem from Skåne’s provincial coat of arms.',
    ],
  },
  'scania:1969': {
    eraTag: 'The V8 King of the Road',
    wikiPageTitle: 'Scania AB',
    imageCaption: 'Scania’s 1969 LB 140 introduced Europe’s strongest 14-liter V8 truck engine.',
    highlights: [
      'Delivered 350 HP and mountain-flattening torque at a time when rivals had ~250 HP.',
      'Launched a lifelong trucker fan club around Scania’s unmistakable V8 rumble.',
    ],
  },
  'scania:2017': {
    eraTag: 'Mine & Timber Toughness',
    wikiPageTitle: 'Scania',
    imageCaption: 'Scania XT construction series adds steel bumpers and dust-sealed heavy axles.',
    highlights: [
      'Engineered for quarries, Arctic logging roads, and steep mining haul routes.',
      'Modular cab and chassis system shares parts across 4x2 tractors to 10x4 dumpers.',
    ],
  },
  'scania:2019': {
    eraTag: 'Cabless Autonomous Hauler',
    wikiPageTitle: 'Autonomous truck',
    imageCaption: 'Scania AXL strips away the driver cab entirely for closed quarry operations.',
    highlights: [
      'Uses radar, LiDAR, cameras, and GPS inside mine sites where no steering wheel is needed.',
      'Combines self-driving brain with renewable biofuel-capable power.',
    ],
  },
  'scania:2020–Now': {
    eraTag: '770-HP V8 & Battery Big Rigs',
    wikiPageTitle: 'Scania R-series',
    imageCaption: '770 S V8 rules heavy hauling while electric BEV Scanias deliver silent city freight.',
    highlights: [
      '770 S produces a colossal 3,700 Nm of twisting torque to haul timber and cranes.',
      'Zero-emission electric tractors charge at megawatt highway stations.',
    ],
  },

  // ===== VOLVO =====
  'volvo:1927': {
    eraTag: 'Born For Winter Roads',
    wikiPageTitle: 'Volvo ÖV 4',
    imageCaption: 'First Volvo ("Jakob") rolled out of Gothenburg built to survive icy Scandinavian winters.',
    highlights: [
      'Started by Assar Gabrielsson and Gustaf Larson who prioritized safety above everything.',
      'Named "Volvo" — Latin for "I roll" — alongside the ancient iron chemical symbol.',
    ],
  },
  'volvo:1959': {
    eraTag: 'Greatest Gift in Car Safety',
    wikiPageTitle: 'Seat belt',
    imageCaption: 'Volvo engineer Nils Bohlin invented the modern V-shape 3-point seat belt.',
    highlights: [
      'Instead of charging royalties, Volvo opened the patent FREE to every rival carmaker!',
      'Estimated to have saved well over ONE MILLION human lives worldwide.',
    ],
  },
  'volvo:1966': {
    eraTag: 'Unstoppable 3.2-Million-Mile Car',
    wikiPageTitle: 'Volvo P1800',
    imageCaption: 'Teacher Irv Gordon drove his 1966 Volvo P1800S over 3.2 million miles!',
    highlights: [
      'Equivalent to circling the Earth’s equator over 128 times on the same original engine block.',
      'Earned the official Guinness World Record for highest-mileage non-commercial car.',
    ],
  },
  'volvo:2012': {
    eraTag: 'Precision Truck Steering',
    wikiPageTitle: 'Volvo FH',
    imageCaption: 'Two reversing Volvo FM/FH semi-trucks demonstrated razor-sharp Dynamic Steering.',
    highlights: [
      'Volvo Dynamic Steering pairs an electric motor with hydraulic power for effortless control.',
      'Automatic Emergency Braking can halt a 40-ton loaded truck before impact.',
    ],
  },
  'volvo:2024': {
    eraTag: 'LiDAR & 780-HP Aero Trucks',
    wikiPageTitle: 'Volvo EX90',
    imageCaption: 'Roof-mounted LiDAR scans 250 meters ahead while Volvo Trucks Aero slices wind drag.',
    highlights: [
      'EX90 adds laser LiDAR vision and interior occupant radar so nobody is ever overlooked.',
      'FH16 780 delivers 780 HP for heavy mountain logistics alongside electric heavy trucks.',
    ],
  },

  // ===== PONTIAC (Disappeared Legend) =====
  'pontiac:1926': {
    eraTag: 'Golden Companion Brand',
    wikiPageTitle: 'Pontiac (automobile)',
    imageCaption: 'Launched at the 1926 New York Auto Show as General Motors’ lively "Chief of the Sixes".',
    highlights: [
      'Named after the town of Pontiac, Michigan — and its smooth inline-6 engine beat pricier rivals.',
      'Outsold its parent Oakland brand within months and eventually replaced it.',
    ],
  },
  'pontiac:1964': {
    eraTag: 'The Muscle Car Spark',
    wikiPageTitle: 'Pontiac GTO',
    imageCaption: '1964 Pontiac GTO dropped a huge 389 V8 into a sleek mid-size Tempest body.',
    highlights: [
      'Masterminded by John DeLorean and Russell Gee against GM’s big-engine ban.',
      'Sold 32,000+ cars its first year and kicked off the 1960s American muscle car boom.',
    ],
  },
  'pontiac:1977–1982': {
    eraTag: 'Hollywood Legend',
    wikiPageTitle: 'Pontiac Firebird',
    imageCaption: 'Screaming Chicken hood Trans Am and black Knight Rider KITT conquered TV and movies.',
    highlights: [
      '1977 Smokey and the Bandit Trans Am became an instant pop-culture phenomenon.',
      '1982 Trans Am starred as talking AI super-car KITT with its glowing red scanner bar.',
    ],
  },
  'pontiac:1988': {
    eraTag: 'Futuristic Head-Up Concept',
    wikiPageTitle: 'Pontiac Banshee',
    imageCaption: '1988 Banshee IV concept previewed digital glass cockpits and sleek Camaro/Firebird curves.',
    highlights: [
      'Projected speed directly onto the windshield with an aerospace Head-Up Display.',
      'Wowed auto show crowds with split grilles and hidden aerodynamic headlights.',
    ],
  },
  'pontiac:2010': {
    eraTag: 'Final Roll-Off & Legacy',
    wikiPageTitle: 'Pontiac G6',
    imageCaption: 'After 84 years and 40+ million cars, the final white Pontiac G6 rolled off the line.',
    highlights: [
      'GM retired Pontiac during its 2009–2010 restructuring to focus on four core brands.',
      'GTOs, Firebirds, and Solstice roadsters remain prized classics at every weekend car show.',
    ],
  },
};
