export type PowertrainType =
  | 'ICE-Gas'
  | 'ICE-Diesel'
  | 'HEV'
  | 'PHEV'
  | 'EV'
  | 'FCEV';

export type VehicleTag =
  | 'Supercar'
  | 'Hypercar'
  | 'Heavy Truck'
  | 'Off-Road 4x4'
  | 'Everyday Icon'
  | 'Legacy Classic'
  | 'Concept Car'
  | 'Electric Bus'
  | 'Muscle Car'
  | 'Luxury';

export type MechanicsLabId =
  | 'four-stroke'
  | 'diesel-vs-gas'
  | 'turbo-boost'
  | 'four-by-four'
  | 'aero-wind-tunnel'
  | 'air-brakes'
  | 'gear-ratios'
  | 'hybrid-hev'
  | 'electric-ev'
  | 'cvt-transmission'
  | 'rotary-wankel';

export type RegionId = 'Europe' | 'Asia' | 'North America' | 'Oceania & More';

export type BrandStatus = 'active' | 'disappeared';

export type SoundProfile =
  | 'v12'
  | 'diesel'
  | 'flat6'
  | 'v8'
  | 'ev'
  | 'hybrid'
  | 'muscle';

export type SilhouetteType =
  | 'supercar'
  | 'truck'
  | 'offroad'
  | 'classic'
  | 'concept'
  | 'bus'
  | 'sedan';

export interface VehicleSpecs {
  horsepower: number;
  torqueNm: number;
  topSpeedMph: number;
  zeroToSixtySec: number; // lower is faster!
  weightTons: number;
}

export interface FlagshipVehicle {
  id: string;
  brandId: string;
  brandName: string;
  name: string;
  year: string;
  tagline: string;
  powertrain: PowertrainType;
  tags: VehicleTag[];
  wikiPageTitle: string; // Used by media fetch script to get real Wikimedia photo
  imageUrl: string;
  imageFallbackType: SilhouetteType;
  imageAttribution: string;
  specs: VehicleSpecs;
  kidScaleFact: string;
  isConcept?: boolean;
  isClassic?: boolean;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  emoji: string;
  eraTag?: string;
  wikiPageTitle?: string;
  imageCaption?: string;
  highlights?: string[];
  references?: ReferenceLink[];
}

export interface QuickStatDial {
  label: string;
  value: string;
  unit?: string;
  emoji: string;
}

export interface BrandVideoClip {
  youtubeId: string;
  title: string;
  caption: string;
  duration: string;
  highlights: string[];
}

export interface FunFactCard {
  id: string;
  emoji: string;
  front: string;
  back: string;
}

export interface SpotterClue {
  title: string;
  detail: string;
  emoji: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface ReferenceLink {
  title: string;
  url: string;
  source: string;
  emoji: string;
  description: string;
}

export interface BrandSession {
  id: string;
  name: string;
  pronunciation: string;
  country: string;
  countryCode: string;
  flagEmoji: string;
  region: RegionId;
  /** Percentage coordinates on our custom SVG World Map (x: 0-100, y: 0-100) */
  mapCoords: { x: number; y: number };
  foundedYear: number;
  defunctYear?: number;
  status: BrandStatus;
  accentPrimary: string;
  accentSecondary: string;
  badgeText: string;
  superpowerTagline: string;
  heroSummary: string;
  soundProfile: SoundProfile;
  vehicleTypes: VehicleTag[];
  powertrains: PowertrainType[];
  quickStats: QuickStatDial[];
  timeline: TimelineEvent[];
  disappearedStory?: {
    headline: string;
    reasons: string[];
    legacyToday: string;
  };
  flagships: FlagshipVehicle[];
  mechanicsLabId?: MechanicsLabId;
  mechanicsBrandTieIn?: string;
  videos: BrandVideoClip[];
  funFacts: FunFactCard[];
  spotterGuide: {
    logoStory: string;
    clues: SpotterClue[];
  };
  quiz: QuizQuestion[];
}

export interface QuickPeekBrand {
  id: string;
  name: string;
  country: string;
  flagEmoji: string;
  region: RegionId;
  mapCoords: { x: number; y: number };
  foundedYear: number;
  defunctYear?: number;
  status: BrandStatus;
  specialty: string;
  famousModels: string[];
  vehicleTypes: VehicleTag[];
  powertrains: PowertrainType[];
  funFact: string;
}

export interface UserProgress {
  completedPitStops: Record<string, number[]>;
  completedBrands: string[];
  unlockedCards: string[];
  earnedBadges: string[];
  wishlistBrands: string[];
  xp: number;
  showdownWins: number;
  soundEnabled: boolean;
  readAloudEnabled: boolean;
  showVideos: boolean;
}

export type ShowdownStatKey =
  | 'topSpeedMph'
  | 'horsepower'
  | 'torqueNm'
  | 'zeroToSixtySec'
  | 'weightTons';
