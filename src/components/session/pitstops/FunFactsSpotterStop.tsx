import React, { useState } from 'react';
import { Eye } from 'lucide-react';
import type { BrandSession } from '../../../types/brand';
import { BRAND_FURTHER_READING } from '../../../data/furtherReading';
import { soundEngine } from '../../../utils/soundEngine';
import { FurtherReadingGrid } from '../../common/FurtherReadingGrid';

interface FunFactsSpotterStopProps {
  brand: BrandSession;
}

export const FunFactsSpotterStop: React.FC<FunFactsSpotterStopProps> = ({
  brand,
}) => {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    soundEngine.playClick();
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* 3D Flip Fun Facts */}
      <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="font-display text-2xl font-bold text-white">
            🤯 "No Way!" Fun Fact Flip-Cards
          </h3>
          <p className="text-sm text-slate-300">
            Tap any mystery card to flip it over and reveal the secret answer!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {brand.funFacts.map((fact) => {
            const isFlipped = !!flipped[fact.id];
            return (
              <button
                key={fact.id}
                type="button"
                onClick={() => toggleFlip(fact.id)}
                className="perspective-1000 h-48 text-left cursor-pointer group"
              >
                <div
                  className={`relative w-full h-full transition-transform duration-500 preserve-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 border-2 border-slate-700 group-hover:border-amber-400/70 p-5 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl">{fact.emoji}</span>
                      <span className="text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300">
                        Tap to Flip ↻
                      </span>
                    </div>
                    <div className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                      {fact.front}
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-gradient-to-br from-amber-500/20 via-slate-900 to-slate-950 border-2 border-amber-400 p-5 flex flex-col justify-between">
                    <div className="text-xs font-extrabold uppercase text-amber-300">
                      {fact.emoji} Secret Revealed!
                    </div>
                    <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                      {fact.back}
                    </p>
                    <div className="text-[10px] text-slate-400 text-right">
                      Tap to flip back
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Real-World Road Spotter Guide */}
      <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              👀 Real-World Road Spotter’s Guide
            </h3>
            <p className="text-sm text-slate-300">
              Next time you’re riding in the car, here’s how to spot a {brand.name} from far away!
            </p>
          </div>
        </div>

        <div className="bg-slate-950/85 border border-slate-800 rounded-2xl p-4 text-sm text-sky-100">
          <strong className="text-amber-300">🛡️ Badge Secret:</strong>{' '}
          {brand.spotterGuide.logoStory}
        </div>

        <div className="grid md:grid-cols-3 gap-3">
          {brand.spotterGuide.clues.map((clue) => (
            <div
              key={clue.title}
              className="bg-slate-950/75 border border-slate-800 rounded-2xl p-4"
            >
              <div className="text-2xl mb-1">{clue.emoji}</div>
              <div className="font-display font-bold text-white text-base">
                {clue.title}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                {clue.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Further Reading & Museum Links */}
      <FurtherReadingGrid
        title={`📚 Explore More About ${brand.name}`}
        subtitle="Dive deeper with official brand museums, historic stories, and engineering articles!"
        links={BRAND_FURTHER_READING[brand.id] ?? []}
      />
    </div>
  );
};
