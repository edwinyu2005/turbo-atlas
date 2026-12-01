import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Flame, Play, RotateCcw } from 'lucide-react';
import type { FlagshipVehicle } from '../../types/brand';
import { getVehicleArcadeProfile } from '../../utils/arcadePhysics';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/soundEngine';

interface HighwayTestDriveGameProps {
  playerVehicle: FlagshipVehicle;
}

interface RoadObject {
  id: number;
  lane: 0 | 1 | 2;
  y: number;
  kind: 'cone' | 'traffic' | 'star' | 'nitro';
  color: string;
}

const BEST_SCORE_KEY = 'turbo_atlas_highway_best_v1';

export const HighwayTestDriveGame: React.FC<HighwayTestDriveGameProps> = ({
  playerVehicle,
}) => {
  const { addBonusXp } = useProgress();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const profile = useMemo(
    () => getVehicleArcadeProfile(playerVehicle),
    [playerVehicle]
  );

  const [status, setStatus] = useState<'ready' | 'playing' | 'over'>('ready');
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      return Number(window.localStorage.getItem(BEST_SCORE_KEY) || 0);
    } catch {
      return 0;
    }
  });
  const [hud, setHud] = useState({
    score: 0,
    mph: 0,
    miles: 0,
    shields: profile.shieldCharges,
    nitro: 100,
    nitroActive: false,
  });

  const simRef = useRef({
    status: 'ready' as 'ready' | 'playing' | 'over',
    lane: 1 as 0 | 1 | 2,
    visualX: 1,
    score: 0,
    miles: 0,
    shields: profile.shieldCharges,
    nitro: 100,
    nitroActive: false,
    dashOffset: 0,
    spawnTimer: 0,
    nextObjId: 1,
    objects: [] as RoadObject[],
    awardedRun: false,
  });

  const startRun = () => {
    soundEngine.playEngineRev(playerVehicle.powertrain === 'EV' ? 'ev' : 'v8');
    simRef.current = {
      status: 'playing',
      lane: 1,
      visualX: 1,
      score: 0,
      miles: 0,
      shields: profile.shieldCharges,
      nitro: 100,
      nitroActive: false,
      dashOffset: 0,
      spawnTimer: 0.4,
      nextObjId: 1,
      objects: [],
      awardedRun: false,
    };
    setStatus('playing');
    setHud({
      score: 0,
      mph: Math.round(profile.maxSpeedMph * 0.55),
      miles: 0,
      shields: profile.shieldCharges,
      nitro: 100,
      nitroActive: false,
    });
  };

  useEffect(() => {
    simRef.current.status = 'ready';
    simRef.current.shields = profile.shieldCharges;
    setStatus('ready');
    setHud({
      score: 0,
      mph: 0,
      miles: 0,
      shields: profile.shieldCharges,
      nitro: 100,
      nitroActive: false,
    });
  }, [playerVehicle.id, profile.shieldCharges]);

  const moveLane = (delta: -1 | 1) => {
    const s = simRef.current;
    if (s.status !== 'playing') return;
    const next = Math.max(0, Math.min(2, s.lane + delta)) as 0 | 1 | 2;
    if (next !== s.lane) {
      s.lane = next;
      soundEngine.playClick();
    }
  };

  const triggerNitro = (active: boolean) => {
    const s = simRef.current;
    if (s.status !== 'playing') return;
    if (active && s.nitro > 15) {
      if (!s.nitroActive) soundEngine.playTurboFlutter();
      s.nitroActive = true;
    } else {
      s.nitroActive = false;
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        moveLane(-1);
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        moveLane(1);
      } else if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (simRef.current.status !== 'playing') startRun();
        else triggerNitro(true);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        triggerNitro(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  });

  useEffect(() => {
    let raf = 0;
    let last: number | null = null;
    let uiSync = 0;

    const tick = (now: number) => {
      const dt =
        last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;

      const s = simRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');

      const baseMph = Math.min(210, Math.max(55, profile.maxSpeedMph * 0.68));
      const curMph =
        s.status === 'playing'
          ? s.nitroActive
            ? Math.min(265, profile.maxSpeedMph * 1.1)
            : baseMph + Math.min(40, s.miles * 6)
          : 0;

      if (s.status === 'playing') {
        if (s.nitroActive) {
          s.nitro = Math.max(0, s.nitro - dt * 36);
          if (s.nitro <= 1) s.nitroActive = false;
        } else {
          const regen = profile.isEv ? 16 : 11;
          s.nitro = Math.min(100, s.nitro + dt * regen);
        }

        const scrollSpeedPx = 190 + curMph * 1.8;
        s.dashOffset = (s.dashOffset + scrollSpeedPx * dt) % 60;
        s.miles += (curMph / 3600) * dt * 20;
        s.score += Math.round(dt * (s.nitroActive ? 95 : 55));

        // Smooth lane interpolation
        s.visualX += (s.lane - s.visualX) * Math.min(1, dt * 16);

        // Spawn obstacles & pickups
        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          s.spawnTimer = Math.max(0.42, 0.92 - s.miles * 0.03);
          const lane = Math.floor(Math.random() * 3) as 0 | 1 | 2;
          const roll = Math.random();
          const kind: RoadObject['kind'] =
            roll < 0.34
              ? 'traffic'
              : roll < 0.58
                ? 'cone'
                : roll < 0.84
                  ? 'star'
                  : 'nitro';
          s.objects.push({
            id: s.nextObjId++,
            lane,
            y: -40,
            kind,
            color:
              kind === 'traffic'
                ? ['#94a3b8', '#e2e8f0', '#38bdf8', '#fb7185'][
                    Math.floor(Math.random() * 4)
                  ]
                : '#f97316',
          });
        }

        // Move & collide objects
        const playerY = 230;
        const kept: RoadObject[] = [];
        for (const obj of s.objects) {
          const objSpeed =
            obj.kind === 'traffic' ? scrollSpeedPx * 0.65 : scrollSpeedPx;
          obj.y += objSpeed * dt;

          const hitLane = Math.abs(obj.lane - s.visualX) < 0.42;
          const hitY = Math.abs(obj.y - playerY) < 30;
          if (hitLane && hitY) {
            if (obj.kind === 'star') {
              s.score += 150;
              soundEngine.playCorrect();
              continue;
            }
            if (obj.kind === 'nitro') {
              s.nitro = Math.min(100, s.nitro + 45);
              s.score += 80;
              soundEngine.playTurboFlutter();
              continue;
            }
            // Obstacle hit!
            if (s.nitroActive) {
              // Nitro smashes cones/traffic out of the way!
              s.score += 100;
              soundEngine.playClick();
              continue;
            }
            s.shields -= 1;
            soundEngine.playTryAgain();
            if (s.shields <= 0) {
              s.status = 'over';
              setStatus('over');
              try {
                const prevBest = Number(
                  window.localStorage.getItem(BEST_SCORE_KEY) || 0
                );
                if (s.score > prevBest) {
                  window.localStorage.setItem(BEST_SCORE_KEY, String(s.score));
                  setBestScore(s.score);
                }
              } catch {
                // ignore storage errors
              }
              if (!s.awardedRun && s.score >= 800) {
                s.awardedRun = true;
                addBonusXp(50);
              }
            }
            continue;
          }

          if (obj.y < 340) kept.push(obj);
        }
        s.objects = kept;
      }

      if (canvas && ctx) {
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        // Grass shoulders
        ctx.fillStyle = '#0f291e';
        ctx.fillRect(0, 0, w, h);

        // 3-lane highway
        const roadLeft = w * 0.2;
        const roadW = w * 0.6;
        const laneW = roadW / 3;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(roadLeft, 0, roadW, h);

        // Road edges
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(roadLeft - 5, 0, 5, h);
        ctx.fillRect(roadLeft + roadW, 0, 5, h);

        // Scrolling lane dashes
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 4;
        ctx.setLineDash([28, 32]);
        ctx.lineDashOffset = -s.dashOffset;
        [1, 2].forEach((div) => {
          const lx = roadLeft + div * laneW;
          ctx.beginPath();
          ctx.moveTo(lx, 0);
          ctx.lineTo(lx, h);
          ctx.stroke();
        });
        ctx.setLineDash([]);

        // Road Objects
        for (const obj of s.objects) {
          const cx = roadLeft + obj.lane * laneW + laneW / 2;
          if (obj.kind === 'star') {
            ctx.font = '24px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('⭐', cx, obj.y + 8);
          } else if (obj.kind === 'nitro') {
            ctx.font = '24px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('⚡', cx, obj.y + 8);
          } else if (obj.kind === 'cone') {
            ctx.fillStyle = '#f97316';
            ctx.beginPath();
            ctx.moveTo(cx, obj.y - 14);
            ctx.lineTo(cx - 13, obj.y + 12);
            ctx.lineTo(cx + 13, obj.y + 12);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(cx - 6, obj.y - 2, 12, 4);
          } else {
            ctx.fillStyle = obj.color;
            ctx.beginPath();
            ctx.roundRect(cx - 19, obj.y - 26, 38, 52, 8);
            ctx.fill();
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(cx - 14, obj.y - 14, 28, 18);
          }
        }

        // Player Vehicle
        const px = roadLeft + s.visualX * laneW + laneW / 2;
        const py = 230;
        if (s.nitroActive) {
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(px, py + 34, 14 + Math.random() * 6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = profile.colorHex;
        ctx.beginPath();
        ctx.roundRect(px - 22, py - 28, 44, 58, 10);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(px - 15, py - 14, 30, 18);
      }

      uiSync += dt;
      if (uiSync >= 0.08) {
        uiSync = 0;
        setHud({
          score: s.score,
          mph: Math.round(curMph),
          miles: Number(s.miles.toFixed(1)),
          shields: s.shields,
          nitro: Math.round(s.nitro),
          nitroActive: s.nitroActive,
        });
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [profile, addBonusXp]);

  return (
    <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-bold text-white">
            🛣️ Turbo Highway Test-Drive
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Dodge cones & traffic, grab ⭐ Stars and ⚡ Nitro! Trucks/4x4s pack extra Armor Shields ({profile.shieldCharges}🛡️)!
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-mono-tech">
          <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-amber-300 font-bold">
            Score: {hud.score}
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-sky-300 font-bold">
            Best: {Math.max(bestScore, hud.score)}
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-emerald-300 font-bold">
            🛡️ {hud.shields} • {hud.mph} MPH
          </span>
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={760}
          height={295}
          className="w-full rounded-2xl border border-slate-700 bg-slate-950 block"
        />

        {status !== 'playing' && (
          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-xs rounded-2xl flex flex-col items-center justify-center p-4 text-center space-y-3">
            <div className="text-4xl">{status === 'over' ? '🏁' : '🏎️'}</div>
            <h4 className="font-display text-2xl font-bold text-white">
              {status === 'over'
                ? `Run Finished! Score: ${hud.score} ${hud.score >= 800 ? '(+50 XP!)' : ''}`
                : `Test-Drive ${playerVehicle.brandName} ${playerVehicle.name}`}
            </h4>
            <p className="text-xs text-slate-300">
              Use Arrow Keys / A & D + Spacebar — or the big touch buttons below!
            </p>
            <button
              type="button"
              onClick={startRun}
              className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer shadow-lg"
            >
              {status === 'over' ? (
                <RotateCcw className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 fill-current" />
              )}
              <span>{status === 'over' ? 'Drive Again!' : 'Hit the Highway!'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Touch & Desktop Control Strip */}
      <div className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => moveLane(-1)}
          className="py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 active:scale-95 border border-slate-600 font-display font-bold text-base text-white flex items-center justify-center gap-2 cursor-pointer select-none"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>LEFT</span>
        </button>

        <button
          type="button"
          onPointerDown={() => triggerNitro(true)}
          onPointerUp={() => triggerNitro(false)}
          onPointerLeave={() => triggerNitro(false)}
          className={`py-4 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2 border cursor-pointer select-none transition ${
            hud.nitroActive
              ? 'bg-sky-400 text-slate-950 border-sky-200 scale-95'
              : 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-amber-300'
          }`}
        >
          <Flame className="w-5 h-5" />
          <span>NITRO ({hud.nitro}%)</span>
        </button>

        <button
          type="button"
          onClick={() => moveLane(1)}
          className="py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 active:scale-95 border border-slate-600 font-display font-bold text-base text-white flex items-center justify-center gap-2 cursor-pointer select-none"
        >
          <span>RIGHT</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
