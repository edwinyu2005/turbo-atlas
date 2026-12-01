import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Volume2,
  Square,
} from 'lucide-react';
import type { BrandSession } from '../../types/brand';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/soundEngine';
import { speakText, stopSpeaking } from '../../utils/readAloud';
import { BadgeOriginStop } from './pitstops/BadgeOriginStop';
import { TimelineStop } from './pitstops/TimelineStop';
import { FlagshipShowroomStop } from './pitstops/FlagshipShowroomStop';
import { MechanicsLabHost } from '../mechanics/MechanicsLabHost';
import { VideoTheaterStop } from './pitstops/VideoTheaterStop';
import { FunFactsSpotterStop } from './pitstops/FunFactsSpotterStop';
import { QuizUnlockStop } from './pitstops/QuizUnlockStop';

interface BrandSessionViewProps {
  brand: BrandSession;
  onExitToAtlas: () => void;
  onGoToGarage: () => void;
}

const PIT_STOPS = [
  { id: 0, label: '1. Badge', emoji: '🛡️' },
  { id: 1, label: '2. History', emoji: '⏳' },
  { id: 2, label: '3. Flagships', emoji: '🏎️' },
  { id: 3, label: '4. Mechanics Lab', emoji: '🔧' },
  { id: 4, label: '5. Action Video', emoji: '🎬' },
  { id: 5, label: '6. Fun & Spotter', emoji: '🤯' },
  { id: 6, label: '7. Trophy Quiz', emoji: '🏆' },
];

export const BrandSessionView: React.FC<BrandSessionViewProps> = ({
  brand,
  onExitToAtlas,
  onGoToGarage,
}) => {
  const { progress, markPitStopDone } = useProgress();
  const [stopIdx, setStopIdx] = useState(0);
  const [speaking, setSpeaking] = useState(false);

  const completedStops = progress.completedPitStops[brand.id] ?? [];

  useEffect(() => {
    markPitStopDone(brand.id, stopIdx);
    stopSpeaking();
    setSpeaking(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [brand.id, stopIdx]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const getReadScript = (): string => {
    if (stopIdx === 0) {
      return `${brand.name}, from ${brand.country}. ${brand.superpowerTagline}. ${brand.heroSummary}`;
    }
    if (stopIdx === 1) {
      return `${brand.name} History Time Machine. ${brand.timeline
        .map((t) => `In ${t.year}: ${t.title}. ${t.description}`)
        .join(' ')}`;
    }
    if (stopIdx === 2) {
      return `${brand.name} Flagship Showroom. ${brand.flagships
        .map((f) => `${f.name} from ${f.year}: ${f.tagline}. ${f.kidScaleFact}`)
        .join(' ')}`;
    }
    if (stopIdx === 4) {
      return `Action Theater for ${brand.name}. ${brand.videos
        .map((v) => `${v.title}. ${v.caption}`)
        .join(' ')}`;
    }
    if (stopIdx === 5) {
      return `${brand.name} Road Spotter Guide. ${brand.spotterGuide.logoStory}`;
    }
    return `${brand.name} Trophy Challenge! Answer the questions to unlock your cards and badge.`;
  };

  const toggleVoice = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      setSpeaking(true);
      speakText(getReadScript(), () => setSpeaking(false));
    }
  };

  return (
    <div className="space-y-5">
      {/* Sticky Session Subheader & 7-Pit-Stop Track */}
      <div className="bg-slate-900/95 border border-slate-700/80 rounded-3xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onExitToAtlas();
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to World Atlas</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xl">{brand.flagEmoji}</span>
            <span className="font-display font-bold text-lg sm:text-xl text-white">
              {brand.name} Mission
            </span>
          </div>

          {progress.readAloudEnabled && stopIdx !== 3 && (
            <button
              type="button"
              onClick={toggleVoice}
              className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-xs font-bold text-sky-200 inline-flex items-center gap-1.5 cursor-pointer"
            >
              {speaking ? (
                <Square className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{speaking ? 'Stop Voice' : 'Read to Me'}</span>
            </button>
          )}
        </div>

        {/* 7-Pit-Stop Stepper */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {PIT_STOPS.map((stop) => {
            const active = stopIdx === stop.id;
            const visited = completedStops.includes(stop.id);
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setStopIdx(stop.id);
                }}
                className={`shrink-0 px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-md'
                    : visited
                      ? 'bg-emerald-500/15 text-emerald-200 border-emerald-500/40 hover:border-emerald-400'
                      : 'bg-slate-950/70 text-slate-400 border-slate-800 hover:border-slate-600'
                }`}
              >
                <span>{stop.emoji}</span>
                <span>{stop.label}</span>
                {visited && !active && <Check className="w-3 h-3 text-emerald-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Pit Stop Body */}
      <div>
        {stopIdx === 0 && <BadgeOriginStop brand={brand} />}
        {stopIdx === 1 && <TimelineStop brand={brand} />}
        {stopIdx === 2 && <FlagshipShowroomStop brand={brand} />}
        {stopIdx === 3 && (
          <MechanicsLabHost
            labId={brand.mechanicsLabId}
            brandTieIn={brand.mechanicsBrandTieIn}
          />
        )}
        {stopIdx === 4 && <VideoTheaterStop brand={brand} />}
        {stopIdx === 5 && <FunFactsSpotterStop brand={brand} />}
        {stopIdx === 6 && (
          <QuizUnlockStop
            brand={brand}
            onFinishToAtlas={onExitToAtlas}
            onGoToGarage={onGoToGarage}
          />
        )}
      </div>

      {/* Bottom Prev / Next Controls */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={stopIdx === 0}
          onClick={() => {
            soundEngine.playClick();
            setStopIdx((i) => Math.max(0, i - 1));
          }}
          className="px-5 py-3.5 rounded-2xl bg-slate-900 border border-slate-700 text-sm font-bold text-slate-200 disabled:opacity-35 inline-flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed hover:border-slate-500"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous Pit Stop</span>
        </button>

        {stopIdx < PIT_STOPS.length - 1 && (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setStopIdx((i) => Math.min(PIT_STOPS.length - 1, i + 1));
            }}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer shadow-lg"
          >
            <span>Next: {PIT_STOPS[stopIdx + 1].label}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
