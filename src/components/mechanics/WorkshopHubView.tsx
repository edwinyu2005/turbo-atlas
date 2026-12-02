import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { MechanicsLabId } from '../../types/brand';
import { MECHANICS_LABS_LIST } from '../../data/mechanicsLabsMeta';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/soundEngine';
import { MechanicsLabHost } from './MechanicsLabHost';

export const WorkshopHubView: React.FC = () => {
  const { progress } = useProgress();
  const [selectedLab, setSelectedLab] = useState<MechanicsLabId | null>(null);

  if (!selectedLab) {
    return (
      <div className="space-y-5 max-w-6xl mx-auto">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Mechanics Lab
          </h1>
          <p className="text-sm text-[#c3c0b9]">
            Pick any of the {MECHANICS_LABS_LIST.length} interactive lessons to see how engines, CVTs, rotaries, air brakes, and EVs work!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MECHANICS_LABS_LIST.map((lab) => {
            const earned = progress.earnedBadges.includes(lab.badgeId);
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedLab(lab.id);
                }}
                className="group bg-[#302e2b] hover:bg-[#3a3733] border border-[#3f3d39] border-b-4 border-b-[#211f1c] rounded-2xl p-5 text-left flex flex-col justify-between gap-4 cursor-pointer transition"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="w-12 h-12 rounded-xl bg-[#262421] border border-[#3f3d39] flex items-center justify-center text-2xl">
                    {lab.badgeEmoji}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-lg bg-[#262421] border border-[#3f3d39] text-[11px] font-bold text-[#c3c0b9]">
                      {lab.difficulty}
                    </span>
                    {earned && (
                      <span className="px-2 py-1 rounded-lg bg-[#81b64c] text-white text-[11px] font-bold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Earned
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className="font-display text-lg font-bold text-white group-hover:text-[#95cc5c] transition leading-snug">
                    {lab.shortTitle}
                  </h2>
                  <p className="text-xs text-[#c3c0b9] mt-1 line-clamp-2 leading-relaxed">
                    {lab.summary}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#81b64c]">
                  <span>Open Simulator</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-6xl mx-auto">
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          setSelectedLab(null);
        }}
        className="chess-btn-neutral px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All {MECHANICS_LABS_LIST.length} Labs</span>
      </button>

      <MechanicsLabHost labId={selectedLab} />
    </div>
  );
};
