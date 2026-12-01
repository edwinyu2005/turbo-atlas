import React, { useState } from 'react';
import type { FlagshipVehicle } from '../../types/brand';
import { soundEngine } from '../../utils/soundEngine';

interface FlagshipCompareChartProps {
  flagships: FlagshipVehicle[];
  accentColor: string;
}

type MetricKey = 'horsepower' | 'torqueNm' | 'topSpeedMph' | 'weightTons';

const METRICS: Array<{
  key: MetricKey;
  label: string;
  unit: string;
  emoji: string;
  note: string;
}> = [
  {
    key: 'horsepower',
    label: 'Horsepower',
    unit: 'HP',
    emoji: '🐎',
    note: 'How fast the engine can do work — great for high speed!',
  },
  {
    key: 'torqueNm',
    label: 'Torque (Twist)',
    unit: 'Nm',
    emoji: '💪',
    note: 'Pure twisting muscle — great for launches & hauling heavy loads!',
  },
  {
    key: 'topSpeedMph',
    label: 'Top Speed',
    unit: 'MPH',
    emoji: '🚀',
    note: 'Maximum speed on a flat track or highway!',
  },
  {
    key: 'weightTons',
    label: 'Weight / Haul Class',
    unit: 'Tons',
    emoji: '⚖️',
    note: 'Compare featherweight race classics against heavy trucks & buses!',
  },
];

export const FlagshipCompareChart: React.FC<FlagshipCompareChartProps> = ({
  flagships,
  accentColor,
}) => {
  const [metric, setMetric] = useState<MetricKey>('horsepower');
  const activeMeta = METRICS.find((m) => m.key === metric)!;

  const maxVal = Math.max(
    1,
    ...flagships.map((v) => v.specs[metric])
  );

  return (
    <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="font-display text-xl font-bold text-white">
            📊 Live Numbers Lab: Compare This Brand’s Models!
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">{activeMeta.note}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {METRICS.map((m) => (
            <button
              key={m.key}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMetric(m.key);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                metric === m.key
                  ? 'bg-amber-400 text-slate-950 border-amber-300'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-500'
              }`}
            >
              {m.emoji} {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {flagships.map((car) => {
          const val = car.specs[metric];
          const pct = Math.max(4, Math.round((val / maxVal) * 100));
          return (
            <div key={car.id} className="space-y-1">
              <div className="flex justify-between text-xs sm:text-sm font-bold">
                <span className="text-slate-100">
                  {car.name}{' '}
                  <span className="text-slate-400 font-normal">({car.year})</span>
                </span>
                <span className="font-mono-tech text-amber-300">
                  {val.toLocaleString()} {activeMeta.unit}
                </span>
              </div>
              <div className="h-5 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${accentColor}, #fbbf24)`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
