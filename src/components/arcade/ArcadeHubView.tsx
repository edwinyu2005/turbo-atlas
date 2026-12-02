import React, { useMemo, useState } from 'react';
import { Flag, Search } from 'lucide-react';
import { ALL_FLAGSHIP_CARDS } from '../../data/brands';
import { soundEngine } from '../../utils/soundEngine';
import { DragStripGame } from './DragStripGame';
import { HighwayTestDriveGame } from './HighwayTestDriveGame';
import { HillClimbGame } from './HillClimbGame';

type GameMode = 'drag' | 'highway' | 'hill';
type VehicleFilter = 'all' | 'fast' | 'heavy' | 'ev' | 'classic';

export const ArcadeHubView: React.FC = () => {
  const [gameMode, setGameMode] = useState<GameMode>('drag');
  const [filter, setFilter] = useState<VehicleFilter>('all');
  const [vehicleQuery, setVehicleQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>('ferrari-sf90');

  const filteredVehicles = useMemo(() => {
    const q = vehicleQuery.trim().toLowerCase();
    return ALL_FLAGSHIP_CARDS.filter((car) => {
      if (q) {
        const hay = `${car.brandName} ${car.name} ${car.year}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filter === 'fast') {
        return car.tags.includes('Supercar') || car.tags.includes('Hypercar');
      }
      if (filter === 'heavy') {
        return (
          car.tags.includes('Heavy Truck') ||
          car.tags.includes('Off-Road 4x4') ||
          car.tags.includes('Electric Bus')
        );
      }
      if (filter === 'ev') {
        return (
          car.powertrain === 'EV' ||
          car.powertrain === 'HEV' ||
          car.powertrain === 'PHEV'
        );
      }
      if (filter === 'classic') {
        return car.isClassic || car.isConcept;
      }
      return true;
    });
  }, [filter, vehicleQuery]);

  const activeVehicle =
    ALL_FLAGSHIP_CARDS.find((c) => c.id === selectedId) ?? ALL_FLAGSHIP_CARDS[0];

  return (
    <div className="space-y-5">
      {/* Header & Game Switcher */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-700 rounded-3xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-400/20 text-amber-300">
              <Flag className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Race & Test-Drive Arcade
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Pick any car, truck, 4x4, or concept from the {ALL_FLAGSHIP_CARDS.length} Flagships — every vehicle drives using its real specs!
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ['drag', '🏎️ Quarter-Mile Drag Strip'],
              ['highway', '🛣️ Turbo Highway Test-Drive'],
              ['hill', '⛰️ 4x4 & Heavy-Haul Hill Climb'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setGameMode(id);
              }}
              className={`px-4 py-2.5 rounded-2xl text-sm font-bold border transition cursor-pointer ${
                gameMode === id
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg'
                  : 'bg-slate-950/80 text-slate-200 border-slate-700 hover:border-slate-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Garage Vehicle Picker */}
        <div className="bg-slate-950/75 border border-slate-800 rounded-2xl p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
              🔑 Choose Your Ride ({activeVehicle.brandName} {activeVehicle.name} • {activeVehicle.specs.topSpeedMph} mph • {activeVehicle.specs.torqueNm} Nm)
            </span>
            <div className="flex flex-wrap gap-1">
              {(
                [
                  ['all', `All (${ALL_FLAGSHIP_CARDS.length})`],
                  ['fast', '🏎️ Supercars'],
                  ['heavy', '🚛 Trucks & 4x4'],
                  ['ev', '⚡ EV / Hybrid'],
                  ['classic', '🕰️ Classics & Concepts'],
                ] as const
              ).map(([fid, label]) => (
                <button
                  key={fid}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setFilter(fid);
                  }}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                    filter === fid
                      ? 'bg-sky-400 text-slate-950 border-sky-300'
                      : 'bg-slate-900 text-slate-300 border-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={vehicleQuery}
              onChange={(e) => setVehicleQuery(e.target.value)}
              placeholder="Search ride by brand or model (e.g., Nissan GT-R, Mazda RX-7, Tesla, Ford GT)..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {filteredVehicles.map((car) => {
              const chosen = car.id === activeVehicle.id;
              return (
                <button
                  key={car.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedId(car.id);
                  }}
                  className={`shrink-0 px-3 py-2 rounded-xl border text-left transition cursor-pointer min-w-[165px] ${
                    chosen
                      ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-md'
                      : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-slate-500'
                  }`}
                >
                  <div className="text-[10px] font-extrabold uppercase opacity-80">
                    {car.brandName} • {car.powertrain}
                  </div>
                  <div className="font-display font-bold text-sm leading-tight truncate">
                    {car.name}
                  </div>
                  <div className="font-mono-tech text-[10px] mt-0.5 opacity-90">
                    {car.specs.topSpeedMph} mph • {car.specs.horsepower} HP
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Game */}
      {gameMode === 'drag' && <DragStripGame playerVehicle={activeVehicle} />}
      {gameMode === 'highway' && (
        <HighwayTestDriveGame playerVehicle={activeVehicle} />
      )}
      {gameMode === 'hill' && <HillClimbGame playerVehicle={activeVehicle} />}
    </div>
  );
};
