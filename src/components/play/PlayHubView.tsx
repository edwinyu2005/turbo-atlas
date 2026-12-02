import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';
import { ArcadeHubView } from '../arcade/ArcadeHubView';
import { StatShowdownView } from '../game/StatShowdownView';

type PlayActivity = null | 'drag' | 'highway' | 'hill' | 'showdown';

const GAME_TILES: Array<{
  id: Exclude<PlayActivity, null>;
  emoji: string;
  title: string;
  subtitle: string;
  badge: string;
}> = [
  {
    id: 'drag',
    emoji: '🏎️',
    title: 'Quarter-Mile Drag Strip',
    subtitle: 'Watch the countdown tree lights and shift cleanly at redline!',
    badge: '1/4 Mile Sprint',
  },
  {
    id: 'highway',
    emoji: '🛣️',
    title: 'Turbo Highway Test-Drive',
    subtitle: 'Switch lanes, dodge cones, grab shields, and fire Nitro boost!',
    badge: '3-Lane Reflex',
  },
  {
    id: 'hill',
    emoji: '⛰️',
    title: '4x4 & Heavy-Haul Hill Climb',
    subtitle: 'Flip on 4-Low Diff Lock to conquer steep muddy mountain slopes!',
    badge: 'Torque Climber',
  },
  {
    id: 'showdown',
    emoji: '⚔️',
    title: 'Stat Showdown Card Battle',
    subtitle: 'Pick top speed, horsepower, torque, or 0–60 to beat Turbo Bot!',
    badge: 'Best of 5',
  },
];

export const PlayHubView: React.FC = () => {
  const [activity, setActivity] = useState<PlayActivity>(null);

  if (!activity) {
    return (
      <div className="space-y-5 max-w-5xl mx-auto">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Play & Race
          </h1>
          <p className="text-sm text-[#c3c0b9]">
            Pick a driving game or card battle — every car drives using its real specs!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {GAME_TILES.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActivity(game.id);
              }}
              className="group bg-[#302e2b] hover:bg-[#3a3733] border border-[#3f3d39] border-b-4 border-b-[#211f1c] rounded-2xl p-6 text-left flex flex-col justify-between gap-4 cursor-pointer transition shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-14 h-14 rounded-2xl bg-[#262421] border border-[#3f3d39] flex items-center justify-center text-3xl">
                  {game.emoji}
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#262421] border border-[#3f3d39] text-xs font-bold text-[#c3c0b9]">
                  {game.badge}
                </span>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-white group-hover:text-[#95cc5c] transition">
                  {game.title}
                </h2>
                <p className="text-sm text-[#c3c0b9] mt-1 leading-relaxed">
                  {game.subtitle}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#81b64c]">
                <span>Play Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-6xl mx-auto">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setActivity(null);
          }}
          className="chess-btn-neutral px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Games</span>
        </button>

        <span className="font-display font-bold text-base text-[#c3c0b9]">
          {GAME_TILES.find((g) => g.id === activity)?.emoji}{' '}
          {GAME_TILES.find((g) => g.id === activity)?.title}
        </span>
      </div>

      {activity === 'showdown' ? (
        <StatShowdownView />
      ) : (
        <ArcadeHubView forcedMode={activity} />
      )}
    </div>
  );
};
