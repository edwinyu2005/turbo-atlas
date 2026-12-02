import React, { useMemo } from 'react';
import { Play, Shuffle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { DEEP_BRANDS, DEEP_BRANDS_BY_ID } from '../../data/brands';
import { VERIFIED_MEDIA } from '../../data/verifiedMedia';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/soundEngine';
import type { AppTab } from '../layout/SidebarNav';

interface HomeHubViewProps {
  onStartBrand: (brandId: string) => void;
  onNavigateTab: (tab: AppTab) => void;
}

const FEATURED_FALLBACK_IDS = [
  'ferrari',
  'toyota',
  'tesla',
  'porsche',
  'scania',
  'nissan',
  'mazda',
  'lamborghini',
];

export const HomeHubView: React.FC<HomeHubViewProps> = ({
  onStartBrand,
  onNavigateTab,
}) => {
  const { progress, rank } = useProgress();

  // Pick in-progress brand first, otherwise first uncompleted featured brand, otherwise Ferrari
  const heroBrand = useMemo(() => {
    const inProgress = DEEP_BRANDS.find((b) => {
      const stops = progress.completedPitStops[b.id]?.length ?? 0;
      const done = progress.completedBrands.includes(b.id);
      return stops > 0 && !done;
    });
    if (inProgress) return inProgress;

    const nextFeatured = FEATURED_FALLBACK_IDS.map((id) => DEEP_BRANDS_BY_ID[id]).find(
      (b) => b && !progress.completedBrands.includes(b.id)
    );
    if (nextFeatured) return nextFeatured;

    const anyUncompleted = DEEP_BRANDS.find(
      (b) => !progress.completedBrands.includes(b.id)
    );
    return anyUncompleted ?? DEEP_BRANDS[0];
  }, [progress.completedPitStops, progress.completedBrands]);

  const heroTotalStops = heroBrand.mechanicsLabId ? 7 : 6;
  const heroStopsDone = Math.min(
    heroTotalStops,
    progress.completedPitStops[heroBrand.id]?.length ?? 0
  );
  const heroHasStarted = heroStopsDone > 0;
  const heroCar = heroBrand.flagships[2] ?? heroBrand.flagships[0];
  const heroPhoto = VERIFIED_MEDIA[heroCar.id]?.imageUrl || VERIFIED_MEDIA[heroBrand.flagships[0].id]?.imageUrl;

  const quickPicks = useMemo(() => {
    const picks = ['toyota', 'tesla', 'porsche', 'scania', 'nissan', 'bmw', 'ford', 'byd']
      .map((id) => DEEP_BRANDS_BY_ID[id])
      .filter((b): b is NonNullable<typeof b> => Boolean(b) && b.id !== heroBrand.id);
    return picks.slice(0, 4);
  }, [heroBrand.id]);

  const handleSurprise = () => {
    soundEngine.playUnlockFanfare();
    const uncompleted = DEEP_BRANDS.filter(
      (b) => !progress.completedBrands.includes(b.id) && b.id !== heroBrand.id
    );
    const pool = uncompleted.length > 0 ? uncompleted : DEEP_BRANDS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    onStartBrand(pick.id);
  };

  const doorways: Array<{
    tab: AppTab;
    emoji: string;
    title: string;
    subtitle: string;
  }> = [
    {
      tab: 'explore',
      emoji: '🗺️',
      title: 'Explore Brands',
      subtitle: `${DEEP_BRANDS.length} Makers & Interactive World Map`,
    },
    {
      tab: 'play',
      emoji: '🏁',
      title: 'Play & Race',
      subtitle: 'Drag Strip, Highway, Hill Climb & Card Showdown',
    },
    {
      tab: 'learn',
      emoji: '🔧',
      title: 'Mechanics Lab',
      subtitle: '11 Hands-On Engine, CVT & Rotary Sims',
    },
    {
      tab: 'garage',
      emoji: '🏆',
      title: 'My Garage',
      subtitle: 'Trading Cards, World Passport & Badges',
    },
  ];

  return (
    <div className="space-y-7 max-w-5xl mx-auto">
      {/* Slim Calm Status Line */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
            Ready to drive, Explorer?
          </h1>
          <p className="text-sm text-[#c3c0b9] mt-0.5">
            {rank.emoji} <strong className="text-[#e6a82e]">{rank.title}</strong> •{' '}
            {progress.completedBrands.length} / {DEEP_BRANDS.length} Brands Mastered •{' '}
            {progress.unlockedCards.length} Cards
          </p>
        </div>
      </div>

      {/* Main 2-Column Stage (Chess.com Board-Left / Doorways-Right) */}
      <div className="grid lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Featured / Continue Mission Card */}
        <section className="lg:col-span-7 chess-card p-5 flex flex-col justify-between gap-4 shadow-xl">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#98948c]">
                {heroHasStarted ? 'Continue Mission' : 'Featured Brand'}
              </span>
              <span className="text-xs font-mono-tech text-[#c3c0b9]">
                {heroBrand.flagEmoji} {heroBrand.country}
              </span>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#211f1c] border border-[#3f3d39]">
              {heroPhoto ? (
                <img
                  src={heroPhoto}
                  alt={`${heroBrand.name} ${heroCar.name}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-5xl">
                  {heroBrand.flagEmoji}
                </div>
              )}
              <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-[#211f1c]/90 border border-[#3f3d39] text-xs font-bold text-white">
                {heroCar.name}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                {heroBrand.flagEmoji} {heroBrand.name}
              </h2>
              <p className="text-sm text-[#c3c0b9] mt-1 line-clamp-2">
                {heroBrand.superpowerTagline}
              </p>
            </div>

            {/* Clean Progress Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-[#c3c0b9]">
                <span>
                  {heroHasStarted
                    ? `Pit Stop ${heroStopsDone} of ${heroTotalStops}`
                    : `${heroTotalStops} Pit Stops`}
                </span>
                <span className="font-mono-tech text-[#81b64c]">
                  {Math.round((heroStopsDone / heroTotalStops) * 100)}%
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-[#211f1c] overflow-hidden border border-[#3f3d39]">
                <div
                  className="h-full bg-[#81b64c] transition-all duration-300"
                  style={{ width: `${Math.max(heroHasStarted ? 10 : 0, (heroStopsDone / heroTotalStops) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Primary + Secondary Tactile Buttons */}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onStartBrand(heroBrand.id);
              }}
              className="flex-1 chess-btn-green py-3.5 px-5 rounded-xl font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>{heroHasStarted ? 'Continue Mission' : 'Start Mission'}</span>
            </button>

            <button
              type="button"
              onClick={handleSurprise}
              className="chess-btn-neutral py-3.5 px-4 rounded-xl font-display font-bold text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              <Shuffle className="w-4 h-4 text-[#c3c0b9]" />
              <span>Surprise Me!</span>
            </button>
          </div>
        </section>

        {/* Right: 4 Big Calm Chess.com-Style Doorway Tiles */}
        <section className="lg:col-span-5 flex flex-col gap-3">
          {doorways.map((item) => (
            <button
              key={item.tab}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigateTab(item.tab);
              }}
              className="flex-1 group bg-[#302e2b] hover:bg-[#3a3733] border border-[#3f3d39] border-b-4 border-b-[#211f1c] rounded-2xl p-4 text-left flex items-center justify-between gap-3 cursor-pointer transition"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-[#262421] border border-[#3f3d39] flex items-center justify-center text-2xl shrink-0">
                  {item.emoji}
                </div>
                <div className="min-w-0">
                  <div className="font-display text-lg font-bold text-white group-hover:text-[#95cc5c] transition truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#c3c0b9] truncate">
                    {item.subtitle}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#98948c] group-hover:text-white group-hover:translate-x-0.5 transition shrink-0" />
            </button>
          ))}
        </section>
      </div>

      {/* Below the Fold: One Calm Row of 4 Photo-First Quick Picks */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-white">
            Pick Up & Explore
          </h3>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onNavigateTab('explore');
            }}
            className="text-sm font-bold text-[#81b64c] hover:text-[#95cc5c] inline-flex items-center gap-1 cursor-pointer"
          >
            <span>See All {DEEP_BRANDS.length} Brands</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {quickPicks.map((brand) => {
            const totalStops = brand.mechanicsLabId ? 7 : 6;
            const doneStops = Math.min(
              totalStops,
              progress.completedPitStops[brand.id]?.length ?? 0
            );
            const mastered = progress.completedBrands.includes(brand.id);
            const leadCar = brand.flagships[1] ?? brand.flagships[0];
            const photoUrl =
              VERIFIED_MEDIA[leadCar.id]?.imageUrl ||
              VERIFIED_MEDIA[brand.flagships[0].id]?.imageUrl;

            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onStartBrand(brand.id);
                }}
                className="group bg-[#302e2b] hover:bg-[#3a3733] border border-[#3f3d39] rounded-2xl overflow-hidden text-left cursor-pointer transition flex flex-col justify-between"
              >
                <div className="relative w-full aspect-[16/10] bg-[#211f1c]">
                  {photoUrl && (
                    <img
                      src={photoUrl}
                      alt={brand.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-300"
                    />
                  )}
                  {mastered && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-[#211f1c]/90 text-[#81b64c] text-[10px] font-bold inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Done
                    </span>
                  )}
                </div>
                <div className="p-3 space-y-2">
                  <div className="flex items-center gap-1.5 font-display font-bold text-base text-white truncate">
                    <span>{brand.flagEmoji}</span>
                    <span className="truncate">{brand.name}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#211f1c] overflow-hidden">
                    <div
                      className="h-full bg-[#81b64c] transition-all"
                      style={{ width: `${(doneStops / totalStops) * 100}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
