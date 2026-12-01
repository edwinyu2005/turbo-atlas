import React from 'react';
import type { BrandSession } from '../../../types/brand';
import { SmartVehicleImage } from '../../common/SmartVehicleImage';
import { PowertrainPill } from '../../common/PowertrainPill';
import { FlagshipCompareChart } from '../../charts/FlagshipCompareChart';

interface FlagshipShowroomStopProps {
  brand: BrandSession;
}

export const FlagshipShowroomStop: React.FC<FlagshipShowroomStopProps> = ({
  brand,
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-5">
        <h3 className="font-display text-2xl font-bold text-white">
          🏎️ Flagship Showroom: Classics, Modern Beasts & Concept Cars
        </h3>
        <p className="text-sm text-slate-300 mt-1">
          Tap any <span className="text-amber-300 font-bold">Powertrain or Category badge (ⓘ)</span> to learn what EV, HEV, PHEV, Diesel, Legacy Classic, or Concept Car means!
        </p>
      </div>

      {/* 4 Flagship Vehicle Cards */}
      <div className="grid md:grid-cols-2 gap-5">
        {brand.flagships.map((car) => (
          <div
            key={car.id}
            className="bg-slate-900/95 border border-slate-700/80 rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-lg"
          >
            <div className="space-y-3">
              <SmartVehicleImage
                vehicle={car}
                accentColor={brand.accentPrimary}
                className="h-52 sm:h-56"
              />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {car.name}
                  </h4>
                  <span className="font-mono-tech text-xs font-bold px-2.5 py-1 rounded-full bg-slate-800 text-amber-300">
                    {car.year}
                  </span>
                </div>
                <p className="text-sm text-sky-200 font-semibold mt-0.5">
                  {car.tagline}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <PowertrainPill powertrain={car.powertrain} />
                {car.tags.map((t) => (
                  <PowertrainPill key={t} tag={t} />
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {/* 4 Key Numbers Grid */}
              <div className="grid grid-cols-4 gap-2 text-center bg-slate-950/80 border border-slate-800 rounded-2xl p-2.5">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Power</div>
                  <div className="font-mono-tech text-sm font-bold text-white">
                    {car.specs.horsepower} <span className="text-[10px]">HP</span>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Torque</div>
                  <div className="font-mono-tech text-sm font-bold text-amber-300">
                    {car.specs.torqueNm} <span className="text-[10px]">Nm</span>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Top Spd</div>
                  <div className="font-mono-tech text-sm font-bold text-sky-300">
                    {car.specs.topSpeedMph} <span className="text-[10px]">mph</span>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">0–60</div>
                  <div className="font-mono-tech text-sm font-bold text-emerald-300">
                    {car.specs.zeroToSixtySec >= 50 ? '—' : `${car.specs.zeroToSixtySec}s`}
                  </div>
                </div>
              </div>

              {/* Real-World Scale Translator */}
              <div className="bg-amber-400/10 border border-amber-400/30 rounded-2xl p-3 text-xs sm:text-sm text-amber-100 leading-relaxed">
                <strong className="text-amber-300">📏 Real-World Scale:</strong>{' '}
                {car.kidScaleFact}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Comparison Bar Charts */}
      <FlagshipCompareChart
        flagships={brand.flagships}
        accentColor={brand.accentPrimary}
      />
    </div>
  );
};
