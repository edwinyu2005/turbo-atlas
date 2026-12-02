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
      <div className="bg-[#302e2b] border border-[#3f3d39] rounded-2xl p-4 space-y-3 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onExitToAtlas();
            }}
            className="chess-btn-neutral px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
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
                    ? 'bg-[#d64545] text-white border-[#d64545] shadow-lg'
                    : 'bg-[#262421] hover:bg-[#d64545]/20 border-[#3f3d39] text-[#f5b7b7]'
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
                className="px-3.5 py-2 rounded-xl bg-[#262421] hover:bg-[#3c3a36] border border-[#3f3d39] text-xs font-bold text-[#c3c0b9] hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                {speaking ? (
                  <Square className="w-3.5 h-3.5 fill-current text-[#81b64c]" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#81b64c]" />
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
                    ? 'bg-[#81b64c] text-white border-[#95cc5c] shadow-md'
                    : visited
                      ? 'bg-[#262421] text-[#95cc5c] border-[#81b64c]/40 hover:border-[#81b64c]'
                      : 'bg-[#211f1c] text-[#98948c] border-[#3f3d39] hover:text-white'
                }`}
              >
                <span>{stop.emoji}</span>
                <span>{stop.label}</span>
                {visited && !active && <Check className="w-3 h-3 text-[#81b64c]" />}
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
          className="chess-btn-neutral px-5 py-3.5 rounded-xl text-sm font-bold disabled:opacity-35 inline-flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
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
            className="chess-btn-green px-6 py-3.5 rounded-xl font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer shadow-lg"
          >
            <span>Next: {pitStops[safeStopIdx + 1].label}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
