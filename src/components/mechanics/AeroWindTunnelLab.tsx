import React, { useEffect, useState } from 'react';

export const AeroWindTunnelLab: React.FC = () => {
  const [speedMph, setSpeedMph] = useState(140);
  const [wingDeg, setWingDeg] = useState(18);
  const [flowOffset, setFlowOffset] = useState(0);

  useEffect(() => {
    let raf = 0;
    let last: number | null = null;
    const step = (now: number) => {
      const dt = last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      setFlowOffset((f) => (f + dt * (60 + speedMph * 1.4)) % 40);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [speedMph]);

  const downforceKg = Math.round(((speedMph / 100) ** 2) * (120 + wingDeg * 14));
  const dragScore = Math.min(100, Math.round((speedMph / 220) * 55 + (wingDeg / 35) * 45));
  const cornerGrip = Math.min(100, Math.round((downforceKg / 950) * 100));

  return (
    <div className="grid gap-5 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 bg-slate-950/90 border border-slate-700 rounded-2xl p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-200 border border-cyan-400/40">
            Wind Tunnel: {speedMph} MPH
          </span>
          <span className="font-mono-tech text-sm font-bold text-amber-300">
            Downforce: {downforceKg} kg pushing down!
          </span>
        </div>

        <svg viewBox="0 0 360 175" className="w-full max-w-lg mx-auto">
          {/* Animated Airflow Ribbons */}
          {[32, 54, 76, 98].map((y, idx) => (
            <path
              key={y}
              d={`M 10 ${y} Q 140 ${y - (idx < 2 ? 12 : 4)}, 245 ${y - wingDeg * 0.4} T 350 ${y - wingDeg * 0.6}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeDasharray="16 14"
              strokeDashoffset={-flowOffset}
              opacity={0.45 + idx * 0.14}
            />
          ))}

          {/* Ground */}
          <line x1="15" y1="145" x2="345" y2="145" stroke="#475569" strokeWidth="3" />

          {/* Supercar Silhouette */}
          <path
            d="M 65 130 L 82 112 L 138 104 L 185 88 L 245 96 L 285 110 L 292 130 Z"
            fill="#dc2626"
            stroke="#fca5a5"
            strokeWidth="2"
          />
          <path d="M 142 104 L 182 91 L 222 102 Z" fill="#0f172a" />

          {/* Adjustable Rear Wing */}
          <line x1="276" y1="108" x2="276" y2="85" stroke="#cbd5e1" strokeWidth="4" />
          <g transform={`translate(276, 85) rotate(${-wingDeg})`}>
            <rect x="-18" y="-4" width="36" height="8" rx="3" fill="#facc15" />
          </g>

          {/* Wheels */}
          <circle cx="112" cy="132" r="15" fill="#0f172a" stroke="#94a3b8" strokeWidth="4" />
          <circle cx="252" cy="132" r="15" fill="#0f172a" stroke="#94a3b8" strokeWidth="4" />

          {/* Downforce Arrows */}
          {downforceKg > 150 && (
            <g>
              <line x1="180" y1="45" x2="180" y2="82" stroke="#facc15" strokeWidth="4" />
              <polygon points="180,88 173,76 187,76" fill="#facc15" />
              <text x="180" y="37" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="bold">
                DOWNFORCE ({downforceKg} kg)
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4 space-y-3">
          <div>
            <div className="flex justify-between text-sm font-bold mb-1">
              <span>Car Speed</span>
              <span className="font-mono-tech text-cyan-300">{speedMph} mph</span>
            </div>
            <input
              type="range"
              min={30}
              max={220}
              value={speedMph}
              onChange={(e) => setSpeedMph(Number(e.target.value))}
              aria-label="Wind Tunnel Speed"
              className="w-full turbo-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-bold mb-1">
              <span>Rear Wing Angle</span>
              <span className="font-mono-tech text-amber-300">{wingDeg}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={35}
              value={wingDeg}
              onChange={(e) => setWingDeg(Number(e.target.value))}
              aria-label="Rear Wing Angle"
              className="w-full turbo-slider"
            />
          </div>
        </div>

        <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4 space-y-2.5 text-xs">
          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>Cornering Grip (Downforce)</span>
              <span className="text-emerald-300">{cornerGrip}%</span>
            </div>
            <div className="h-3 bg-slate-900 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-400 transition-all" style={{ width: `${cornerGrip}%` }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>Air Resistance (Drag)</span>
              <span className="text-rose-300">{dragScore}%</span>
            </div>
            <div className="h-3 bg-slate-900 rounded-full overflow-hidden">
              <div className="h-full bg-rose-400 transition-all" style={{ width: `${dragScore}%` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
