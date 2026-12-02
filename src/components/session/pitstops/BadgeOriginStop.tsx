import React, { useState } from 'react';
import { Volume2, Clock } from 'lucide-react';
import type { BrandSession } from '../../../types/brand';
import { REAL_AUDIO_CLIPS } from '../../../data/audioCredits';
import { soundEngine } from '../../../utils/soundEngine';
import { PowertrainPill } from '../../common/PowertrainPill';

interface BadgeOriginStopProps {
  brand: BrandSession;
}

export const BadgeOriginStop: React.FC<BadgeOriginStopProps> = ({ brand }) => {
  const [revving, setRevving] = useState(false);

  const handleRev = () => {
    setRevving(true);
    soundEngine.playEngineRev(brand.soundProfile);
    setTimeout(() => setRevving(false), 1050);
  };

  return (
    <div className="space-y-5">
      <div
        className={`relative overflow-hidden rounded-3xl border-2 p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 ${
          revving ? 'animate-rumble' : ''
        }`}
        style={{ borderColor: `${brand.accentPrimary}88` }}
      >
        <div
          className="absolute -right-12 -top-12 w-56 h-56 rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ backgroundColor: brand.accentPrimary }}
        />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-600 text-xs font-extrabold text-white">
                <span className="text-lg">{brand.flagEmoji}</span>
                <span>{brand.country}</span>
              </span>

              <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold text-amber-300">
                Crest: {brand.badgeText}
              </span>

              {brand.status === 'disappeared' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/25 border border-rose-400 text-xs font-extrabold text-rose-200">
                  <Clock className="w-3.5 h-3.5" />
                  Time Capsule Legend ({brand.foundedYear}–{brand.defunctYear})
                </span>
              )}
            </div>

            <div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
                {brand.name}
              </h2>
              <p className="text-sm font-mono-tech text-slate-400 mt-1">
                Say it like: <span className="text-amber-300 font-bold">"{brand.pronunciation}"</span>
              </p>
            </div>

            <p className="text-base sm:text-lg font-bold text-sky-200">
              {brand.superpowerTagline}
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {brand.heroSummary}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {brand.powertrains.map((pt) => (
                <PowertrainPill key={pt} powertrain={pt} />
              ))}
              {brand.vehicleTypes.map((vt) => (
                <PowertrainPill key={vt} tag={vt} />
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 shrink-0">
            {REAL_AUDIO_CLIPS[brand.soundProfile] ? (
              <>
                <button
                  type="button"
                  onClick={handleRev}
                  className="w-full sm:w-56 py-5 px-5 rounded-3xl font-display font-bold text-lg text-slate-950 shadow-xl flex flex-col items-center gap-1.5 cursor-pointer transition hover:scale-105 active:scale-95"
                  style={{
                    background: `linear-gradient(135deg, ${brand.accentPrimary}, ${brand.accentSecondary})`,
                  }}
                >
                  <Volume2 className="w-8 h-8" />
                  <span>{revving ? 'VROOOOM!' : 'Press to Start Engine!'}</span>
                  <span className="text-[11px] font-sans font-extrabold uppercase opacity-80">
                    Real {brand.soundProfile.toUpperCase()} Recording
                  </span>
                </button>
                <div className="text-[10px] text-slate-400 text-center max-w-[14rem] leading-tight">
                  🎧 {REAL_AUDIO_CLIPS[brand.soundProfile].title.replace(/\s*\([^)]*\)\.\w+$/, '')}
                </div>
              </>
            ) : (
              <div className="w-full sm:w-56 py-5 px-5 rounded-3xl bg-slate-950/90 border-2 border-emerald-400/50 text-center flex flex-col items-center gap-1.5 shadow-xl">
                <div className="text-3xl">⚡</div>
                <div className="font-display font-bold text-base text-emerald-300">
                  Whisper-Quiet Electric Drive
                </div>
                <div className="text-[11px] text-slate-300 leading-snug">
                  Zero pistons, zero exhaust noise — pure silent magnetic torque!
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4-Dial Quick Stats Dashboard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {brand.quickStats.map((stat) => (
          <div
            key={stat.label}
            className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-4 flex items-center gap-3"
          >
            <div className="text-3xl">{stat.emoji}</div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase">
                {stat.label}
              </div>
              <div className="font-display text-2xl font-bold text-white leading-tight">
                {stat.value}
              </div>
              {stat.unit && (
                <div className="text-[11px] font-semibold text-amber-300">
                  {stat.unit}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
