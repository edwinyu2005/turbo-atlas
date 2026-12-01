import React, { useState } from 'react';
import type { FlagshipVehicle, SilhouetteType } from '../../types/brand';
import { VERIFIED_MEDIA } from '../../data/verifiedMedia';

interface SmartVehicleImageProps {
  vehicle: FlagshipVehicle;
  accentColor?: string;
  className?: string;
}

const SILHOUETTE_PATHS: Record<SilhouetteType, string> = {
  supercar:
    'M 35 128 L 55 106 L 122 96 L 178 78 L 245 86 L 296 105 L 310 128 Z',
  truck:
    'M 25 128 L 25 56 L 195 56 L 195 128 M 202 128 L 202 68 L 270 68 L 298 92 L 298 128 Z',
  offroad:
    'M 45 124 L 55 92 L 105 90 L 125 66 L 238 66 L 252 92 L 295 96 L 300 124 Z',
  classic:
    'M 40 128 L 50 100 L 112 96 L 145 72 L 222 72 L 258 96 L 302 104 L 305 128 Z',
  concept:
    'M 32 126 L 78 96 L 155 76 L 235 82 L 308 112 L 300 126 Z',
  bus:
    'M 30 128 L 30 56 L 305 56 L 305 128 Z',
  sedan:
    'M 38 128 L 52 102 L 112 94 L 155 74 L 235 76 L 272 96 L 304 106 L 304 128 Z',
};

export const SmartVehicleImage: React.FC<SmartVehicleImageProps> = ({
  vehicle,
  accentColor = '#f59e0b',
  className = 'h-52 sm:h-60',
}) => {
  const verified = VERIFIED_MEDIA[vehicle.id];
  const src = vehicle.imageUrl || verified?.imageUrl || '';
  const attribution = verified?.attribution || vehicle.imageAttribution;
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const showFallback = !src || failed;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-slate-950 border border-slate-700/70 ${className}`}
    >
      {!showFallback ? (
        <>
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-slate-800/80 flex items-center justify-center text-xs text-slate-400">
              Loading photo...
            </div>
          )}
          <img
            src={src}
            alt={`${vehicle.brandName} ${vehicle.name}`}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent px-3 py-1.5 flex items-center justify-between text-[10px] text-slate-300">
            <span className="truncate">{attribution}</span>
            <span className="font-mono-tech text-amber-300 shrink-0 ml-2">
              {vehicle.year}
            </span>
          </div>
        </>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-900 to-slate-950">
          <svg viewBox="0 0 340 160" className="w-full max-w-xs">
            <line x1="15" y1="138" x2="325" y2="138" stroke="#334155" strokeWidth="3" />
            <path
              d={SILHOUETTE_PATHS[vehicle.imageFallbackType]}
              fill={accentColor}
              fillOpacity="0.28"
              stroke={accentColor}
              strokeWidth="3"
            />
            <circle cx="95" cy="130" r="16" fill="#0f172a" stroke="#94a3b8" strokeWidth="4" />
            <circle cx="245" cy="130" r="16" fill="#0f172a" stroke="#94a3b8" strokeWidth="4" />
          </svg>
          <div className="text-xs font-bold text-slate-300 text-center">
            {vehicle.brandName} {vehicle.name} ({vehicle.year})
          </div>
        </div>
      )}
    </div>
  );
};
