import React, { useEffect, useState } from 'react';
import { soundEngine } from '../../utils/soundEngine';

export const AirBrakesLab: React.FC = () => {
  const [useJakeBrake, setUseJakeBrake] = useState(true);
  const [braking, setBraking] = useState(false);
  const [brakeTemp, setBrakeTemp] = useState(140); // °C
  const [airPsi, setAirPsi] = useState(120);
  const [truckSpeed, setTruckSpeed] = useState(55);

  useEffect(() => {
    const id = setInterval(() => {
      setBrakeTemp((temp) => {
        if (braking && !useJakeBrake) {
          return Math.min(580, temp + 18);
        }
        if (braking && useJakeBrake) {
          return Math.min(260, temp + 4);
        }
        return Math.max(110, temp - 10);
      });

      setTruckSpeed((spd) => {
        if (braking && useJakeBrake) return Math.max(25, spd - 4);
        if (braking && !useJakeBrake) return Math.max(30, spd - 2);
        return Math.min(68, spd + 2);
      });

      setAirPsi((psi) => {
        if (braking && !useJakeBrake) return Math.max(65, psi - 3);
        return Math.min(125, psi + 2);
      });
    }, 180);
    return () => clearInterval(id);
  }, [braking, useJakeBrake]);

  const overheated = brakeTemp > 420;

  const handleRelease = () => {
    if (braking) {
      soundEngine.playAirBrakeHiss();
    }
    setBraking(false);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 bg-slate-950/90 border border-slate-700 rounded-2xl p-4">
        <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
          <span className="font-mono-tech text-xs px-3 py-1 rounded-full bg-slate-800 text-sky-300 border border-slate-600">
            Air Tank Pressure: {airPsi} PSI
          </span>
          <span
            className={`font-mono-tech text-xs px-3 py-1 rounded-full font-bold border ${
              overheated
                ? 'bg-rose-500/25 text-rose-200 border-rose-400 animate-pulse'
                : 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50'
            }`}
          >
            Brake Heat: {brakeTemp}°C {overheated ? '🔥 OVERHEATING!' : '✅ SAFE'}
          </span>
        </div>

        <svg viewBox="0 0 360 190" className="w-full max-w-lg mx-auto">
          {/* Steep Mountain Road */}
          <path d="M 0 35 L 360 155 L 360 190 L 0 190 Z" fill="#1e293b" />
          <line x1="0" y1="35" x2="360" y2="155" stroke="#fbbf24" strokeWidth="3" strokeDasharray="14 10" />
          <text x="58" y="28" fill="#cbd5e1" fontSize="10" fontWeight="bold">
            10% MOUNTAIN GRADE
          </text>

          {/* Semi Truck */}
          <g transform="translate(105, 58) rotate(18.5)">
            {/* Trailer */}
            <rect x="0" y="0" width="96" height="40" rx="4" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
            <text x="48" y="24" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
              40 TONS CARGO
            </text>
            {/* Cab */}
            <rect x="100" y="6" width="38" height="34" rx="5" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            <rect x="118" y="11" width="16" height="14" rx="2" fill="#0f172a" />
            {/* Wheels + Glowing Brake Drums */}
            {[18, 42, 114, 132].map((wx) => (
              <g key={wx}>
                <circle cx={wx} cy="44" r="10" fill="#0f172a" stroke="#64748b" strokeWidth="3" />
                <circle
                  cx={wx}
                  cy="44"
                  r="4"
                  fill={overheated ? '#ef4444' : braking ? '#f59e0b' : '#475569'}
                />
              </g>
            ))}
          </g>

          <text x="275" y="175" fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="middle">
            Speed: {truckSpeed} MPH
          </text>
        </svg>

        <p className="text-xs text-slate-300 mt-1 text-center">
          {overheated
            ? '⚠️ Wheel brakes are glowing red-hot! Turn ON the Engine Jake Brake to cool them down!'
            : useJakeBrake
              ? '✅ Jake Brake uses engine air compression to slow 40 tons safely without cooking wheel brakes!'
              : 'Hold the brake pedal below to see why wheel brakes heat up without the Jake Brake.'}
        </p>
      </div>

      <div className="lg:col-span-5 space-y-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setUseJakeBrake((v) => !v);
          }}
          className={`w-full p-4 rounded-2xl border text-left transition cursor-pointer ${
            useJakeBrake
              ? 'bg-emerald-500/20 border-emerald-400 text-white'
              : 'bg-slate-800/80 border-slate-600 text-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold">Engine Jake Brake:</span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${useJakeBrake ? 'bg-emerald-400 text-slate-950' : 'bg-slate-700 text-slate-300'}`}>
              {useJakeBrake ? 'ON' : 'OFF'}
            </span>
          </div>
          <p className="text-xs opacity-85 mt-1">
            Turns engine cylinders into giant air compressors to hold the truck back downhill!
          </p>
        </button>

        <button
          type="button"
          onPointerDown={() => setBraking(true)}
          onPointerUp={handleRelease}
          onPointerLeave={handleRelease}
          onClick={() => {
            // Also support quick tap toggle for accessibility
            if (!braking) {
              setBraking(true);
              setTimeout(() => handleRelease(), 1400);
            }
          }}
          className={`w-full py-4 px-4 rounded-2xl font-extrabold text-base border transition cursor-pointer select-none ${
            braking
              ? 'bg-rose-500 text-white border-rose-300 scale-[0.98]'
              : 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-amber-300 shadow-lg'
          }`}
        >
          {braking ? '🛑 BRAKING HARD... (Release for Air Hiss!)' : '🦶 Press & Hold Air Brakes!'}
        </button>

        <button
          type="button"
          onClick={() => soundEngine.playAirBrakeHiss()}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-sky-300 cursor-pointer transition"
        >
          💨 Hear Air-Brake Release "PSHHHT!"
        </button>
      </div>
    </div>
  );
};
