import React, { useState } from 'react';
import { Swords, RotateCcw, Trophy } from 'lucide-react';
import type { FlagshipVehicle, ShowdownStatKey } from '../../types/brand';
import { ALL_FLAGSHIP_CARDS } from '../../data/brands';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/soundEngine';
import { SmartVehicleImage } from '../common/SmartVehicleImage';

export const SHOWDOWN_STATS: Array<{
  key: ShowdownStatKey;
  label: string;
  unit: string;
  lowerWins?: boolean;
  emoji: string;
}> = [
  { key: 'topSpeedMph', label: 'Top Speed', unit: 'MPH', emoji: '🚀' },
  { key: 'horsepower', label: 'Horsepower', unit: 'HP', emoji: '🐎' },
  { key: 'torqueNm', label: 'Torque (Twist)', unit: 'Nm', emoji: '💪' },
  {
    key: 'zeroToSixtySec',
    label: '0–60 Sprint (Faster!)',
    unit: 'sec',
    lowerWins: true,
    emoji: '⏱️',
  },
  { key: 'weightTons', label: 'Heavy Haul Weight', unit: 'Tons', emoji: '🏋️' },
];

export function compareShowdownStat(
  playerCard: FlagshipVehicle,
  botCard: FlagshipVehicle,
  statKey: ShowdownStatKey
): 'win' | 'lose' | 'tie' {
  const a = playerCard.specs[statKey];
  const b = botCard.specs[statKey];
  if (a === b) return 'tie';
  const lowerWins = statKey === 'zeroToSixtySec';
  if (lowerWins) return a < b ? 'win' : 'lose';
  return a > b ? 'win' : 'lose';
}

function drawPair(pool: FlagshipVehicle[]): [FlagshipVehicle, FlagshipVehicle] {
  const first = pool[Math.floor(Math.random() * pool.length)];
  const others = pool.filter((c) => c.id !== first.id);
  const second =
    others[Math.floor(Math.random() * others.length)] ?? first;
  return [first, second];
}

export const StatShowdownView: React.FC = () => {
  const { progress, recordShowdownWin } = useProgress();
  const [deckMode, setDeckMode] = useState<'all-stars' | 'garage'>('all-stars');

  const unlockedPool = ALL_FLAGSHIP_CARDS.filter((c) =>
    progress.unlockedCards.includes(c.id)
  );
  const activePool =
    deckMode === 'garage' && unlockedPool.length >= 2
      ? unlockedPool
      : ALL_FLAGSHIP_CARDS;

  const [[playerCard, botCard], setPair] = useState<
    [FlagshipVehicle, FlagshipVehicle]
  >(() => drawPair(activePool));
  const [round, setRound] = useState(1);
  const [playerScore, setPlayerScore] = useState(0);
  const [botScore, setBotScore] = useState(0);
  const [pickedStat, setPickedStat] = useState<ShowdownStatKey | null>(null);
  const [roundOutcome, setRoundOutcome] = useState<'win' | 'lose' | 'tie' | null>(null);
  const [matchFinished, setMatchFinished] = useState(false);

  const startNewMatch = (customPool?: FlagshipVehicle[]) => {
    soundEngine.playClick();
    const p = customPool ?? activePool;
    setPair(drawPair(p));
    setRound(1);
    setPlayerScore(0);
    setBotScore(0);
    setPickedStat(null);
    setRoundOutcome(null);
    setMatchFinished(false);
  };

  const handlePickStat = (statKey: ShowdownStatKey) => {
    if (pickedStat || matchFinished) return;
    const outcome = compareShowdownStat(playerCard, botCard, statKey);
    setPickedStat(statKey);
    setRoundOutcome(outcome);

    let nextPlayer = playerScore;
    let nextBot = botScore;
    if (outcome === 'win') {
      nextPlayer += 1;
      setPlayerScore(nextPlayer);
      soundEngine.playCorrect();
    } else if (outcome === 'lose') {
      nextBot += 1;
      setBotScore(nextBot);
      soundEngine.playTryAgain();
    } else {
      soundEngine.playClick();
    }

    if (round >= 5) {
      setMatchFinished(true);
      if (nextPlayer > nextBot) {
        soundEngine.playUnlockFanfare();
        recordShowdownWin();
      }
    }
  };

  const handleNextRound = () => {
    soundEngine.playClick();
    setRound((r) => r + 1);
    setPair(drawPair(activePool));
    setPickedStat(null);
    setRoundOutcome(null);
  };

  return (
    <div className="space-y-5">
      {/* Header & Scoreboard */}
      <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-rose-500/20 text-rose-300">
            <Swords className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Stat Showdown vs. Turbo Bot
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Best of 5 Rounds! Pick the stat where YOUR machine crushes Turbo Bot’s card!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setDeckMode('all-stars');
              startNewMatch(ALL_FLAGSHIP_CARDS);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
              deckMode === 'all-stars'
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-slate-800 text-slate-300 border-slate-700'
            }`}
          >
            ⭐ All-Stars Deck ({ALL_FLAGSHIP_CARDS.length})
          </button>
          <button
            type="button"
            disabled={unlockedPool.length < 2}
            onClick={() => {
              setDeckMode('garage');
              startNewMatch(unlockedPool);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer disabled:opacity-40 ${
              deckMode === 'garage'
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-slate-800 text-slate-300 border-slate-700'
            }`}
          >
            🃏 My Garage ({unlockedPool.length})
          </button>
        </div>
      </div>

      {/* Match Score Strip */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-emerald-500/15 border border-emerald-400/40 rounded-2xl p-3">
          <div className="text-xs font-bold text-emerald-300 uppercase">YOU</div>
          <div className="font-display text-3xl font-bold text-white">{playerScore}</div>
        </div>
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-3 flex flex-col justify-center">
          <div className="text-xs font-bold text-slate-400 uppercase">ROUND</div>
          <div className="font-mono-tech text-2xl font-bold text-amber-300">
            {round} / 5
          </div>
        </div>
        <div className="bg-rose-500/15 border border-rose-400/40 rounded-2xl p-3">
          <div className="text-xs font-bold text-rose-300 uppercase">TURBO BOT</div>
          <div className="font-display text-3xl font-bold text-white">{botScore}</div>
        </div>
      </div>

      {/* Match Over Banner */}
      {matchFinished && (
        <div className="bg-gradient-to-r from-amber-500/25 via-slate-900 to-amber-500/25 border-2 border-amber-400 rounded-3xl p-6 text-center space-y-3">
          <div className="text-4xl">
            {playerScore > botScore ? '🏆' : playerScore === botScore ? '🤝' : '🤖'}
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {playerScore > botScore
              ? 'VICTORY! You Outsmarted Turbo Bot! (+60 XP)'
              : playerScore === botScore
                ? 'Photo-Finish Tie Game!'
                : 'Turbo Bot Won This Match — Rematch!'}
          </h3>
          <button
            type="button"
            onClick={() => startNewMatch()}
            className="px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Another 5-Round Match</span>
          </button>
        </div>
      )}

      {/* Two Battling Cards */}
      <div className="grid lg:grid-cols-2 gap-5 items-stretch">
        {/* Player Card */}
        <div className="bg-slate-900/95 border-2 border-emerald-400/60 rounded-3xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
              YOUR MACHINE
            </span>
            <span className="text-xs font-bold text-slate-400">
              {playerCard.brandName} • {playerCard.powertrain}
            </span>
          </div>

          <SmartVehicleImage vehicle={playerCard} className="h-48 sm:h-56" />

          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              {playerCard.name}
            </h3>
            <p className="text-xs text-slate-300">{playerCard.tagline}</p>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold text-amber-300 uppercase">
              {pickedStat ? 'Round Stat Comparison:' : '👇 Tap Your Winning Stat!'}
            </div>
            {SHOWDOWN_STATS.map((st) => {
              const isPicked = pickedStat === st.key;
              const val = playerCard.specs[st.key];
              const displayVal =
                st.key === 'zeroToSixtySec' && val >= 50 ? '99.9 (Slow)' : `${val.toLocaleString()} ${st.unit}`;
              return (
                <button
                  key={st.key}
                  type="button"
                  disabled={!!pickedStat}
                  onClick={() => handlePickStat(st.key)}
                  className={`w-full p-3 rounded-2xl border-2 flex items-center justify-between font-bold text-sm transition cursor-pointer disabled:cursor-default ${
                    isPicked
                      ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-lg'
                      : 'bg-slate-950/85 border-slate-700 text-slate-100 hover:border-amber-400'
                  }`}
                >
                  <span>
                    {st.emoji} {st.label}
                  </span>
                  <span className="font-mono-tech">{displayVal}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Turbo Bot Card */}
        <div className="bg-slate-900/95 border-2 border-rose-400/50 rounded-3xl p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-rose-500/20 text-rose-300">
                🤖 TURBO BOT’S CARD
              </span>
              <span className="text-xs font-bold text-slate-400">
                {pickedStat ? `${botCard.brandName} • ${botCard.powertrain}` : 'Mystery Challenger'}
              </span>
            </div>

            {!pickedStat ? (
              <div className="h-64 sm:h-80 rounded-2xl bg-gradient-to-br from-slate-950 via-rose-950/25 to-slate-950 border border-slate-800 flex flex-col items-center justify-center p-6 text-center space-y-3">
                <div className="text-6xl animate-float-slow">🤖</div>
                <div className="font-display text-2xl font-bold text-white">
                  Turbo Bot Ready!
                </div>
                <p className="text-sm text-slate-300 max-w-xs">
                  Is your {playerCard.name} built for speed, torque, or heavy hauling? Pick a stat on the left to reveal Turbo Bot’s challenger!
                </p>
              </div>
            ) : (
              <>
                <SmartVehicleImage vehicle={botCard} className="h-48 sm:h-56" />
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {botCard.name}
                  </h3>
                  <p className="text-xs text-slate-300">{botCard.tagline}</p>
                </div>
                <div className="space-y-2">
                  {SHOWDOWN_STATS.map((st) => {
                    const isPicked = pickedStat === st.key;
                    const val = botCard.specs[st.key];
                    return (
                      <div
                        key={st.key}
                        className={`p-3 rounded-2xl border flex items-center justify-between text-sm font-bold ${
                          isPicked
                            ? 'bg-rose-500/25 border-rose-400 text-white'
                            : 'bg-slate-950/60 border-slate-800 text-slate-400'
                        }`}
                      >
                        <span>
                          {st.emoji} {st.label}
                        </span>
                        <span className="font-mono-tech">
                          {val.toLocaleString()} {st.unit}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {pickedStat && !matchFinished && (
            <div className="pt-2 space-y-3">
              <div
                className={`p-3.5 rounded-2xl font-bold text-sm text-center border ${
                  roundOutcome === 'win'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : roundOutcome === 'lose'
                      ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : 'bg-amber-500/20 border-amber-400 text-amber-200'
                }`}
              >
                {roundOutcome === 'win' && '🎉 You won this round!'}
                {roundOutcome === 'lose' && '🤖 Turbo Bot took this round!'}
                {roundOutcome === 'tie' && '🤝 Exact tie!'}
              </div>
              <button
                type="button"
                onClick={handleNextRound}
                className="w-full py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-base cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <Trophy className="w-4 h-4" />
                <span>Next Round ({round + 1}/5)</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
