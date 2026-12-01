import React, { useEffect, useState } from 'react';
import { soundEngine } from '../../utils/soundEngine';

export const ElectricEvLab: React.FC = () => {
  const [throttle, setThrottle] = useState(55); // -50 (regen brake) to +100 (launch)
  const [rotorDeg, setRotorDeg] = useState(0);

  const isRegen = throttle < 0;
  const speedMph = Math.max(0, Math.round((Math.max(0, throttle) / 100) * 185));
  const instantTorquePct = throttle === 0 ? 0 : isRegen ? 65 : 100;

  useEffect(() => {
    let raf = 0;
    let last: number | null = null;
    const step = (now: number) => {
      const dt = last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      const spinSpeed = throttle === 0 ? 0 : isRegen ? 140 : 120 + throttle * 7;
      setRotorDeg((d) => (d + dt * spinSpeed) % 360);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [throttle, isRegen]);

  return (
    <div className="grid gap-5 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 bg-slate-950/90 border border-slate-700 rounded-2xl p-4">
        <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
          <span
            className={`text-xs font-bold uppercase px-3 py-1 rounded-full border ${
              isRegen
                ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50'
                : 'bg-sky-500/20 text-sky-200 border-sky-400/50'
            }`}
          >
            {isRegen
              ? '♻️ REGEN BRAKING → CHARGING BATTERY'
              : throttle === 0
                ? '⏸️ STOPPED (0 Moving Friction!)'
                : '⚡ 100% INSTANT TORQUE AT 0 RPM!'}
          </span>
          <span className="font-mono-tech text-sm font-bold text-amber-300">
            {isRegen ? 'Regen: +42 kW' : `${speedMph} MPH`}
          </span>
        </div>

        <svg viewBox="0 0 340 190" className="w-full max-w-md mx-auto">
          {/* Copper Stator Ring */}
          <circle
            cx="170"
            cy="95"
            r="68"
            fill="#0f172a"
            stroke={isRegen ? '#34d399' : '#38bdf8'}
            strokeWidth="8"
            strokeDasharray="18 8"
          />
          {/* Magnetic Coils */}
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 170 + Math.cos(rad) * 56;
            const cy = 95 + Math.sin(rad) * 56;
            return (
              <circle
                key={deg}
                cx={cx}
                cy={cy}
                r="8"
                fill={throttle === 0 ? '#334155' : isRegen ? '#10b981' : '#f97316'}
              />
            );
          })}

          {/* Spinning Rotor */}
          <g transform={`translate(170, 95) rotate(${rotorDeg})`}>
            <circle cx="0" cy="0" r="36" fill="#1e293b" stroke="#fbbf24" strokeWidth="4" />
            <rect x="-32" y="-7" width="64" height="14" rx="4" fill="#38bdf8" />
            <rect x="-7" y="-32" width="14" height="64" rx="4" fill="#f43f5e" />
            <circle cx="0" cy="0" r="10" fill="#e2e8f0" />
          </g>

          <text x="170" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="bold">
            ONLY ONE MOVING ROTOR — NO GEARBOX NEEDED!
          </text>
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4">
          <div className="flex justify-between text-sm font-bold mb-1">
            <span>Pedal Control (Regen ↔ Launch)</span>
            <span className="font-mono-tech text-sky-300">{instantTorquePct}% Torque</span>
          </div>
          <input
            type="range"
            min={-50}
            max={100}
            value={throttle}
            onChange={(e) => setThrottle(Number(e.target.value))}
            aria-label="EV Pedal Control"
            className="w-full turbo-slider"
          />
          <div className="flex justify-between text-xs text-slate-400 mt-1.5">
            <span className="text-emerald-300 font-bold">◀ Regen Brake</span>
            <span>0</span>
            <span className="text-sky-300 font-bold">Full Launch ▶</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playEngineRev('ev');
              setThrottle(100);
            }}
            className="py-3 px-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs cursor-pointer transition"
          >
            🚀 100% Launch!
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setThrottle(-40);
            }}
            className="py-3 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs cursor-pointer transition"
          >
            ♻️ Regen Brake!
          </button>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/60 border border-slate-700 rounded-xl p-3">
          Why do EVs like the BYD Yangwang U9 and Porsche Taycan launch so insanely fast? Because magnets push at <strong className="text-sky-300">100% torque from 0 RPM</strong>!
        </p>
      </div>
    </div>
  );
};
