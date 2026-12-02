import React, { useMemo, useState } from 'react';
import { Car, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { ALL_FLAGSHIP_CARDS } from '../../data/brands';
import { VERIFIED_MEDIA } from '../../data/verifiedMedia';
import { soundEngine } from '../../utils/soundEngine';
import { DragStripGame } from './DragStripGame';
import { HighwayTestDriveGame } from './HighwayTestDriveGame';
import { HillClimbGame } from './HillClimbGame';

type GameMode = 'drag' | 'highway' | 'hill';
type VehicleFilter = 'all' | 'fast' | 'heavy' | 'ev' | 'classic';

interface ArcadeHubViewProps {
  forcedMode?: GameMode;
}

export const ArcadeHubView: React.FC<ArcadeHubViewProps> = ({ forcedMode }) => {
  const [internalMode, setInternalMode] = useState<GameMode>('drag');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [filter, setFilter] = useState<VehicleFilter>('all');
  const [vehicleQuery, setVehicleQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>('ferrari-sf90');

  const gameMode = forcedMode ?? internalMode;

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
  const thumbUrl = VERIFIED_MEDIA[activeVehicle.id]?.imageUrl;

  return (
    <div className="space-y-4">
      {/* Compact Top Ride Bar (+ Optional Mode Switcher when standalone) */}
      <div className="bg-[#302e2b] border border-[#3f3d39] rounded-2xl p-4 space-y-3">
        {!forcedMode && (
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['drag', '🏎️ Drag Strip'],
                ['highway', '🛣️ Highway Drive'],
                ['hill', '⛰️ 4x4 Hill Climb'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setInternalMode(id);
                }}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold transition cursor-pointer ${
                  gameMode === id
                    ? 'bg-[#81b64c] text-white'
                    : 'bg-[#262421] text-[#c3c0b9] border border-[#3f3d39] hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-16 h-11 rounded-xl overflow-hidden bg-[#211f1c] border border-[#3f3d39] shrink-0 flex items-center justify-center">
              {thumbUrl ? (
                <img
                  src={thumbUrl}
                  alt={activeVehicle.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Car className="w-5 h-5 text-[#98948c]" />
              )}
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase text-[#98948c]">
                Your Ride • {activeVehicle.brandName}
              </div>
              <div className="font-display text-lg font-bold text-white truncate">
                {activeVehicle.name}{' '}
                <span className="font-mono-tech text-xs text-[#81b64c] font-semibold">
                  ({activeVehicle.specs.topSpeedMph} mph • {activeVehicle.specs.horsepower} HP)
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setPickerOpen((o) => !o);
            }}
            className="chess-btn-neutral px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Change Ride ({ALL_FLAGSHIP_CARDS.length})</span>
            {pickerOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Collapsible Vehicle Picker Drawer */}
        {pickerOpen && (
          <div className="bg-[#211f1c] border border-[#3f3d39] rounded-xl p-3 space-y-2.5">
            <div className="flex flex-col sm:flex-row gap-2 justify-between">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-[#98948c] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={vehicleQuery}
                  onChange={(e) => setVehicleQuery(e.target.value)}
                  placeholder="Search ride (e.g., Nissan GT-R, Mazda RX-7, Tesla, Scania)..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#302e2b] border border-[#3f3d39] text-xs text-white placeholder:text-[#98948c] focus:outline-none focus:border-[#81b64c]"
                />
              </div>

              <div className="flex flex-wrap gap-1">
                {(
                  [
                    ['all', `All (${ALL_FLAGSHIP_CARDS.length})`],
                    ['fast', '🏎️ Supercars'],
                    ['heavy', '🚛 Trucks & 4x4'],
                    ['ev', '⚡ EV / Hybrid'],
                    ['classic', '🕰️ Classics'],
                  ] as const
                ).map(([fid, label]) => (
                  <button
                    key={fid}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setFilter(fid);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                      filter === fid
                        ? 'bg-[#81b64c] text-white'
                        : 'bg-[#302e2b] text-[#c3c0b9] border border-[#3f3d39]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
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
                      setPickerOpen(false);
                    }}
                    className={`shrink-0 px-3 py-2 rounded-xl border text-left transition cursor-pointer min-w-[165px] ${
                      chosen
                        ? 'bg-[#81b64c] text-white border-[#95cc5c] shadow'
                        : 'bg-[#302e2b] text-[#f5f3ef] border-[#3f3d39] hover:border-[#81b64c]/60'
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
        )}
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
