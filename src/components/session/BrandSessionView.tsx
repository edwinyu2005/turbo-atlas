import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  Square,
  Volume2,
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

type PitStopKind =
  | 'badge'
  | 'history'
  | 'flagships'
  | 'mechanics'
  | 'video'
  | 'spotter'
  | 'quiz';

export const BrandSessionView: React.FC<BrandSessionViewProps> = ({
  brand,
  onExitToAtlas,
  onGoToGarage,
}) => {
  const { progress, markPitStopDone, resetBrandProgress } = useProgress();
  const [stopIdx, setStopIdx] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetNonce, setResetNonce] = useState(0);
  const skipNextAutoMarkRef = useRef(false);

  const pitStops = useMemo(() => {
    const base: Array<{ kind: PitStopKind; name: string; emoji: string }> = [
      { kind: 'badge', name: 'Badge', emoji: '🛡️' },
      { kind: 'history', name: 'History', emoji: '⏳' },
      { kind: 'flagships', name: 'Flagships', emoji: '🏎️' },
    ];
    if (brand.mechanicsLabId) {
      base.push({ kind: 'mechanics', name: 'Mechanics Lab', emoji: '🔧' });
    }
    base.push(
      { kind: 'video', name: 'Action Video', emoji: '🎬' },
      { kind: 'spotter', name: 'Fun & Spotter', emoji: '🤯' },
      { kind: 'quiz', name: 'Trophy Quiz', emoji: '🏆' }
    );
    return base.map((item, idx) => ({
      id: idx,
      kind: item.kind,
      label: `${idx + 1}. ${item.name}`,
      emoji: item.emoji,
    }));
  }, [brand.mechanicsLabId]);

  const safeStopIdx = Math.min(stopIdx, pitStops.length - 1);
  const activeStop = pitStops[safeStopIdx];

  const completedStops = progress.completedPitStops[brand.id] ?? [];
  const isCompleted = progress.completedBrands.includes(brand.id);
  const hasProgress = completedStops.length > 0 || isCompleted;

  useEffect(() => {
    setStopIdx(0);
    setConfirmReset(false);
  }, [brand.id]);

  useEffect(() => {
    if (!confirmReset) return;
    const t = window.setTimeout(() => setConfirmReset(false), 4000);
    return () => window.clearTimeout(t);
  }, [confirmReset]);

  useEffect(() => {
    if (skipNextAutoMarkRef.current) {
      skipNextAutoMarkRef.current = false;
    } else {
      markPitStopDone(brand.id, safeStopIdx);
    }
    stopSpeaking();
    setSpeaking(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [brand.id, safeStopIdx]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleResetClick = () => {
    soundEngine.playClick();
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    skipNextAutoMarkRef.current = true;
    resetBrandProgress(brand.id);
    setConfirmReset(false);
    setStopIdx(0);
    setResetNonce((n) => n + 1);
  };

  const getReadScript = (): string => {
    const kind = activeStop.kind;
    if (kind === 'badge') {
      return `${brand.name}, from ${brand.country}. ${brand.superpowerTagline}. ${brand.heroSummary}`;
    }
    if (kind === 'history') {
      return `${brand.name} History Time Machine. ${brand.timeline
        .map((t) => `In ${t.year}: ${t.title}. ${t.description}`)
        .join(' ')}`;
    }
    if (kind === 'flagships') {
      return `${brand.name} Flagship Showroom. ${brand.flagships
        .map((f) => `${f.name} from ${f.year}: ${f.tagline}. ${f.kidScaleFact}`)
        .join(' ')}`;
    }
    if (kind === 'video') {
      return `Action Theater for ${brand.name}. ${brand.videos
        .map((v) => `${v.title}. ${v.caption}`)
        .join(' ')}`;
    }
    if (kind === 'spotter') {
      return `${brand.name} Road Spotter Guide. ${brand.spotterGuide.logoStory}`;
    }
    return `${brand.name} Trophy Challenge! Answer the questions to unlock your cards and stamp.`;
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
      {/* Sticky Session Subheader & Dynamic Pit-Stop Track */}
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

          <div className="flex items-center gap-2">
            {hasProgress && (
              <button
                type="button"
                onClick={handleResetClick}
                className={`px-3 py-2 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer transition ${
                  confirmReset
                    ? 'bg-rose-500 text-white border-rose-300 shadow-lg'
                    : 'bg-rose-500/15 hover:bg-rose-500/25 border-rose-400/40 text-rose-200'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{confirmReset ? 'Confirm Reset?' : 'Reset Progress'}</span>
              </button>
            )}

            {progress.readAloudEnabled && activeStop.kind !== 'mechanics' && (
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
        </div>

        {/* Dynamic Pit-Stop Stepper */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {pitStops.map((stop) => {
            const active = safeStopIdx === stop.id;
            const visited = completedStops.includes(stop.id);
            return (
              <button
                key={stop.kind}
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
        {activeStop.kind === 'badge' && <BadgeOriginStop brand={brand} />}
        {activeStop.kind === 'history' && (
          <TimelineStop key={`${brand.id}-${resetNonce}`} brand={brand} />
        )}
        {activeStop.kind === 'flagships' && <FlagshipShowroomStop brand={brand} />}
        {activeStop.kind === 'mechanics' && brand.mechanicsLabId && (
          <MechanicsLabHost
            labId={brand.mechanicsLabId}
            brandTieIn={brand.mechanicsBrandTieIn}
          />
        )}
        {activeStop.kind === 'video' && <VideoTheaterStop brand={brand} />}
        {activeStop.kind === 'spotter' && <FunFactsSpotterStop brand={brand} />}
        {activeStop.kind === 'quiz' && (
          <QuizUnlockStop
            key={`${brand.id}-${resetNonce}`}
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
          disabled={safeStopIdx === 0}
          onClick={() => {
            soundEngine.playClick();
            setStopIdx((i) => Math.max(0, i - 1));
          }}
          className="px-5 py-3.5 rounded-2xl bg-slate-900 border border-slate-700 text-sm font-bold text-slate-200 disabled:opacity-35 inline-flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed hover:border-slate-500"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous Pit Stop</span>
        </button>

        {safeStopIdx < pitStops.length - 1 && (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setStopIdx((i) => Math.min(pitStops.length - 1, i + 1));
            }}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer shadow-lg"
          >
            <span>Next: {pitStops[safeStopIdx + 1].label}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
