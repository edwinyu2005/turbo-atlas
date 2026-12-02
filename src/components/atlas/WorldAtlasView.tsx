import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Globe2,
  MapPin,
  RotateCcw,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import type { BrandSession, QuickPeekBrand, RegionId } from '../../types/brand';
import { DEEP_BRANDS } from '../../data/brands';
import { QUICK_PEEK_BRANDS } from '../../data/quickPeekBrands';
import { VERIFIED_MEDIA } from '../../data/verifiedMedia';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/soundEngine';
import { QuickPeekModal } from './QuickPeekModal';
import { InteractiveWorldMap } from './InteractiveWorldMap';

interface WorldAtlasViewProps {
  onStartSession: (brandId: string) => void;
}

type ExploreTab = 'browse' | 'map' | 'encyclopedia';
type CategoryId =
  | 'all'
  | 'supercars'
  | 'trucks'
  | 'ev'
  | 'offroad'
  | 'europe'
  | 'asia'
  | 'americas'
  | 'disappeared';

interface ExploreCategory {
  id: CategoryId;
  title: string;
  subtitle: string;
  emoji: string;
  previewImageId: string;
  match: (b: BrandSession) => boolean;
}

const CATEGORIES: ExploreCategory[] = [
  {
    id: 'all',
    title: 'All 50 Full Missions',
    subtitle: 'Every full interactive brand story',
    emoji: '⭐',
    previewImageId: 'ferrari-sf90',
    match: () => true,
  },
  {
    id: 'supercars',
    title: 'Supercars & Hypercars',
    subtitle: '200+ mph speed & aero rockets',
    emoji: '🏎️',
    previewImageId: 'lamborghini-revuelto',
    match: (b) =>
      b.vehicleTypes.includes('Supercar') || b.vehicleTypes.includes('Hypercar'),
  },
  {
    id: 'trucks',
    title: 'Heavy Trucks',
    subtitle: 'Big rigs, air brakes & diesel torque',
    emoji: '🚛',
    previewImageId: 'scania-770s',
    match: (b) => b.vehicleTypes.includes('Heavy Truck'),
  },
  {
    id: 'ev',
    title: 'Electric & Hybrids',
    subtitle: 'Battery swaps, EV torque & Prius',
    emoji: '⚡',
    previewImageId: 'tesla-model-s-plaid',
    match: (b) =>
      b.powertrains.includes('EV') ||
      b.powertrains.includes('HEV') ||
      b.powertrains.includes('PHEV'),
  },
  {
    id: 'offroad',
    title: '4x4 & Off-Road',
    subtitle: 'Trail climbers & diff locks',
    emoji: '🏔️',
    previewImageId: 'jeep-wrangler-rubicon',
    match: (b) => b.vehicleTypes.includes('Off-Road 4x4'),
  },
  {
    id: 'europe',
    title: 'Europe Makers',
    subtitle: 'Italy, Germany, UK, France, Sweden',
    emoji: '🇪🇺',
    previewImageId: 'porsche-gt3rs',
    match: (b) => b.region === 'Europe',
  },
  {
    id: 'asia',
    title: 'Asia Makers',
    subtitle: 'Japan, China, South Korea, India',
    emoji: '🌏',
    previewImageId: 'toyota-2000gt',
    match: (b) => b.region === 'Asia',
  },
  {
    id: 'americas',
    title: 'North America',
    subtitle: 'Muscle, pickups, EV pioneers',
    emoji: '🌎',
    previewImageId: 'ford-gt40',
    match: (b) => b.region === 'North America',
  },
  {
    id: 'disappeared',
    title: 'Time Capsule Legends',
    subtitle: 'Historic retired brands (Pontiac, Saab, DMC)',
    emoji: '⏳',
    previewImageId: 'delorean-dmc12',
    match: (b) => b.status === 'disappeared',
  },
];

export const WorldAtlasView: React.FC<WorldAtlasViewProps> = ({
  onStartSession,
}) => {
  const { progress, resetBrandProgress } = useProgress();
  const [tab, setTab] = useState<ExploreTab>('browse');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [search, setSearch] = useState('');
  const [encyRegion, setEncyRegion] = useState<'all' | RegionId>('all');
  const [encySearch, setEncySearch] = useState('');
  const [confirmResetId, setConfirmResetId] = useState<string | null>(null);
  const [selectedQuickPeek, setSelectedQuickPeek] =
    useState<QuickPeekBrand | null>(null);

  const totalBrands = DEEP_BRANDS.length + QUICK_PEEK_BRANDS.length;

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory) ?? null;

  const categoryBrands = useMemo(() => {
    if (!activeCategoryObj) return [];
    const q = search.trim().toLowerCase();
    return DEEP_BRANDS.filter((b) => {
      if (!activeCategoryObj.match(b)) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.country.toLowerCase().includes(q)
      );
    });
  }, [activeCategoryObj, search]);

  const filteredQuick = useMemo(() => {
    const q = encySearch.trim().toLowerCase();
    return QUICK_PEEK_BRANDS.filter((b) => {
      if (encyRegion !== 'all' && b.region !== encyRegion) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.country.toLowerCase().includes(q) ||
        b.specialty.toLowerCase().includes(q)
      );
    });
  }, [encyRegion, encySearch]);

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      {/* Header + 3 Calm Layer-2 Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Explore Brands
          </h1>
          <p className="text-sm text-[#c3c0b9]">
            {DEEP_BRANDS.length} full interactive missions + {QUICK_PEEK_BRANDS.length} World Encyclopedia makers ({totalBrands} total)
          </p>
        </div>

        <div className="inline-flex bg-[#211f1c] border border-[#3f3d39] rounded-xl p-1 gap-1 self-start">
          {(
            [
              ['browse', '📚 Browse', <Sparkles className="w-4 h-4" />],
              ['map', '🗺️ World Map', <MapPin className="w-4 h-4" />],
              ['encyclopedia', `🌍 Quick-Peek (${QUICK_PEEK_BRANDS.length})`, <Globe2 className="w-4 h-4" />],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setTab(id);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                tab === id
                  ? 'bg-[#81b64c] text-white shadow'
                  : 'text-[#c3c0b9] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: Layered Browse Brands (Doorways -> Clean Brand Photo Grid) */}
      {tab === 'browse' && (
        <>
          {!activeCategoryObj ? (
            /* Layer 2a: 9 Friendly Category Doorways */
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES.map((cat) => {
                const count = DEEP_BRANDS.filter(cat.match).length;
                const imgUrl = VERIFIED_MEDIA[cat.previewImageId]?.imageUrl;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSearch('');
                      setSelectedCategory(cat.id);
                    }}
                    className="group bg-[#302e2b] hover:bg-[#3a3733] border border-[#3f3d39] border-b-4 border-b-[#211f1c] rounded-2xl overflow-hidden text-left cursor-pointer transition flex flex-col justify-between"
                  >
                    <div className="relative h-36 w-full bg-[#211f1c] overflow-hidden">
                      {imgUrl && (
                        <img
                          src={imgUrl}
                          alt={cat.title}
                          loading="lazy"
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition duration-300"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#302e2b] via-transparent to-transparent" />
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-lg bg-[#211f1c]/90 border border-[#3f3d39] font-mono-tech text-xs font-bold text-[#81b64c]">
                        {count}
                      </span>
                    </div>

                    <div className="p-4 flex items-center gap-3">
                      <span className="text-2xl shrink-0">{cat.emoji}</span>
                      <div className="min-w-0">
                        <div className="font-display text-lg font-bold text-white group-hover:text-[#95cc5c] transition truncate">
                          {cat.title}
                        </div>
                        <div className="text-xs text-[#c3c0b9] truncate">
                          {cat.subtitle}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            /* Layer 2b: Selected Category Grid */
            <div className="space-y-4">
              <div className="bg-[#302e2b] border border-[#3f3d39] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedCategory(null);
                    }}
                    className="chess-btn-neutral px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>All Categories</span>
                  </button>
                  <div>
                    <h2 className="font-display text-xl font-bold text-white flex items-center gap-1.5">
                      <span>{activeCategoryObj.emoji}</span>
                      <span>{activeCategoryObj.title}</span>
                    </h2>
                    <p className="text-xs text-[#98948c]">
                      {categoryBrands.length} brand{categoryBrands.length === 1 ? '' : 's'} shown
                    </p>
                  </div>
                </div>

                <div className="relative sm:w-72">
                  <Search className="w-4 h-4 text-[#98948c] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filter brand or country..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#211f1c] border border-[#3f3d39] text-sm text-white placeholder:text-[#98948c] focus:outline-none focus:border-[#81b64c]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {categoryBrands.map((brand) => {
                  const totalStops = brand.mechanicsLabId ? 7 : 6;
                  const stopsDone = Math.min(
                    totalStops,
                    progress.completedPitStops[brand.id]?.length ?? 0
                  );
                  const isCompleted = progress.completedBrands.includes(brand.id);
                  const hasProgress = stopsDone > 0 || isCompleted;
                  const isConfirming = confirmResetId === brand.id;
                  const leadCar = brand.flagships[1] ?? brand.flagships[0];
                  const photoUrl =
                    VERIFIED_MEDIA[leadCar.id]?.imageUrl ||
                    VERIFIED_MEDIA[brand.flagships[0].id]?.imageUrl;

                  return (
                    <div
                      key={brand.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        soundEngine.playClick();
                        onStartSession(brand.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          soundEngine.playClick();
                          onStartSession(brand.id);
                        }
                      }}
                      className="group bg-[#302e2b] hover:bg-[#3a3733] border border-[#3f3d39] hover:border-[#81b64c]/70 rounded-2xl overflow-hidden text-left cursor-pointer transition flex flex-col justify-between shadow-lg"
                    >
                      {/* Clean Flagship Car Photo */}
                      <div className="relative h-40 w-full bg-[#211f1c] overflow-hidden">
                        {photoUrl && (
                          <img
                            src={photoUrl}
                            alt={brand.name}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-300"
                          />
                        )}
                        <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-[#211f1c]/90 border border-[#3f3d39] text-xs font-bold text-[#f5f3ef]">
                          {brand.flagEmoji} {brand.country}
                        </div>

                        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                          {brand.mechanicsLabId && (
                            <span className="px-2 py-1 rounded-lg bg-[#211f1c]/90 border border-[#3f3d39] text-[11px] font-bold text-[#e6a82e]">
                              🔧 Lab
                            </span>
                          )}
                          {isCompleted && (
                            <span className="px-2 py-1 rounded-lg bg-[#81b64c] text-white text-[11px] font-bold inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              Done
                            </span>
                          )}
                          {!isCompleted && brand.status === 'disappeared' && (
                            <span className="px-2 py-1 rounded-lg bg-[#211f1c]/90 border border-[#d64545]/50 text-[#f5b7b7] text-[11px] font-bold inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {brand.foundedYear}–{brand.defunctYear}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Minimal Info + Progress + Reset */}
                      <div className="p-4 space-y-3">
                        <div>
                          <h3 className="font-display text-xl font-bold text-white group-hover:text-[#95cc5c] transition">
                            {brand.name}
                          </h3>
                          <p className="text-xs text-[#c3c0b9] mt-0.5 line-clamp-2">
                            {brand.superpowerTagline}
                          </p>
                        </div>

                        <div className="space-y-2 pt-1">
                          <div className="h-1.5 rounded-full bg-[#211f1c] overflow-hidden">
                            <div
                              className="h-full bg-[#81b64c] transition-all"
                              style={{ width: `${(stopsDone / totalStops) * 100}%` }}
                            />
                          </div>

                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#98948c] font-semibold">
                              Pit Stops: {stopsDone}/{totalStops}
                            </span>

                            <div className="flex items-center gap-2">
                              {hasProgress && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    soundEngine.playClick();
                                    if (!isConfirming) {
                                      setConfirmResetId(brand.id);
                                      window.setTimeout(() => {
                                        setConfirmResetId((cur) =>
                                          cur === brand.id ? null : cur
                                        );
                                      }, 4000);
                                    } else {
                                      resetBrandProgress(brand.id);
                                      setConfirmResetId(null);
                                    }
                                  }}
                                  className={`px-2 py-1 rounded-lg text-[11px] font-bold border inline-flex items-center gap-1 cursor-pointer transition ${
                                    isConfirming
                                      ? 'bg-[#d64545] text-white border-[#d64545]'
                                      : 'bg-[#262421] hover:bg-[#d64545]/20 text-[#f5b7b7] border-[#3f3d39]'
                                  }`}
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  <span>{isConfirming ? 'Confirm?' : 'Reset'}</span>
                                </button>
                              )}
                              <span className="font-bold text-[#81b64c]">
                                Open →
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      {/* TAB 2: Uncluttered Interactive World Map */}
      {tab === 'map' && (
        <section className="chess-card p-4 sm:p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Interactive Automotive World Map
              </h2>
              <p className="text-xs text-[#c3c0b9]">
                Tap any gold pin to launch a full mission, or any blue/red dot for a Quick-Peek fact card!
              </p>
            </div>
          </div>
          <InteractiveWorldMap
            deepBrands={DEEP_BRANDS}
            quickBrands={QUICK_PEEK_BRANDS}
            completedBrandIds={progress.completedBrands}
            spinHighlightId={null}
            onSelectDeep={(id) => onStartSession(id)}
            onSelectQuick={(brand) => setSelectedQuickPeek(brand)}
          />
        </section>
      )}

      {/* TAB 3: Quick-Peek World Encyclopedia (93 Additional Makers) */}
      {tab === 'encyclopedia' && (
        <section className="space-y-4">
          <div className="bg-[#302e2b] border border-[#3f3d39] rounded-2xl p-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#98948c] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={encySearch}
                onChange={(e) => setEncySearch(e.target.value)}
                placeholder="Search any Quick-Peek brand or country (e.g., Maserati, Polestar, Rimac, Saab)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#211f1c] border border-[#3f3d39] text-sm text-white placeholder:text-[#98948c] focus:outline-none focus:border-[#81b64c]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['all', 'Asia', 'Europe', 'North America', 'Oceania & More'] as const).map(
                (r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setEncyRegion(r);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      encyRegion === r
                        ? 'bg-[#81b64c] text-white'
                        : 'bg-[#262421] text-[#c3c0b9] border border-[#3f3d39] hover:text-white'
                    }`}
                  >
                    {r === 'all' ? 'All Regions' : r}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredQuick.map((b) => {
              const starred = progress.wishlistBrands.includes(b.id);
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedQuickPeek(b);
                  }}
                  className="text-left p-3.5 rounded-2xl bg-[#302e2b] hover:bg-[#3a3733] border border-[#3f3d39] hover:border-[#81b64c]/60 transition cursor-pointer flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-lg">{b.flagEmoji}</span>
                      {starred && (
                        <Star className="w-3.5 h-3.5 text-[#e6a82e] fill-current" />
                      )}
                      {b.status === 'disappeared' && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#211f1c] text-[#f5b7b7]">
                          {b.foundedYear}–{b.defunctYear}
                        </span>
                      )}
                    </div>
                    <div className="font-display font-bold text-base text-white leading-snug">
                      {b.name}
                    </div>
                    <div className="text-[11px] text-[#98948c]">{b.country}</div>
                  </div>
                  <div className="text-[11px] text-[#c3c0b9] line-clamp-2">
                    {b.specialty}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {selectedQuickPeek && (
        <QuickPeekModal
          brand={selectedQuickPeek}
          onClose={() => setSelectedQuickPeek(null)}
        />
      )}
    </div>
  );
};
