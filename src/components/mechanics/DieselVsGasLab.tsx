import React, { useEffect, useState } from 'react';
import { soundEngine } from '../../utils/soundEngine';

export const DieselVsGasLab: React.FC = () => {
  const [loadTons, setLoadTons] = useState(20);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let raf = 0;
    let last: number | null = null;
    const loop = (now: number) => {
      const dt = last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      setTick((t) => (t + dt * 2.6) % (Math.PI * 2));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const gasFactor = (1 - Math.cos(tick)) / 2;
  const dieselFactor = (1 - Math.cos(tick + 0.3)) / 2;
  const gasAtTop = Math.cos(tick) > 0.85;
  const dieselAtTop = Math.cos(tick + 0.3) > 0.85;

  const gasStruggle = loadTons > 15;

  return (
    <div className="space-y-5">
      <div className="grid md:grid-cols-2 gap-4">
        {/* Gasoline Engine Card */}
        <div className="bg-slate-950/90 border border-orange-500/40 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-display text-lg font-bold text-orange-300">
              🔥 Gasoline (10:1 Squeeze)
            </h4>
            <span className="text-xs px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-200 font-bold">
              Uses Spark Plug ⚡
            </span>
          </div>
          <svg viewBox="0 0 220 175" className="w-full max-w-xs mx-auto">
            <rect x="60" y="30" width="100" height="120" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="3" />
            <rect
              x="63"
              y="33"
              width="94"
              height={22 + gasFactor * 55}
              fill={gasAtTop ? 'rgba(249, 115, 22, 0.7)' : 'rgba(56, 189, 248, 0.25)'}
            />
            {/* Spark plug */}
            <rect x="104" y="8" width="12" height="24" fill="#e2e8f0" />
            {gasAtTop && <circle cx="110" cy="36" r="10" fill="#fde047" />}
            {/* Piston */}
            <rect
              x="66"
              y={55 + gasFactor * 55}
              width="88"
              height="28"
              rx="4"
              fill="#94a3b8"
              stroke="#e2e8f0"
              strokeWidth="2"
            />
          </svg>
          <div className="mt-2 text-xs text-slate-300 space-y-1">
            <p>✅ Revs super fast for sports cars!</p>
            <p className={gasStruggle ? 'text-rose-300 font-bold' : 'text-slate-300'}>
              {gasStruggle
                ? `⚠️ Struggling to haul ${loadTons} tons — needs high RPM!`
                : `👍 Cruises easily with ${loadTons} tons.`}
            </p>
          </div>
        </div>

        {/* Diesel Engine Card */}
        <div className="bg-slate-950/90 border border-amber-400/50 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-display text-lg font-bold text-amber-300">
              🚛 Diesel (20:1 Ultra-Squeeze!)
            </h4>
            <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-200 font-bold">
              NO Spark Plug! 🔥
            </span>
          </div>
          <svg viewBox="0 0 220 175" className="w-full max-w-xs mx-auto">
            <rect x="60" y="30" width="100" height="120" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
            <rect
              x="63"
              y="33"
              width="94"
              height={10 + dieselFactor * 68}
              fill={dieselAtTop ? 'rgba(239, 68, 68, 0.8)' : 'rgba(251, 191, 36, 0.35)'}
            />
            {/* Fuel Injector (no spark!) */}
            <rect x="106" y="8" width="8" height="24" fill="#fbbf24" />
            {dieselAtTop && (
              <text x="110" y="45" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="bold">
                550°C AUTO-IGNITE!
              </text>
            )}
            {/* Heavy Piston */}
            <rect
              x="66"
              y={43 + dieselFactor * 68}
              width="88"
              height="32"
              rx="4"
              fill="#cbd5e1"
              stroke="#fbbf24"
              strokeWidth="2"
            />
          </svg>
          <div className="mt-2 text-xs text-slate-300 space-y-1">
            <p>✅ Squeezes air TWICE as tight — ignites from pure heat!</p>
            <p className="text-emerald-300 font-bold">
              💪 Pulls {loadTons} tons effortlessly with massive low-RPM torque!
            </p>
          </div>
        </div>
      </div>

      {/* Cargo Load Slider */}
      <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4 justify-between">
        <div className="w-full sm:w-2/3">
          <div className="flex justify-between text-sm font-bold mb-1.5">
            <span>Trailer Cargo Weight:</span>
            <span className="text-amber-300 font-mono-tech">{loadTons} Tons ({Math.round(loadTons / 6)} Elephants!)</span>
          </div>
          <input
            type="range"
            min={2}
            max={55}
            value={loadTons}
            onChange={(e) => setLoadTons(Number(e.target.value))}
            aria-label="Trailer Cargo Weight"
            className="w-full turbo-slider"
          />
        </div>
        <button
          type="button"
          onClick={() => soundEngine.playEngineRev('diesel')}
          className="px-4 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shrink-0 cursor-pointer transition"
        >
          🚛 Hear Diesel Horn & Chug!
        </button>
      </div>
    </div>
  );
};
