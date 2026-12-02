import React, { useState } from 'react';
import { Star, Lock, RotateCcw } from 'lucide-react';
import { ALL_FLAGSHIP_CARDS, DEEP_BRANDS } from '../../data/brands';
import { FLAGSHIP_EXTRA_SPECS } from '../../data/flagshipExtraSpecs';
import { QUICK_PEEK_BRANDS } from '../../data/quickPeekBrands';
import { MECHANICS_LABS_LIST } from '../../data/mechanicsLabsMeta';
import { DRIVER_RANKS, useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/soundEngine';
import { SmartVehicleImage } from '../common/SmartVehicleImage';

interface GaragePassportViewProps {
  onStartBrand: (brandId: string) => void;
}

export const GaragePassportView: React.FC<GaragePassportViewProps> = ({
  onStartBrand,
}) => {
  const { progress, rank, resetBrandProgress } = useProgress();
  const [subTab, setSubTab] = useState<'cards' | 'passport' | 'badges'>('cards');
  const [flippedCard, setFlippedCard] = useState<Record<string, boolean>>({});
  const [confirmResetId, setConfirmResetId] = useState<string | null>(null);

  const unlockedSet = new Set(progress.unlockedCards);
  const unlockedList = ALL_FLAGSHIP_CARDS.filter((c) => unlockedSet.has(c.id));

  const nextRank = DRIVER_RANKS.find((r) => r.minXp > progress.xp);
  const xpProgressPct = nextRank
    ? Math.min(
        100,
        Math.round(
          ((progress.xp - rank.minXp) / (nextRank.minXp - rank.minXp)) * 100
        )
      )
    : 100;

  const wishlisted = QUICK_PEEK_BRANDS.filter((b) =>
    progress.wishlistBrands.includes(b.id)
  );

  return (
    <div className="space-y-6">
      {/* Driver Rank Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900 border border-amber-400/40 rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-400/20 border-2 border-amber-400 flex items-center justify-center text-4xl">
              {rank.emoji}
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Current Driver Rank
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {rank.title}
              </h2>
              <div className="text-xs text-slate-300 mt-0.5">
                {progress.xp} XP • {progress.completedBrands.length}/{DEEP_BRANDS.length} Brands Mastered •{' '}
                {progress.showdownWins} Showdown Wins
              </div>
            </div>
          </div>

          <div className="w-full md:w-72 space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-slate-300">
              <span>{nextRank ? `Next: ${nextRank.title}` : 'Max Rank Reached!'}</span>
              <span className="font-mono-tech text-amber-300">{xpProgressPct}%</span>
            </div>
            <div className="h-3.5 bg-slate-950 rounded-full overflow-hidden border border-slate-700">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500"
                style={{ width: `${xpProgressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Sub-tabs */}
        <div className="flex flex-wrap gap-2 mt-5">
          {(
            [
              ['cards', `🃏 Trading Cards (${unlockedList.length}/${ALL_FLAGSHIP_CARDS.length})`],
              ['passport', `🛂 World Passport (${progress.completedBrands.length}/${DEEP_BRANDS.length})`],
              ['badges', `🏅 Badges & Wishlist (${progress.earnedBadges.length})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSubTab(id);
              }}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                subTab === id
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                  : 'bg-slate-950/75 text-slate-300 border-slate-700 hover:border-slate-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: Collectible Trading Cards */}
      {subTab === 'cards' && (
        <div className="space-y-4">
          {unlockedList.length === 0 ? (
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 text-center space-y-3">
              <div className="text-5xl">🔒</div>
              <h3 className="font-display text-2xl font-bold text-white">
                Your Garage Is Waiting!
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Complete any brand’s Interactive Mission to unlock all 4 of its glossy collectible Flagship Cards!
              </p>
              <button
                type="button"
                onClick={() => onStartBrand('ferrari')}
                className="px-5 py-3 rounded-2xl bg-amber-400 text-slate-950 font-display font-bold text-sm cursor-pointer"
              >
                Start With Ferrari Mission!
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {unlockedList.map((card) => {
                const isFlipped = !!flippedCard[card.id];
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setFlippedCard((p) => ({ ...p, [card.id]: !p[card.id] }));
                    }}
                    className="perspective-1000 h-[23rem] text-left cursor-pointer"
                  >
                    <div
                      className={`relative w-full h-full transition-transform duration-500 preserve-3d ${
                        isFlipped ? 'rotate-y-180' : ''
                      }`}
                    >
                      {/* Front */}
                      <div className="absolute inset-0 backface-hidden bg-slate-900 border-2 border-amber-400/60 rounded-3xl p-4 flex flex-col justify-between shadow-xl">
                        <SmartVehicleImage vehicle={card} className="h-40" />
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-amber-300 uppercase">
                              {card.brandName}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                              Tap to Flip ↻
                            </span>
                          </div>
                          <div className="font-display text-xl font-bold text-white leading-tight">
                            {card.name}
                          </div>
                          <div className="flex flex-wrap gap-1.5 text-[11px] font-mono-tech pt-0.5">
                            <span className="px-2 py-0.5 rounded-lg bg-slate-800 text-sky-300 font-bold">
                              🚀 {card.specs.topSpeedMph} mph
                            </span>
                            <span className="px-2 py-0.5 rounded-lg bg-slate-800 text-emerald-300 font-bold">
                              ⏱️ {card.specs.zeroToSixtySec >= 50 ? `Max ${card.specs.topSpeedMph}` : `${card.specs.zeroToSixtySec}s`}
                            </span>
                            <span className="px-2 py-0.5 rounded-lg bg-slate-800 text-amber-300 font-bold">
                              🐎 {card.specs.horsepower} HP
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Back */}
                      <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-950 border-2 border-amber-400 rounded-3xl p-4 flex flex-col justify-between">
                        <div>
                          <div className="text-xs font-extrabold text-amber-300 uppercase">
                            {card.brandName} • {card.powertrain}
                          </div>
                          <div className="font-display text-lg font-bold text-white mb-2">
                            {card.name}
                          </div>
                          <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                            <div className="bg-slate-950/75 rounded-xl p-2">
                              <div className="text-slate-400">Top Speed</div>
                              <div className="font-mono-tech font-bold text-sky-300">
                                {card.specs.topSpeedMph} mph
                              </div>
                            </div>
                            <div className="bg-slate-950/75 rounded-xl p-2">
                              <div className="text-slate-400">0–60 mph</div>
                              <div className="font-mono-tech font-bold text-emerald-300">
                                {card.specs.zeroToSixtySec >= 50 ? '—' : `${card.specs.zeroToSixtySec}s`}
                              </div>
                            </div>
                            <div className="bg-slate-950/75 rounded-xl p-2">
                              <div className="text-slate-400">Power</div>
                              <div className="font-mono-tech font-bold text-white">
                                {card.specs.horsepower} HP
                              </div>
                            </div>
                            <div className="bg-slate-950/75 rounded-xl p-2">
                              <div className="text-slate-400">Torque</div>
                              <div className="font-mono-tech font-bold text-amber-300">
                                {card.specs.torqueNm} Nm
                              </div>
                            </div>
                            <div className="bg-slate-950/75 rounded-xl p-2">
                              <div className="text-slate-400">Weight</div>
                              <div className="font-mono-tech font-bold text-purple-300">
                                {card.specs.weightTons} t
                              </div>
                            </div>
                            <div className="bg-slate-950/75 rounded-xl p-2">
                              <div className="text-slate-400">Drive</div>
                              <div className="font-bold text-slate-100 truncate">
                                {FLAGSHIP_EXTRA_SPECS[card.id]?.drivetrain ?? card.powertrain}
                              </div>
                            </div>
                          </div>
                          {FLAGSHIP_EXTRA_SPECS[card.id] && (
                            <div className="text-[11px] text-slate-300 mt-2">
                              ⚙️ {FLAGSHIP_EXTRA_SPECS[card.id].engine}
                            </div>
                          )}
                        </div>
                        <p className="text-[11px] text-amber-100 bg-amber-400/10 border border-amber-400/30 rounded-xl p-2.5 leading-snug">
                          {card.kidScaleFact}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: World Passport */}
      {subTab === 'passport' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DEEP_BRANDS.map((brand) => {
            const stamped = progress.completedBrands.includes(brand.id);
            const hasStops = (progress.completedPitStops[brand.id]?.length ?? 0) > 0;
            const confirming = confirmResetId === brand.id;
            return (
              <div
                key={brand.id}
                role="button"
                tabIndex={0}
                onClick={() => onStartBrand(brand.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onStartBrand(brand.id);
                  }
                }}
                className={`p-5 rounded-3xl border-2 text-left transition cursor-pointer flex items-center justify-between gap-3 ${
                  stamped
                    ? 'bg-emerald-950/30 border-emerald-400 shadow-lg'
                    : 'bg-slate-900/75 border-slate-800 hover:border-slate-600 opacity-85'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{brand.flagEmoji}</div>
                  <div>
                    <div className="font-display text-lg font-bold text-white">
                      {brand.name}
                    </div>
                    <div className="text-xs text-slate-400">
                      {brand.country} • {brand.region}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  {stamped ? (
                    <div className="px-3 py-1 rounded-full bg-emerald-400 text-slate-950 text-xs font-black uppercase -rotate-6 shadow">
                      STAMPED ✓
                    </div>
                  ) : (
                    <Lock className="w-5 h-5 text-slate-500" />
                  )}
                  {(stamped || hasStops) && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        soundEngine.playClick();
                        if (!confirming) {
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
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border inline-flex items-center gap-1 cursor-pointer ${
                        confirming
                          ? 'bg-rose-500 text-white border-rose-300'
                          : 'bg-rose-500/15 hover:bg-rose-500/30 text-rose-200 border-rose-400/40'
                      }`}
                    >
                      <RotateCcw className="w-2.5 h-2.5" />
                      <span>{confirming ? 'Confirm?' : 'Reset'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: Mechanic Badges & Wishlist */}
      {subTab === 'badges' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {MECHANICS_LABS_LIST.map((lab) => {
              const earned = progress.earnedBadges.includes(lab.badgeId);
              return (
                <div
                  key={lab.id}
                  className={`p-4 rounded-2xl border flex items-center gap-3 ${
                    earned
                      ? 'bg-amber-400/15 border-amber-400 text-white'
                      : 'bg-slate-900/60 border-slate-800 text-slate-500'
                  }`}
                >
                  <div className="text-3xl">{earned ? lab.badgeEmoji : '🔒'}</div>
                  <div>
                    <div className="font-display font-bold text-base">
                      {lab.badgeName}
                    </div>
                    <div className="text-xs opacity-80">{lab.shortTitle}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400 fill-current" />
              <h3 className="font-display text-xl font-bold text-white">
                Starred Brands for Future Sessions ({wishlisted.length})
              </h3>
            </div>
            {wishlisted.length === 0 ? (
              <p className="text-sm text-slate-400">
                Tap any Quick-Peek brand on the World Atlas map and press ⭐ Star to save favorites here!
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {wishlisted.map((b) => (
                  <span
                    key={b.id}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 border border-amber-400/40 text-sm font-bold text-amber-200"
                  >
                    {b.flagEmoji} {b.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
