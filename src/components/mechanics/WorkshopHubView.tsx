import React, { useState } from 'react';
import { Wrench } from 'lucide-react';
import type { MechanicsLabId } from '../../types/brand';
import { MECHANICS_LABS_LIST } from '../../data/mechanicsLabsMeta';
import { soundEngine } from '../../utils/soundEngine';
import { MechanicsLabHost } from './MechanicsLabHost';

export const WorkshopHubView: React.FC = () => {
  const [selectedLab, setSelectedLab] = useState<MechanicsLabId>('four-stroke');

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-700 rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-2xl bg-amber-400/20 text-amber-300">
            <Wrench className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Free-Play Mechanics Workshop
            </h2>
            <p className="text-sm text-slate-300">
              Pick any of the {MECHANICS_LABS_LIST.length} interactive engineering labs to test pistons, turbos, 4x4 diff locks, CVTs, Wankel rotaries, air brakes, hybrids, and EVs!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {MECHANICS_LABS_LIST.map((lab) => {
            const active = selectedLab === lab.id;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedLab(lab.id);
                }}
                className={`px-3.5 py-2.5 rounded-2xl text-sm font-bold border transition cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg'
                    : 'bg-slate-950/70 text-slate-200 border-slate-700 hover:border-slate-500'
                }`}
              >
                <span>{lab.badgeEmoji}</span>
                <span>{lab.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      <MechanicsLabHost labId={selectedLab} />
    </div>
  );
};
