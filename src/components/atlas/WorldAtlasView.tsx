import React, { useMemo, useState } from 'react';
import {
  Search,
  Sparkles,
  CheckCircle2,
  Star,
  Clock,
  Play,
  Shuffle,
  RotateCcw,
} from 'lucide-react';
import type {
  BrandSession,
  BrandStatus,
  PowertrainType,
  QuickPeekBrand,
  RegionId,
  VehicleTag,
} from '../../types/brand';
import { DEEP_BRANDS } from '../../data/brands';
import { QUICK_PEEK_BRANDS } from '../../data/quickPeekBrands';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/soundEngine';
import { QuickPeekModal } from './QuickPeekModal';
import { InteractiveWorldMap } from './InteractiveWorldMap';

interface WorldAtlasViewProps {
  onStartSession: (brandId: string) => void;
}

type StatusFilter = 'all' | 'deep' | 'active' | 'disappeared';
type TypeFilter =
  | 'all'
  | 'EV'
  | 'HEV-PHEV'
  | 'Off-Road 4x4'
  | 'Heavy Truck'
  | 'Supercar'
  | 'Legacy Classic'
  | 'Concept Car';

export const WorldAtlasView: React.FC<WorldAtlasViewProps> = ({
  onStartSession,
}) => {
  const { progress, resetBrandProgress } = useProgress();
  const [confirmResetId, setConfirmResetId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<'all' | RegionId>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [selectedQuickPeek, setSelectedQuickPeek] =
    useState<QuickPeekBrand | null>(null);
  const [spinHighlight, setSpinHighlight] = useState<string | null>(null);

  const totalBrands = DEEP_BRANDS.length + QUICK_PEEK_BRANDS.length;
  const disappearedCount =
    DEEP_BRANDS.filter((b) => b.status === 'disappeared').length +
    QUICK_PEEK_BRANDS.filter((b) => b.status === 'disappeared').length;

  const matchesFilters = (item: {
    name: string;
    country: string;
    region: RegionId;
    status: BrandStatus;
    vehicleTypes: VehicleTag[];
    powertrains: PowertrainType[];
    isDeep?: boolean;
  }) => {
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      if (
        !item.name.toLowerCase().includes(q) &&
        !item.country.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    if (regionFilter !== 'all' && item.region !== regionFilter) return false;
    if (statusFilter === 'deep' && !item.isDeep) return false;
    if (statusFilter === 'active' && item.status !== 'active') return false;
    if (statusFilter === 'disappeared' && item.status !== 'disappeared')
      return false;

    if (typeFilter !== 'all') {
      if (typeFilter === 'EV' && !item.powertrains.includes('EV')) return false;
      if (
        typeFilter === 'HEV-PHEV' &&
        !item.powertrains.includes('HEV') &&
        !item.powertrains.includes('PHEV')
      ) {
        return false;
      }
      if (
        typeFilter !== 'EV' &&
        typeFilter !== 'HEV-PHEV' &&
        !item.vehicleTypes.includes(typeFilter)
      ) {
        return false;
      }
    }
    return true;
  };

  const filteredDeep = useMemo(
    () => DEEP_BRANDS.filter((b) => matchesFilters({ ...b, isDeep: true })),
    [search, regionFilter, statusFilter, typeFilter]
  );

  const filteredQuick = useMemo(
    () => QUICK_PEEK_BRANDS.filter((b) => matchesFilters({ ...b, isDeep: false })),
    [search, regionFilter, statusFilter, typeFilter]
  );

  const handleSpinWheel = () => {
    soundEngine.playUnlockFanfare();
    const pick =
      DEEP_BRANDS[Math.floor(Math.random() * DEEP_BRANDS.length)];
    setSpinHighlight(pick.id);
    setTimeout(() => {
      onStartSession(pick.id);
    }, 650);
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/70 to-slate-900 border border-slate-700/80 p-5 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {totalBrands} Global Brands • {disappearedCount} Disappeared Time-Capsule Legends
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Explore Cars, Trucks & Mechanics Around the World!
            </h1>
            <p className="text-slate-300 text-sm sm:text-base">
              Pick one of the <strong className="text-amber-300">{DEEP_BRANDS.length} Full Interactive Sessions</strong> for a multi-stop mission with real photos, playable engine labs & quizzes — or tap any pin across the <strong className="text-sky-300">{QUICK_PEEK_BRANDS.length} Quick-Peek Atlas brands</strong>!
            </p>
          </div>

          <button
            type="button"
            onClick={handleSpinWheel}
            className="px-5 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-display font-bold text-base sm:text-lg shadow-xl flex items-center justify-center gap-2.5 cursor-pointer shrink-0 transition hover:scale-[1.02]"
          >
            <Shuffle className="w-5 h-5" />
            <span>Spin the Wheel! (Surprise Brand)</span>
          </button>
        </div>

        {/* Interactive Vector World Map with Pan & Zoom */}
        <InteractiveWorldMap
          deepBrands={filteredDeep}
          quickBrands={filteredQuick}
          completedBrandIds={progress.completedBrands}
          spinHighlightId={spinHighlight}
          onSelectDeep={(id) => onStartSession(id)}
          onSelectQuick={(brand) => setSelectedQuickPeek(brand)}
        />
      </section>

      {/* Filters Bar */}
      <section className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search any brand or country (e.g., Ferrari, Hongqi, Tata, China, Saab, EV)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-950 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', `All (${totalBrands})`],
                ['deep', `⭐ ${DEEP_BRANDS.length} Full Sessions`],
                ['disappeared', `⏳ Disappeared (${disappearedCount})`],
                ['active', '✅ Active Only'],
              ] as Array<[StatusFilter, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setStatusFilter(id);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  statusFilter === id
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Region + Type Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-xs font-bold text-slate-400 mr-1">Region:</span>
          {(['all', 'Asia', 'Europe', 'North America', 'Oceania & More'] as const).map(
            (r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setRegionFilter(r);
                }}
                className={`px-2.5 py-1 rounded-full text-xs font-bold border transition cursor-pointer ${
                  regionFilter === r
                    ? 'bg-sky-400 text-slate-950 border-sky-300'
                    : 'bg-slate-950 text-slate-300 border-slate-700 hover:border-slate-500'
                }`}
              >
                {r === 'all' ? 'All World' : r}
              </button>
            )
          )}

          <span className="text-xs font-bold text-slate-400 ml-2 mr-1">
            Type:
          </span>
          {(
            [
              ['all', 'All Types'],
              ['EV', '⚡ EV'],
              ['HEV-PHEV', '🔋 HEV / PHEV'],
              ['Off-Road 4x4', '🏔️ 4x4 Off-Road'],
              ['Heavy Truck', '🚛 Heavy Trucks'],
              ['Supercar', '🏎️ Supercars'],
              ['Legacy Classic', '🕰️ Classics'],
              ['Concept Car', '🛸 Concept Cars'],
            ] as Array<[TypeFilter, string]>
          ).map(([t, label]) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setTypeFilter(t);
              }}
              className={`px-2.5 py-1 rounded-full text-xs font-bold border transition cursor-pointer ${
                typeFilter === t
                  ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                  : 'bg-slate-950 text-slate-300 border-slate-700 hover:border-slate-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Deep Interactive Sessions Grid */}
      {filteredDeep.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <span>⭐ Interactive Brand Sessions</span>
              <span className="text-xs font-mono-tech px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40">
                {filteredDeep.length} Available
              </span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDeep.map((brand: BrandSession) => {
              const totalStops = brand.mechanicsLabId ? 7 : 6;
              const stopsDone = progress.completedPitStops[brand.id]?.length ?? 0;
              const isCompleted = progress.completedBrands.includes(brand.id);
              const hasProgress = stopsDone > 0 || isCompleted;
              const isConfirmingReset = confirmResetId === brand.id;
              return (
                <div
                  key={brand.id}
                  onClick={() => {
                    soundEngine.playClick();
                    onStartSession(brand.id);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      soundEngine.playClick();
                      onStartSession(brand.id);
                    }
                  }}
                  className="text-left group relative overflow-hidden rounded-3xl bg-slate-900 border-2 border-slate-700/80 hover:border-amber-400/80 p-5 transition hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between gap-3 shadow-lg"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{ backgroundColor: brand.accentPrimary }}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-1 rounded-full bg-slate-800 text-slate-200">
                        <span>{brand.flagEmoji}</span>
                        <span>{brand.country}</span>
                      </span>

                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-300 bg-emerald-500/20 px-2.5 py-1 rounded-full border border-emerald-400/40">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Mastered!
                        </span>
                      ) : brand.status === 'disappeared' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-rose-200 bg-rose-500/20 px-2.5 py-1 rounded-full border border-rose-400/40">
                          <Clock className="w-3.5 h-3.5" />
                          {brand.foundedYear}–{brand.defunctYear}
                        </span>
                      ) : (
                        <span className="text-xs font-mono-tech text-slate-400">
                          Est. {brand.foundedYear}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-300 transition">
                      {brand.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2">
                      {brand.superpowerTagline}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="flex flex-wrap gap-1">
                      {brand.mechanicsLabId && (
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40">
                          🔧 Lab
                        </span>
                      )}
                      {brand.powertrains.map((pt) => (
                        <span
                          key={pt}
                          className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-slate-800 text-sky-300 border border-slate-700"
                        >
                          {pt}
                        </span>
                      ))}
                      {brand.vehicleTypes.slice(0, 2).map((vt) => (
                        <span
                          key={vt}
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800/80 text-slate-300"
                        >
                          {vt}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
                      <span className="text-xs text-slate-400 font-semibold">
                        Pit Stops: {Math.min(stopsDone, totalStops)}/{totalStops}
                      </span>
                      <div className="flex items-center gap-2">
                        {hasProgress && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              soundEngine.playClick();
                              if (!isConfirmingReset) {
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
                              isConfirmingReset
                                ? 'bg-rose-500 text-white border-rose-300'
                                : 'bg-rose-500/15 hover:bg-rose-500/30 text-rose-200 border-rose-400/40'
                            }`}
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>{isConfirmingReset ? 'Confirm?' : 'Reset'}</span>
                          </button>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300 group-hover:translate-x-0.5 transition">
                          <Play className="w-3.5 h-3.5 fill-current" />
                          Start Mission
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Global Quick-Peek Encyclopedia Grid */}
      {filteredQuick.length > 0 && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <span>🌍 World Atlas Quick-Peek Encyclopedia</span>
              <span className="text-xs font-mono-tech px-2.5 py-1 rounded-full bg-sky-400/20 text-sky-300 border border-sky-400/40">
                {filteredQuick.length} Brands
              </span>
            </h2>
            <span className="text-xs text-slate-400">
              Tap any card to discover famous models, fun facts, or ⭐ wishlist it for a full session!
            </span>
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
                  className={`text-left p-3.5 rounded-2xl border transition hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between gap-2 ${
                    b.status === 'disappeared'
                      ? 'bg-rose-950/25 border-rose-500/35 hover:border-rose-400'
                      : 'bg-slate-900/80 border-slate-800 hover:border-sky-400/70'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-lg">{b.flagEmoji}</span>
                      {starred && (
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                      )}
                      {b.status === 'disappeared' && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-200">
                          {b.foundedYear}–{b.defunctYear}
                        </span>
                      )}
                    </div>
                    <div className="font-display font-bold text-base text-white leading-snug">
                      {b.name}
                    </div>
                    <div className="text-[11px] text-slate-400">{b.country}</div>
                  </div>
                  <div className="text-[11px] text-slate-300 line-clamp-2">
                    {b.specialty}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {filteredDeep.length === 0 && filteredQuick.length === 0 && (
        <div className="text-center py-14 bg-slate-900/70 border border-slate-800 rounded-3xl">
          <div className="text-4xl mb-2">🔍</div>
          <div className="font-display text-xl font-bold text-white">
            No brands matched those filters!
          </div>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setRegionFilter('all');
              setStatusFilter('all');
              setTypeFilter('all');
            }}
            className="mt-3 px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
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
