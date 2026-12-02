import React, { useState } from 'react';
import { Trophy, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import type { BrandSession } from '../../../types/brand';
import { MECHANICS_LABS_META } from '../../../data/mechanicsLabsMeta';
import { useProgress } from '../../../context/ProgressContext';
import { soundEngine } from '../../../utils/soundEngine';

interface QuizUnlockStopProps {
  brand: BrandSession;
  onFinishToAtlas: () => void;
  onGoToGarage: () => void;
}

export const QuizUnlockStop: React.FC<QuizUnlockStopProps> = ({
  brand,
  onFinishToAtlas,
  onGoToGarage,
}) => {
  const { progress, completeBrandSession } = useProgress();
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);
  const [unlockedNow, setUnlockedNow] = useState(
    progress.completedBrands.includes(brand.id)
  );

  const labMeta = brand.mechanicsLabId
    ? MECHANICS_LABS_META[brand.mechanicsLabId]
    : null;
  const currentQ = brand.quiz[qIndex];
  const isCorrect = selectedOption === currentQ?.correctIndex;

  const handleChoose = (optIdx: number) => {
    if (isCorrect) return;
    setSelectedOption(optIdx);
    if (optIdx === currentQ.correctIndex) {
      soundEngine.playCorrect();
      setSolvedCount((c) => c + 1);
      setShowHint(false);
    } else {
      soundEngine.playTryAgain();
      setShowHint(true);
    }
  };

  const handleNextQuestion = () => {
    soundEngine.playClick();
    if (qIndex + 1 < brand.quiz.length) {
      setQIndex((i) => i + 1);
      setSelectedOption(null);
      setShowHint(false);
    } else {
      soundEngine.playUnlockFanfare();
      completeBrandSession(
        brand.id,
        brand.flagships.map((f) => f.id),
        labMeta?.badgeId
      );
      setUnlockedNow(true);
    }
  };

  if (unlockedNow && (qIndex >= brand.quiz.length - 1 && isCorrect || progress.completedBrands.includes(brand.id) && qIndex === 0 && selectedOption === null)) {
    return (
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-900 border-2 border-amber-400 rounded-3xl p-6 sm:p-8 text-center space-y-6">
        {/* Confetti Particles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {['🏎️', '🏆', '⚡', '🔧', '⭐', '🎉', '🚛', '🔥'].map((emoji, i) => (
            <span
              key={i}
              className="absolute text-2xl animate-confetti"
              style={{ left: `${8 + i * 12}%`, top: '-10px', animationDelay: `${i * 0.12}s` }}
            >
              {emoji}
            </span>
          ))}
        </div>

        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-400/20 border border-emerald-400 text-emerald-200 font-extrabold text-xs uppercase">
            <Trophy className="w-4 h-4" />
            <span>Mission Complete!</span>
          </div>

          <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">
            {brand.flagEmoji} {brand.name} Mastered!
          </h3>
          <p className="text-slate-200 max-w-xl mx-auto text-sm sm:text-base">
            {labMeta
              ? `Awesome engineering work! You just unlocked ${brand.flagships.length} collectible Trading Cards for Stat Showdown, your ${brand.country} Passport Stamp, and the ${labMeta.badgeName} badge!`
              : `Awesome mission work! You just unlocked ${brand.flagships.length} collectible Trading Cards for Stat Showdown and your ${brand.country} Passport Stamp!`}
          </p>

          <div className="grid sm:grid-cols-3 gap-3 max-w-2xl mx-auto pt-2">
            <div className="bg-slate-950/80 border border-amber-400/40 rounded-2xl p-4">
              <div className="text-3xl mb-1">{brand.flagEmoji}</div>
              <div className="font-display font-bold text-amber-300">
                Passport Stamp
              </div>
              <div className="text-xs text-slate-300">{brand.country} ({brand.name})</div>
            </div>
            {labMeta ? (
              <div className="bg-slate-950/80 border border-sky-400/40 rounded-2xl p-4">
                <div className="text-3xl mb-1">{labMeta.badgeEmoji}</div>
                <div className="font-display font-bold text-sky-300">
                  {labMeta.badgeName}
                </div>
                <div className="text-xs text-slate-300">{labMeta.shortTitle}</div>
              </div>
            ) : (
              <div className="bg-slate-950/80 border border-sky-400/40 rounded-2xl p-4">
                <div className="text-3xl mb-1">🏆</div>
                <div className="font-display font-bold text-sky-300">
                  Brand Expert
                </div>
                <div className="text-xs text-slate-300">{brand.name} History Mastered</div>
              </div>
            )}
            <div className="bg-slate-950/80 border border-emerald-400/40 rounded-2xl p-4">
              <div className="text-3xl mb-1">🃏</div>
              <div className="font-display font-bold text-emerald-300">
                +{brand.flagships.length} Garage Cards
              </div>
              <div className="text-xs text-slate-300">Ready for Stat Showdown!</div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <button
              type="button"
              onClick={onGoToGarage}
              className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-base cursor-pointer shadow-lg transition"
            >
              🏆 Open My Garage & Passport
            </button>
            <button
              type="button"
              onClick={onFinishToAtlas}
              className="px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 font-display font-bold text-base cursor-pointer transition"
            >
              🗺️ Explore Another Brand
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Pit-Stop Trophy Challenge</span>
        </div>
        <span className="font-mono-tech text-xs text-slate-300">
          Question {qIndex + 1} / {brand.quiz.length} • Score: {solvedCount}
        </span>
      </div>

      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
        {currentQ.question}
      </h3>

      <div className="space-y-2.5">
        {currentQ.options.map((opt, idx) => {
          const picked = selectedOption === idx;
          const correctOpt = idx === currentQ.correctIndex;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleChoose(idx)}
              className={`w-full text-left p-4 rounded-2xl border-2 font-bold text-sm sm:text-base transition cursor-pointer flex items-center justify-between gap-3 ${
                picked && correctOpt
                  ? 'bg-emerald-500/25 border-emerald-400 text-white'
                  : picked && !correctOpt
                    ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                    : 'bg-slate-950/80 border-slate-700 text-slate-200 hover:border-amber-400/70'
              }`}
            >
              <span>{opt}</span>
              {picked && correctOpt && (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {showHint && !isCorrect && (
        <div className="bg-amber-400/15 border border-amber-400/40 rounded-2xl p-3.5 text-sm text-amber-100">
          <strong>💡 Pit-Crew Hint:</strong> {currentQ.hint} Try another option!
        </div>
      )}

      {isCorrect && (
        <div className="bg-emerald-500/15 border border-emerald-400/50 rounded-2xl p-4 space-y-3">
          <div className="font-bold text-emerald-300 text-sm sm:text-base">
            🎉 Spot On! {currentQ.explanation}
          </div>
          <button
            type="button"
            onClick={handleNextQuestion}
            className="px-5 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-display font-bold text-sm sm:text-base inline-flex items-center gap-2 cursor-pointer"
          >
            <span>
              {qIndex + 1 < brand.quiz.length
                ? 'Next Question'
                : 'Claim Your Trophy & Cards!'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
