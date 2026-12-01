import React, { useState } from 'react';
import { soundEngine } from '../../utils/soundEngine';

type DriveMode = '2wd' | '4hi' | '4lo-lock';

export const FourByFourLab: React.FC = () => {
  const [mode, setMode] = useState<DriveMode>('2wd');
  const [climbProgress, setClimbProgress] = useState(25);

  const selectMode = (next: DriveMode) => {
    soundEngine.playClick();
    setMode(next);
    if (next === '2wd') setClimbProgress(25);
    if (next === '4hi') setClimbProgress(58);
    if (next === '4lo-lock') {
      soundEngine.playCorrect();
      setClimbProgress(94);
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 bg-slate-950/90 border border-slate-700 rounded-2xl p-4">
        <svg viewBox="0 0 360 195" className="w-full max-w-lg mx-auto">
          {/* Sky & Hill */}
          <path d="M 0 165 L 115 160 L 210 115 L 360 72 L 360 195 L 0 195 Z" fill="#3f2e21" />
          {/* Mud Patch */}
          <ellipse cx="145" cy="145" rx="45" ry="12" fill="#78350f" stroke="#92400e" strokeWidth="2" />
          <text x="145" y="176" fill="#fbbf24" fontSize="10" textAnchor="middle" fontWeight="bold">
            SLIPPERY MUD & BOULDERS
          </text>
          {/* Boulders */}
          <circle cx="230" cy="112" r="14" fill="#64748b" />
          <circle cx="265" cy="98" r="16" fill="#475569" />

          {/* Truck positioned by climbProgress */}
          {(() => {
            const tx = 45 + (climbProgress / 100) * 215;
            const ty = 122 - (climbProgress / 100) * 58;
            const tilt = climbProgress > 35 ? -18 : -4;
            return (
              <g transform={`translate(${tx}, ${ty}) rotate(${tilt})`}>
                {/* Body */}
                <rect x="0" y="0" width="76" height="28" rx="6" fill="#65a30d" stroke="#bef264" strokeWidth="2" />
                <rect x="16" y="-16" width="36" height="18" rx="4" fill="#84cc16" />
                <rect x="22" y="-12" width="24" height="10" rx="2" fill="#bae6fd" />
                {/* Rear Wheel */}
                <circle
                  cx="16"
                  cy="30"
                  r="13"
                  fill="#0f172a"
                  stroke={mode === '2wd' ? '#ef4444' : '#22c55e'}
                  strokeWidth="4"
                />
                {/* Front Wheel */}
                <circle
                  cx="60"
                  cy="30"
                  r="13"
                  fill="#0f172a"
                  stroke={mode === '2wd' ? '#64748b' : '#22c55e'}
                  strokeWidth="4"
                />
                {mode === '2wd' && (
                  <text x="16" y="54" fill="#fca5a5" fontSize="9" fontWeight="bold" textAnchor="middle">
                    SPINNING!
                  </text>
                )}
                {mode === '4lo-lock' && (
                  <text x="38" y="-22" fill="#fde047" fontSize="10" fontWeight="bold" textAnchor="middle">
                    🔒 ALL 4 WHEELS LOCKED!
                  </text>
                )}
              </g>
            );
          })()}
        </svg>

        <div className="mt-2 bg-slate-900 rounded-xl p-3 text-sm text-slate-200">
          {mode === '2wd' && '❌ Stuck! In 2WD, the loose rear tire in mud steals all the power and spins helplessly.'}
          {mode === '4hi' && '⚠️ Better! Power goes to all 4 wheels, but steep boulders still make spinning tires lose grip.'}
          {mode === '4lo-lock' && '🏆 SUMMIT REACHED! 4-Low multiplies climbing torque 3x, and Diff Locks force all 4 tires to grip together!'}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-3">
        <div className="text-sm font-bold text-slate-200">Shift Drivetrain Mode:</div>
        <button
          type="button"
          onClick={() => selectMode('2wd')}
          className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer ${
            mode === '2wd'
              ? 'bg-rose-500/20 border-rose-400 text-white'
              : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-slate-500'
          }`}
        >
          <div className="font-bold">1. 2WD (Highway Mode)</div>
          <div className="text-xs opacity-85">Only 2 rear wheels push — great on pavement, tricky in mud!</div>
        </button>

        <button
          type="button"
          onClick={() => selectMode('4hi')}
          className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer ${
            mode === '4hi'
              ? 'bg-amber-500/20 border-amber-400 text-white'
              : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-slate-500'
          }`}
        >
          <div className="font-bold">2. 4-High (Snow & Dirt)</div>
          <div className="text-xs opacity-85">Sends power to front AND rear axles for gravel roads.</div>
        </button>

        <button
          type="button"
          onClick={() => selectMode('4lo-lock')}
          className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer ${
            mode === '4lo-lock'
              ? 'bg-emerald-500/25 border-emerald-400 text-white shadow-lg'
              : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-slate-500'
          }`}
        >
          <div className="font-bold">3. 4-Low + Diff Lock 🔒</div>
          <div className="text-xs opacity-85">Crawler gear torque + locked axles force every wheel to pull!</div>
        </button>
      </div>
    </div>
  );
};
