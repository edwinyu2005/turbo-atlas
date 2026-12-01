import React, { useEffect, useState } from 'react';
import { soundEngine } from '../../utils/soundEngine';

const GEAR_PRESETS = [
  {
    gear: '1st (Crawler Low)',
    ratio: 11.4,
    driverTeeth: 10,
    drivenTeeth: 24,
    speedMph: 7,
    wheelTorqueNm: 26500,
    bestFor: 'Climbing steep snowy quarry hills with 60 tons!',
  },
  {
    gear: '4th (City Pull)',
    ratio: 4.2,
    driverTeeth: 14,
    drivenTeeth: 18,
    speedMph: 26,
    wheelTorqueNm: 11800,
    bestFor: 'Accelerating onto busy boulevards smoothly.',
  },
  {
    gear: '12th (Overdrive)',
    ratio: 0.8,
    driverTeeth: 22,
    drivenTeeth: 12,
    speedMph: 62,
    wheelTorqueNm: 2960,
    bestFor: 'Cruising calmly on flat highways saving fuel!',
  },
];

export const GearRatiosLab: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [angle, setAngle] = useState(0);
  const preset = GEAR_PRESETS[idx];

  useEffect(() => {
    let raf = 0;
    let last: number | null = null;
    const step = (now: number) => {
      const dt = last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      setAngle((a) => (a + dt * 160) % 360);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const driverR = 22 + idx * 9;
  const drivenR = 54 - idx * 12;
  const drivenSpeedRatio = driverR / drivenR;

  return (
    <div className="grid gap-5 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 bg-slate-950/90 border border-slate-700 rounded-2xl p-4">
        <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
          <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/40">
            Ratio {preset.ratio}:1
          </span>
          <span className="font-mono-tech text-xs text-amber-300 font-bold">
            Engine: 1,500 RPM → Truck Speed: {preset.speedMph} MPH
          </span>
        </div>

        <svg viewBox="0 0 340 185" className="w-full max-w-md mx-auto">
          {/* Driver Gear (Engine Side) */}
          <g transform={`translate(115, 92) rotate(${angle})`}>
            <circle cx="0" cy="0" r={driverR} fill="#1d4ed8" stroke="#93c5fd" strokeWidth="4" strokeDasharray="8 6" />
            <circle cx="0" cy="0" r={driverR * 0.4} fill="#0f172a" />
            <line x1={-driverR + 4} y1="0" x2={driverR - 4} y2="0" stroke="#e0f2fe" strokeWidth="3" />
          </g>
          <text x="115" y="168" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="bold">
            ENGINE GEAR
          </text>

          {/* Driven Gear (Wheel Side - spins opposite direction!) */}
          <g transform={`translate(${115 + driverR + drivenR - 2}, 92) rotate(${-angle * drivenSpeedRatio})`}>
            <circle cx="0" cy="0" r={drivenR} fill="#dc2626" stroke="#fca5a5" strokeWidth="4" strokeDasharray="10 6" />
            <circle cx="0" cy="0" r={drivenR * 0.35} fill="#0f172a" />
            <line x1={-drivenR + 4} y1="0" x2={drivenR - 4} y2="0" stroke="#fee2e2" strokeWidth="3" />
          </g>
          <text x={115 + driverR + drivenR - 2} y="168" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="bold">
            WHEEL GEAR
          </text>
        </svg>

        <div className="grid grid-cols-2 gap-3 mt-2">
          <div className="bg-slate-900 rounded-xl p-3 text-center">
            <div className="text-xs text-slate-400">Wheel Twisting Torque</div>
            <div className="font-mono-tech text-lg font-bold text-amber-300">
              {preset.wheelTorqueNm.toLocaleString()} Nm
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl p-3 text-center">
            <div className="text-xs text-slate-400">Truck Speed</div>
            <div className="font-mono-tech text-lg font-bold text-sky-300">
              {preset.speedMph} MPH
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-3">
        <div className="text-sm font-bold text-slate-200">Shift Heavy Truck Gearbox:</div>
        {GEAR_PRESETS.map((g, i) => (
          <button
            key={g.gear}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setIdx(i);
            }}
            className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer ${
              idx === i
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg'
                : 'bg-slate-800/80 text-slate-200 border-slate-700 hover:border-slate-500'
            }`}
          >
            <div className="font-bold text-sm">{g.gear}</div>
            <div className={`text-xs mt-0.5 ${idx === i ? 'text-slate-900' : 'text-slate-400'}`}>
              {g.bestFor}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
