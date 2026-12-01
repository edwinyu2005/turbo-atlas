import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

export const FourStrokeLab: React.FC = () => {
  const [rpm, setRpm] = useState(1800);
  const [layout, setLayout] = useState<'I4' | 'V8' | 'V12'>('V12');
  const [soundOn, setSoundOn] = useState(false);
  const [crankDeg, setCrankDeg] = useState(0); // 0 to 720 degrees (full 4-stroke cycle)
  const continuousRef = useRef<{ setRpm: (r: number) => void; stop: () => void } | null>(null);

  useEffect(() => {
    let rafId = 0;
    let last: number | null = null;
    const tick = (now: number) => {
      const dt = last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      // Scale visual speed smoothly so each stroke stays clearly readable even at 9000 RPM
      const visualDegPerSec = 95 + (rpm / 9000) * 620;
      setCrankDeg((prev) => (((prev + visualDegPerSec * dt) % 720) + 720) % 720);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [rpm]);

  useEffect(() => {
    if (soundOn) {
      if (!continuousRef.current) {
        continuousRef.current = soundEngine.createContinuousEngineSound('gas');
      }
      const layoutBoost = layout === 'V12' ? 1.35 : layout === 'V8' ? 0.95 : 1.0;
      continuousRef.current.setRpm(rpm * layoutBoost);
    } else if (continuousRef.current) {
      continuousRef.current.stop();
      continuousRef.current = null;
    }
  }, [soundOn, rpm, layout]);

  useEffect(() => {
    return () => {
      continuousRef.current?.stop();
      continuousRef.current = null;
    };
  }, []);

  // Determine stroke phase (0..720)
  const normalizedDeg = ((crankDeg % 720) + 720) % 720;
  const strokeIndex = Math.min(3, Math.max(0, Math.floor(normalizedDeg / 180))); // 0: Intake, 1: Compression, 2: Power, 3: Exhaust
  const strokeMeta = [
    { name: '1. INTAKE (Suck)', color: '#38bdf8', desc: 'Intake valve opens! Piston drops and pulls in fresh air + fuel mist.' },
    { name: '2. COMPRESSION (Squeeze)', color: '#facc15', desc: 'Both valves shut! Piston slams upward, squeezing mist super tight.' },
    { name: '3. POWER (Bang!)', color: '#ef4444', desc: 'SPARK PLUG FIRES! Explosion blasts piston down to spin the wheels!' },
    { name: '4. EXHAUST (Blow)', color: '#94a3b8', desc: 'Exhaust valve pops open! Piston pushes burnt smoke out the tailpipe.' },
  ][strokeIndex];

  // Piston vertical position: 0 = TDC (top), 1 = BDC (bottom)
  const rad = (crankDeg * Math.PI) / 180;
  const pistonFactor = (1 - Math.cos(rad)) / 2; // 0 at 0/360/720, 1 at 180/540
  const pistonY = 62 + pistonFactor * 72;
  const crankX = 140 + Math.sin(rad) * 28;
  const crankY = 212 - Math.cos(rad) * 28;

  const intakeValveOpen = strokeIndex === 0 ? 10 : 0;
  const exhaustValveOpen = strokeIndex === 3 ? 10 : 0;
  const isSparking = crankDeg >= 352 && crankDeg <= 395;

  const cylCount = layout === 'I4' ? 4 : layout === 'V8' ? 8 : 12;
  const explosionsPerSec = Math.round(((rpm / 60) * cylCount) / 2);

  return (
    <div className="grid gap-5 lg:grid-cols-12 items-center">
      {/* Left Interactive Cutaway */}
      <div className="lg:col-span-7 bg-slate-950/90 border border-slate-700/70 rounded-2xl p-4 relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span
            className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border"
            style={{
              backgroundColor: `${strokeMeta.color}22`,
              borderColor: `${strokeMeta.color}88`,
              color: strokeMeta.color,
            }}
          >
            {strokeMeta.name}
          </span>
          <span className="font-mono-tech text-xs text-slate-300 bg-slate-800 px-3 py-1 rounded-full">
            {explosionsPerSec.toLocaleString()} sparks / sec ({cylCount} cyl)
          </span>
        </div>

        <svg viewBox="0 0 280 265" className="w-full max-w-md mx-auto block">
          {/* Cylinder Wall */}
          <rect x="85" y="45" width="110" height="125" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="4" />
          {/* Chamber Glow */}
          <rect
            x="89"
            y="49"
            width="102"
            height={Math.max(12, pistonY - 48)}
            fill={
              strokeIndex === 0
                ? 'rgba(56, 189, 248, 0.35)'
                : strokeIndex === 1
                  ? 'rgba(250, 204, 21, 0.42)'
                  : strokeIndex === 2
                    ? 'rgba(239, 68, 68, 0.65)'
                    : 'rgba(148, 163, 184, 0.32)'
            }
          />

          {/* Intake Port & Valve */}
          <path d="M 35 30 L 105 30 L 105 46 L 85 46" fill="none" stroke="#38bdf8" strokeWidth="10" strokeLinecap="round" opacity="0.35" />
          <line x1="108" y1={18 + intakeValveOpen} x2="108" y2={47 + intakeValveOpen} stroke="#38bdf8" strokeWidth="4" />
          <line x1="96" y1={47 + intakeValveOpen} x2="120" y2={47 + intakeValveOpen} stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />

          {/* Exhaust Port & Valve */}
          <path d="M 195 46 L 175 46 L 175 30 L 245 30" fill="none" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" opacity="0.35" />
          <line x1="172" y1={18 + exhaustValveOpen} x2="172" y2={47 + exhaustValveOpen} stroke="#cbd5e1" strokeWidth="4" />
          <line x1="160" y1={47 + exhaustValveOpen} x2="184" y2={47 + exhaustValveOpen} stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />

          {/* Spark Plug */}
          <rect x="134" y="16" width="12" height="32" rx="2" fill="#e2e8f0" />
          <rect x="136" y="48" width="8" height="6" fill="#f59e0b" />
          {isSparking && (
            <g>
              <circle cx="140" cy="60" r="14" fill="#fef08a" opacity="0.85" />
              <polygon points="140,48 134,62 142,62 138,74 148,59 140,59" fill="#f97316" />
            </g>
          )}

          {/* Connecting Rod */}
          <line x1="140" y1={pistonY + 26} x2={crankX} y2={crankY} stroke="#cbd5e1" strokeWidth="9" strokeLinecap="round" />

          {/* Piston */}
          <rect x="93" y={pistonY} width="94" height="34" rx="5" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="2.5" />
          <line x1="95" y1={pistonY + 8} x2="185" y2={pistonY + 8} stroke="#334155" strokeWidth="2" />
          <line x1="95" y1={pistonY + 14} x2="185" y2={pistonY + 14} stroke="#334155" strokeWidth="2" />
          <circle cx="140" cy={pistonY + 22} r="6" fill="#1e293b" />

          {/* Crankshaft Circle */}
          <circle cx="140" cy="212" r="36" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
          <line x1="140" y1="212" x2={crankX} y2={crankY} stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" />
          <circle cx="140" cy="212" r="7" fill="#fbbf24" />
          <circle cx={crankX} cy={crankY} r="6" fill="#ef4444" />
        </svg>

        <p className="text-center text-sm text-slate-200 mt-1 min-h-[2.5rem]">{strokeMeta.desc}</p>
      </div>

      {/* Right Controls & Firing Order Rhythm */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-slate-800/75 border border-slate-700 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-slate-200">Gas Pedal (Engine RPM)</span>
            <span className="font-mono-tech text-lg font-bold text-amber-400">
              {rpm.toLocaleString()} RPM
            </span>
          </div>
          <input
            type="range"
            min={800}
            max={9000}
            step={100}
            value={rpm}
            onChange={(e) => setRpm(Number(e.target.value))}
            aria-label="Engine RPM"
            className="w-full turbo-slider"
          />
          <div className="flex justify-between text-xs text-slate-400 mt-1.5">
            <span>800 Idle</span>
            <span>4,500 Cruise</span>
            <span className="text-rose-400 font-bold">9,000 Redline!</span>
          </div>
        </div>

        <div className="bg-slate-800/75 border border-slate-700 rounded-2xl p-4">
          <div className="text-sm font-bold text-slate-200 mb-2">Pick Cylinder Layout:</div>
          <div className="grid grid-cols-3 gap-2">
            {(['I4', 'V8', 'V12'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setLayout(type);
                }}
                className={`py-2.5 px-3 rounded-xl font-bold text-sm border transition cursor-pointer ${
                  layout === type
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg'
                    : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:border-slate-500'
                }`}
              >
                {type === 'I4' ? 'Inline-4' : type === 'V8' ? 'Muscle V8' : 'Exotic V12'}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-300 mt-3 leading-relaxed">
            {layout === 'I4' && '4 pistons lined up in a row — light, thrifty, and smooth for everyday cars.'}
            {layout === 'V8' && '8 pistons shaped in a V! Huge rumble and massive muscle-car torque.'}
            {layout === 'V12' && '12 pistons firing nonstop! Ultra-smooth musical scream used by Lamborghini & Ferrari.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSoundOn((s) => !s)}
          className={`w-full py-3.5 px-4 rounded-2xl font-bold flex items-center justify-center gap-2 border transition cursor-pointer ${
            soundOn
              ? 'bg-rose-500 text-white border-rose-400 shadow-lg'
              : 'bg-slate-800 text-slate-100 border-slate-600 hover:bg-slate-700'
          }`}
        >
          {soundOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          {soundOn ? 'Stop Live Engine Sound' : 'Turn On Live Engine Sound!'}
        </button>
      </div>
    </div>
  );
};
