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
      {/* Header & Deck Picker */}
      <div className="bg-[#302e2b] border border-[#3f3d39] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#211f1c] border border-[#3f3d39] text-[#81b64c]">
            <Swords className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Stat Showdown vs. Turbo Bot
            </h2>
            <p className="text-xs sm:text-sm text-[#c3c0b9]">
              Best of 5 Rounds! Pick the stat where YOUR machine crushes Turbo Bot!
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
            className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              deckMode === 'all-stars'
                ? 'bg-[#81b64c] text-white'
                : 'bg-[#211f1c] text-[#c3c0b9] border border-[#3f3d39]'
            }`}
          >
            All-Stars Deck ({ALL_FLAGSHIP_CARDS.length})
          </button>
          <button
            type="button"
            disabled={unlockedPool.length < 2}
            onClick={() => {
              setDeckMode('garage');
              startNewMatch(unlockedPool);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-40 ${
              deckMode === 'garage'
                ? 'bg-[#81b64c] text-white'
                : 'bg-[#211f1c] text-[#c3c0b9] border border-[#3f3d39]'
            }`}
          >
            My Garage ({unlockedPool.length})
          </button>
        </div>
      </div>

      {/* Match Score Strip */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-[#302e2b] border border-[#81b64c]/60 rounded-2xl p-3">
          <div className="text-xs font-bold text-[#81b64c] uppercase">YOU</div>
          <div className="font-display text-3xl font-bold text-white">{playerScore}</div>
        </div>
        <div className="bg-[#211f1c] border border-[#3f3d39] rounded-2xl p-3 flex flex-col justify-center">
          <div className="text-xs font-bold text-[#98948c] uppercase">ROUND</div>
          <div className="font-mono-tech text-2xl font-bold text-[#e6a82e]">
            {round} / 5
          </div>
        </div>
        <div className="bg-[#302e2b] border border-[#d64545]/50 rounded-2xl p-3">
          <div className="text-xs font-bold text-[#f5b7b7] uppercase">TURBO BOT</div>
          <div className="font-display text-3xl font-bold text-white">{botScore}</div>
        </div>
      </div>

      {/* Match Over Banner */}
      {matchFinished && (
        <div className="bg-[#302e2b] border-2 border-[#e6a82e] rounded-2xl p-6 text-center space-y-3">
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
            className="chess-btn-green px-6 py-3 rounded-xl font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Another 5-Round Match</span>
          </button>
        </div>
      )}

      {/* Two Battling Cards */}
      <div className="grid lg:grid-cols-2 gap-5 items-stretch">
        {/* Player Card */}
        <div className="bg-[#302e2b] border-2 border-[#81b64c]/60 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-lg bg-[#81b64c]/20 text-[#95cc5c]">
              YOUR MACHINE
            </span>
            <span className="text-xs font-bold text-[#98948c]">
              {playerCard.brandName} • {playerCard.powertrain}
            </span>
          </div>

          <SmartVehicleImage vehicle={playerCard} className="h-48 sm:h-56" />

          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              {playerCard.name}
            </h3>
            <p className="text-xs text-[#c3c0b9]">{playerCard.tagline}</p>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold text-[#e6a82e] uppercase">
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
                  className={`w-full p-3 rounded-xl border flex items-center justify-between font-bold text-sm transition cursor-pointer disabled:cursor-default ${
                    isPicked
                      ? 'bg-[#81b64c] text-white border-[#95cc5c] shadow'
                      : 'bg-[#211f1c] border-[#3f3d39] text-[#f5f3ef] hover:border-[#81b64c]'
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
        <div className="bg-[#302e2b] border border-[#3f3d39] rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-lg bg-[#211f1c] text-[#f5b7b7]">
                🤖 TURBO BOT’S CARD
              </span>
              <span className="text-xs font-bold text-[#98948c]">
                {pickedStat ? `${botCard.brandName} • ${botCard.powertrain}` : 'Mystery Challenger'}
              </span>
            </div>

            {!pickedStat ? (
              <div className="h-64 sm:h-80 rounded-xl bg-[#211f1c] border border-[#3f3d39] flex flex-col items-center justify-center p-6 text-center space-y-3">
                <div className="text-6xl animate-float-slow">🤖</div>
                <div className="font-display text-2xl font-bold text-white">
                  Turbo Bot Ready!
                </div>
                <p className="text-sm text-[#c3c0b9] max-w-xs">
                  Is your {playerCard.name} built for speed, torque, or heavy hauling? Pick a stat on the left to reveal Turbo Bot’s card!
                </p>
              </div>
            ) : (
              <>
                <SmartVehicleImage vehicle={botCard} className="h-48 sm:h-56" />
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {botCard.name}
                  </h3>
                  <p className="text-xs text-[#c3c0b9]">{botCard.tagline}</p>
                </div>
                <div className="space-y-2">
                  {SHOWDOWN_STATS.map((st) => {
                    const isPicked = pickedStat === st.key;
                    const val = botCard.specs[st.key];
                    return (
                      <div
                        key={st.key}
                        className={`p-3 rounded-xl border flex items-center justify-between text-sm font-bold ${
                          isPicked
                            ? 'bg-[#3c3a36] border-[#e6a82e] text-white'
                            : 'bg-[#211f1c] border-[#3f3d39] text-[#98948c]'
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
                className={`p-3 rounded-xl font-bold text-sm text-center border ${
                  roundOutcome === 'win'
                    ? 'bg-[#81b64c]/20 border-[#81b64c] text-[#95cc5c]'
                    : roundOutcome === 'lose'
                      ? 'bg-[#d64545]/20 border-[#d64545]/60 text-[#f5b7b7]'
                      : 'bg-[#e6a82e]/20 border-[#e6a82e]/60 text-[#f5d98c]'
                }`}
              >
                {roundOutcome === 'win' && '🎉 You won this round!'}
                {roundOutcome === 'lose' && '🤖 Turbo Bot took this round!'}
                {roundOutcome === 'tie' && '🤝 Exact tie!'}
              </div>
              <button
                type="button"
                onClick={handleNextRound}
                className="chess-btn-green w-full py-3.5 rounded-xl font-display font-bold text-base cursor-pointer inline-flex items-center justify-center gap-2"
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
