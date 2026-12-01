import React, { useState } from 'react';
import type { BrandSession } from '../../../types/brand';
import { soundEngine } from '../../../utils/soundEngine';

interface TimelineStopProps {
  brand: BrandSession;
}

export const TimelineStop: React.FC<TimelineStopProps> = ({ brand }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = brand.timeline[selectedIdx];

  return (
    <div className="space-y-5">
      <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              ⏳ Time Machine: How {brand.name} Made History
            </h3>
            <p className="text-sm text-slate-300">
              Tap each milestone year along the track to travel through time!
            </p>
          </div>
          <span className="font-mono-tech text-xs px-3 py-1 rounded-full bg-slate-800 text-amber-300 border border-slate-700">
            Milestone {selectedIdx + 1} of {brand.timeline.length}
          </span>
        </div>

        {/* Horizontal Year Selector */}
        <div className="flex gap-2 overflow-x-auto pb-3">
          {brand.timeline.map((item, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={item.year}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedIdx(idx);
                }}
                className={`shrink-0 px-4 py-3 rounded-2xl border-2 text-left transition cursor-pointer min-w-[130px] ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-lg scale-[1.02]'
                    : 'bg-slate-950/80 text-slate-200 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="text-xl mb-0.5">{item.emoji}</div>
                <div className="font-mono-tech text-xs font-extrabold">
                  {item.year}
                </div>
                <div className="text-xs font-bold line-clamp-1">
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Spotlight */}
        {active && (
          <div className="mt-4 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center text-4xl shrink-0">
              {active.emoji}
            </div>
            <div>
              <div className="font-mono-tech text-sm font-extrabold text-amber-400">
                YEAR {active.year}
              </div>
              <h4 className="font-display text-2xl font-bold text-white mt-0.5">
                {active.title}
              </h4>
              <p className="text-slate-200 text-sm sm:text-base mt-1.5 leading-relaxed">
                {active.description}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Special Explainer for Disappeared Brands */}
      {brand.disappearedStory && (
        <div className="bg-rose-950/35 border-2 border-rose-400/50 rounded-3xl p-5 sm:p-6 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-rose-300">
            🕰️ Time Capsule Mystery
          </div>
          <h4 className="font-display text-2xl font-bold text-white">
            {brand.disappearedStory.headline}
          </h4>
          <ul className="space-y-2 text-sm text-rose-100">
            {brand.disappearedStory.reasons.map((r) => (
              <li key={r} className="flex items-start gap-2">
                <span className="text-amber-300 font-bold">•</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <div className="bg-slate-950/60 border border-rose-400/30 rounded-2xl p-3.5 text-xs sm:text-sm text-amber-200">
            <strong>Today:</strong> {brand.disappearedStory.legacyToday}
          </div>
        </div>
      )}
    </div>
  );
};
