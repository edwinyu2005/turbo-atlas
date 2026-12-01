import React, { useEffect, useState } from 'react';
import { soundEngine } from '../../utils/soundEngine';

export const TurboBoostLab: React.FC = () => {
  const [throttle, setThrottle] = useState(65);
  const [angle, setAngle] = useState(0);
  const [blowOffFlash, setBlowOffFlash] = useState(false);

  const boostPsi = Math.max(0, ((throttle - 20) / 80) * 24).toFixed(1);
  const turboRpm = Math.round(15000 + (throttle / 100) * 165000);
  const bonusHp = Math.round((throttle / 100) * 240);

  useEffect(() => {
    let raf = 0;
    let last: number | null = null;
    const spin = (now: number) => {
      const dt = last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      const speed = 180 + (throttle / 100) * 1400;
      setAngle((a) => (a + speed * dt) % 360);
      raf = requestAnimationFrame(spin);
    };
    raf = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(raf);
  }, [throttle]);

  const triggerBlowOff = () => {
    setThrottle(10);
    setBlowOffFlash(true);
    soundEngine.playTurboFlutter();
    setTimeout(() => setBlowOffFlash(false), 700);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 bg-slate-950/90 border border-slate-700 rounded-2xl p-4">
        <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-300 bg-sky-500/15 border border-sky-400/40 px-3 py-1 rounded-full">
            Turbine Speed: {turboRpm.toLocaleString()} RPM
          </span>
          <span className="font-mono-tech text-sm font-bold text-amber-300">
            +{bonusHp} Bonus HP!
          </span>
        </div>

        <svg viewBox="0 0 360 190" className="w-full max-w-lg mx-auto">
          {/* Exhaust Side (Left - Hot Red) */}
          <path d="M 20 135 L 95 135" stroke="#ef4444" strokeWidth="14" strokeLinecap="round" opacity="0.55" />
          <text x="48" y="162" fill="#fca5a5" fontSize="10" fontWeight="bold" textAnchor="middle">
            HOT EXHAUST
          </text>
          <circle cx="115" cy="95" r="42" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <g transform={`translate(115,95) rotate(${angle})`}>
            {[0, 45, 90, 135].map((deg) => (
              <line
                key={deg}
                x1="-28"
                y1="0"
                x2="28"
                y2="0"
                stroke="#f97316"
                strokeWidth="5"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="8" fill="#fbbf24" />
          </g>

          {/* Steel Connecting Shaft */}
          <rect x="115" y="90" width="130" height="10" fill="#cbd5e1" />
          <text x="180" y="80" fill="#e2e8f0" fontSize="10" fontWeight="bold" textAnchor="middle">
            SPINNING SHAFT
          </text>

          {/* Compressor Side (Right - Cool Blue) */}
          <circle cx="245" cy="95" r="42" fill="#082f49" stroke="#38bdf8" strokeWidth="4" />
          <g transform={`translate(245,95) rotate(${angle})`}>
            {[0, 45, 90, 135].map((deg) => (
              <line
                key={deg}
                x1="-28"
                y1="0"
                x2="28"
                y2="0"
                stroke="#38bdf8"
                strokeWidth="5"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="8" fill="#e0f2fe" />
          </g>

          {/* Packed Boost Pipe to Engine */}
          <path d="M 265 55 L 340 55" stroke="#38bdf8" strokeWidth="14" strokeLinecap="round" opacity="0.65" />
          <text x="305" y="38" fill="#7dd3fc" fontSize="10" fontWeight="bold" textAnchor="middle">
            PACKED O₂ →
          </text>

          {blowOffFlash && (
            <g>
              <circle cx="305" cy="78" r="18" fill="#e0f2fe" opacity="0.85" />
              <text x="305" y="82" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">
                PSSSHH!
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold">Throttle Pedal</span>
            <span className="font-mono-tech text-xl font-bold text-sky-300">
              {boostPsi} PSI Boost
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={throttle}
            onChange={(e) => setThrottle(Number(e.target.value))}
            aria-label="Turbo Throttle"
            className="w-full turbo-slider"
          />
          <div className="mt-3 h-4 bg-slate-900 rounded-full overflow-hidden border border-slate-700">
            <div
              className="h-full bg-gradient-to-r from-sky-400 via-amber-400 to-rose-500 transition-all duration-150"
              style={{ width: `${throttle}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={triggerBlowOff}
          className="w-full py-3.5 px-4 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-sm cursor-pointer transition shadow-lg"
        >
          💨 Lift Off Gas! (Hear Blow-Off Valve "Pssshhh!")
        </button>

        <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-3 text-xs text-slate-300 leading-relaxed">
          When you snap off the gas pedal, extra boost pressure pops out the Blow-Off Valve with a loud <strong className="text-sky-300">PSSSHHH!</strong> so the spinning turbo doesn’t stall!
        </div>
      </div>
    </div>
  );
};
