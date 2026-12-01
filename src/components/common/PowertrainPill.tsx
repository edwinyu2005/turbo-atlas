import React, { useState } from 'react';
import type { PowertrainType, VehicleTag } from '../../types/brand';
import {
  POWERTRAIN_GLOSSARY,
  VEHICLE_TAG_GLOSSARY,
  type GlossaryEntry,
} from '../../data/powertrainGlossary';
import { soundEngine } from '../../utils/soundEngine';

interface PowertrainPillProps {
  powertrain?: PowertrainType;
  tag?: VehicleTag;
}

export const PowertrainPill: React.FC<PowertrainPillProps> = ({
  powertrain,
  tag,
}) => {
  const [open, setOpen] = useState(false);
  const entry: GlossaryEntry | undefined = powertrain
    ? POWERTRAIN_GLOSSARY[powertrain]
    : tag
      ? VEHICLE_TAG_GLOSSARY[tag]
      : undefined;

  if (!entry) return null;

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          soundEngine.playClick();
          setOpen((v) => !v);
        }}
        title="Tap to learn what this means!"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-extrabold border cursor-pointer transition hover:scale-105 ${entry.colorClass}`}
      >
        <span>{entry.emoji}</span>
        <span>{entry.shortLabel}</span>
        <span className="opacity-70 text-[10px]">ⓘ</span>
      </button>

      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-x-4 bottom-4 sm:absolute sm:inset-auto sm:left-0 sm:top-full sm:mt-2 z-50 sm:w-72 bg-slate-900 border-2 border-amber-400/70 rounded-2xl p-3.5 shadow-2xl text-left"
        >
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="font-display font-bold text-amber-300 text-sm">
              {entry.emoji} {entry.fullName}
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs px-2 py-0.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">
            {entry.kidExplanation}
          </p>
          <div className="text-[11px] text-sky-300 mt-2">
            <strong>Examples:</strong> {entry.example}
          </div>
        </div>
      )}
    </div>
  );
};
