import React, { useEffect, useState } from 'react';
import { soundEngine } from '../../utils/soundEngine';

type HybridMode = 'ev-stealth' | 'cruise' | 'power-boost' | 'regen';

const HYBRID_MODES: Record<
  HybridMode,
  {
    title: string;
    emoji: string;
    gasActive: boolean;
    evActive: boolean;
    charging: boolean;
    mpg: string;
    desc: string;
  }
> = {
  'ev-stealth': {
    title: '1. EV Stealth Glide',
    emoji: '🤫',
    gasActive: false,
    evActive: true,
    charging: false,
    mpg: '∞ MPG (Zero Gas!)',
    desc: 'Parking lot or slow traffic: the Gas Engine sleeps while the Electric Motor moves the car silently!',
  },
  cruise: {
    title: '2. Smart Highway Cruise',
    emoji: '🛣️',
    gasActive: true,
    evActive: false,
    charging: true,
    mpg: '57 MPG',
    desc: 'Gas engine drives smoothly at its cleanest speed while topping off the hybrid battery!',
  },
  'power-boost': {
    title: '3. Twin-Power Boost!',
    emoji: '🚀',
    gasActive: true,
    evActive: true,
    charging: false,
    mpg: 'Maximum Power!',
    desc: 'Steep hill or passing! Gas Engine + Electric Motor combine through the planetary gearset for double thrust!',
  },
  regen: {
    title: '4. Regen Braking',
    emoji: '♻️',
    gasActive: false,
    evActive: true,
    charging: true,
    mpg: 'Free Recharging!',
    desc: 'Foot on brake! Rolling wheels spin the Electric Motor backwards as a generator to refill the battery!',
  },
};

export const HybridHevLab: React.FC = () => {
  const [mode, setMode] = useState<HybridMode>('ev-stealth');
  const [pulse, setPulse] = useState(0);
  const cfg = HYBRID_MODES[mode];

  useEffect(() => {
    let raf = 0;
    let last: number | null = null;
    const step = (now: number) => {
      const dt = last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      setPulse((p) => (p + dt * 55) % 40);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="grid gap-5 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 bg-slate-950/90 border border-slate-700 rounded-2xl p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">
            {cfg.emoji} {cfg.title}
          </span>
          <span className="font-mono-tech text-xs font-bold text-amber-300">{cfg.mpg}</span>
        </div>

        <svg viewBox="0 0 360 190" className="w-full max-w-lg mx-auto">
          {/* Gas Engine Box */}
          <rect
            x="22"
            y="24"
            width="95"
            height="54"
            rx="10"
            fill={cfg.gasActive ? '#7c2d12' : '#1e293b'}
            stroke={cfg.gasActive ? '#f97316' : '#475569'}
            strokeWidth="3"
          />
          <text x="69" y="48" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">
            🔥 GAS ENGINE
          </text>
          <text x="69" y="65" textAnchor="middle" fill="#cbd5e1" fontSize="9">
            {cfg.gasActive ? 'RUNNING' : 'SLEEPING'}
          </text>

          {/* Planetary Power-Split Gearset */}
          <circle cx="180" cy="78" r="32" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text x="180" y="75" textAnchor="middle" fill="#fde047" fontSize="9" fontWeight="bold">
            POWER-SPLIT
          </text>
          <text x="180" y="88" textAnchor="middle" fill="#fde047" fontSize="9" fontWeight="bold">
            GEARSET
          </text>

          {/* Electric Motor */}
          <rect
            x="22"
            y="108"
            width="95"
            height="54"
            rx="10"
            fill={cfg.evActive ? '#064e3b' : '#1e293b'}
            stroke={cfg.evActive ? '#34d399' : '#475569'}
            strokeWidth="3"
          />
          <text x="69" y="132" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">
            ⚡ EV MOTOR
          </text>
          <text x="69" y="149" textAnchor="middle" fill="#a7f3d0" fontSize="9">
            {mode === 'regen' ? 'GENERATING!' : cfg.evActive ? 'DRIVING' : 'STANDBY'}
          </text>

          {/* Hybrid Battery */}
          <rect
            x="245"
            y="112"
            width="95"
            height="50"
            rx="10"
            fill={cfg.charging ? '#022c22' : '#0f172a'}
            stroke="#38bdf8"
            strokeWidth="3"
          />
          <text x="292" y="134" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="bold">
            🔋 BATTERY
          </text>
          <text x="292" y="150" textAnchor="middle" fill="#34d399" fontSize="9" fontWeight="bold">
            {cfg.charging ? 'CHARGING +' : 'POWERING →'}
          </text>

          {/* Wheels */}
          <circle cx="292" cy="52" r="26" fill="#0f172a" stroke="#e2e8f0" strokeWidth="4" />
          <text x="292" y="56" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">
            WHEELS
          </text>

          {/* Animated Flow Lines */}
          {cfg.gasActive && (
            <line
              x1="117"
              y1="52"
              x2="152"
              y2="68"
              stroke="#fb923c"
              strokeWidth="4"
              strokeDasharray="8 6"
              strokeDashoffset={-pulse}
            />
          )}
          {cfg.evActive && (
            <line
              x1="117"
              y1="132"
              x2="152"
              y2="92"
              stroke="#34d399"
              strokeWidth="4"
              strokeDasharray="8 6"
              strokeDashoffset={mode === 'regen' ? pulse : -pulse}
            />
          )}
          <line
            x1="212"
            y1="72"
            x2="266"
            y2="56"
            stroke={mode === 'regen' ? '#34d399' : '#facc15'}
            strokeWidth="5"
            strokeDasharray="8 6"
            strokeDashoffset={mode === 'regen' ? pulse : -pulse}
          />
          <line
            x1="117"
            y1="142"
            x2="245"
            y2="142"
            stroke="#38bdf8"
            strokeWidth="4"
            strokeDasharray="8 6"
            strokeDashoffset={cfg.charging ? -pulse : pulse}
          />
        </svg>

        <p className="text-xs text-slate-200 mt-1 text-center">{cfg.desc}</p>
      </div>

      <div className="lg:col-span-5 space-y-2.5">
        <div className="text-sm font-bold text-slate-200">Pick Driving Scenario:</div>
        {(Object.keys(HYBRID_MODES) as HybridMode[]).map((k) => {
          const item = HYBRID_MODES[k];
          return (
            <button
              key={k}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMode(k);
              }}
              className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer ${
                mode === k
                  ? 'bg-emerald-500/25 border-emerald-400 text-white shadow-lg'
                  : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              <div className="font-bold text-sm">
                {item.emoji} {item.title}
              </div>
              <div className="text-xs opacity-80">{item.mpg}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
