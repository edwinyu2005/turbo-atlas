import React from 'react';
import { Star, X, ExternalLink } from 'lucide-react';
import type { QuickPeekBrand } from '../../types/brand';
import { useProgress } from '../../context/ProgressContext';
import { QUICK_PEEK_WIKI_LINKS } from '../../data/quickPeekWikiLinks';
import { QUICK_PEEK_HERO_SPECS } from '../../data/quickPeekHeroSpecs';
import { soundEngine } from '../../utils/soundEngine';
import { PowertrainPill } from '../common/PowertrainPill';

interface QuickPeekModalProps {
  brand: QuickPeekBrand;
  onClose: () => void;
}

export const QuickPeekModal: React.FC<QuickPeekModalProps> = ({
  brand,
  onClose,
}) => {
  const { progress, toggleWishlist } = useProgress();
  const isStarred = progress.wishlistBrands.includes(brand.id);
  const heroSpec = QUICK_PEEK_HERO_SPECS[brand.id];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-slate-900 border-2 border-slate-700 rounded-3xl p-6 shadow-2xl space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-3xl">{brand.flagEmoji}</span>
              <span className="text-xs font-extrabold uppercase px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-600">
                {brand.country} • {brand.region}
              </span>
              {brand.status === 'disappeared' ? (
                <span className="text-xs font-extrabold uppercase px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/50">
                  ⏳ Time Capsule ({brand.foundedYear}–{brand.defunctYear})
                </span>
              ) : (
                <span className="text-xs font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/50">
                  Since {brand.foundedYear}
                </span>
              )}
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {brand.name}
            </h3>
            <p className="text-sm font-semibold text-amber-300 mt-0.5">
              {brand.specialty}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {brand.powertrains.map((pt) => (
            <PowertrainPill key={pt} powertrain={pt} />
          ))}
          {brand.vehicleTypes.map((vt) => (
            <PowertrainPill key={vt} tag={vt} />
          ))}
        </div>

        <div className="bg-slate-950/75 border border-slate-800 rounded-2xl p-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
            🏆 Famous Models to Know
          </div>
          <div className="flex flex-wrap gap-2">
            {brand.famousModels.map((m) => (
              <span
                key={m}
                className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-100 text-xs font-bold border border-slate-700"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        {heroSpec && (
          <div className="bg-slate-950/90 border border-sky-500/35 rounded-2xl p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
                📊 Key Specs: {heroSpec.heroModel} ({heroSpec.year})
              </div>
              <span className="text-[11px] font-bold text-slate-300 bg-slate-800 px-2 py-0.5 rounded-full">
                {heroSpec.drivetrain}
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-center">
              <div className="bg-slate-900 rounded-xl p-2">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Top Speed</div>
                <div className="font-mono-tech text-xs font-bold text-sky-300">
                  {heroSpec.topSpeedMph} mph
                </div>
                <div className="text-[9px] text-slate-400">
                  {Math.round(heroSpec.topSpeedMph * 1.609)} km/h
                </div>
              </div>
              <div className="bg-slate-900 rounded-xl p-2">
                <div className="text-[10px] text-slate-400 font-bold uppercase">0–60 mph</div>
                <div className="font-mono-tech text-xs font-bold text-emerald-300">
                  {heroSpec.zeroToSixtySec === null ? 'Heavy Haul' : `${heroSpec.zeroToSixtySec}s`}
                </div>
              </div>
              <div className="bg-slate-900 rounded-xl p-2">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Power</div>
                <div className="font-mono-tech text-xs font-bold text-white">
                  {heroSpec.horsepower.toLocaleString()} HP
                </div>
              </div>
              <div className="bg-slate-900 rounded-xl p-2">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Torque</div>
                <div className="font-mono-tech text-xs font-bold text-amber-300">
                  {heroSpec.torqueNm.toLocaleString()} Nm
                </div>
              </div>
              <div className="bg-slate-900 rounded-xl p-2">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Weight</div>
                <div className="font-mono-tech text-xs font-bold text-purple-300">
                  {heroSpec.weightTons} t
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-amber-400/10 border border-amber-400/30 rounded-2xl p-4 text-sm text-amber-100 leading-relaxed">
          <strong className="text-amber-300">🤯 Quick-Peek Fun Fact:</strong>{' '}
          {brand.funFact}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              toggleWishlist(brand.id);
            }}
            className={`flex-1 py-3 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 border transition cursor-pointer ${
              isStarred
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-slate-800 text-amber-300 border-amber-400/40 hover:bg-slate-700'
            }`}
          >
            <Star className={`w-4 h-4 ${isStarred ? 'fill-current' : ''}`} />
            {isStarred ? 'Starred for Next Full Session!' : 'Star for Next Full Session'}
          </button>

          {QUICK_PEEK_WIKI_LINKS[brand.id] && (
            <a
              href={QUICK_PEEK_WIKI_LINKS[brand.id]}
              target="_blank"
              rel="noreferrer"
              className="py-3 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-1.5 bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 border border-sky-400/40 transition"
            >
              <span>Wikipedia</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
