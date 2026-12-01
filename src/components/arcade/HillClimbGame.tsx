import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Lock, Play, RotateCcw, Unlock } from 'lucide-react';
import type { FlagshipVehicle } from '../../types/brand';
import {
  computeHillSlope,
  getVehicleArcadeProfile,
} from '../../utils/arcadePhysics';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/soundEngine';

interface HillClimbGameProps {
  playerVehicle: FlagshipVehicle;
}

const SUMMIT_METERS = 500;
const PIXELS_PER_METER = 8;
const SUMMIT_X = SUMMIT_METERS * PIXELS_PER_METER; // 4000px

export const HillClimbGame: React.FC<HillClimbGameProps> = ({
  playerVehicle,
}) => {
  const { addBonusXp } = useProgress();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const profile = useMemo(
    () => getVehicleArcadeProfile(playerVehicle),
    [playerVehicle]
  );

  const [status, setStatus] = useState<'ready' | 'playing' | 'won' | 'empty'>(
    'ready'
  );
  const [fourLowLocked, setFourLowLocked] = useState(false);
  const [hud, setHud] = useState({
    meters: 0,
    speedMph: 0,
    energy: 100,
    slopePct: 6,
    timeSec: 0,
  });

  const simRef = useRef({
    status: 'ready' as 'ready' | 'playing' | 'won' | 'empty',
    worldX: 40,
    vx: 0, // px/sec
    energy: 100,
    gasHeld: false,
    brakeHeld: false,
    fourLow: false,
    elapsed: 0,
    collectedIds: new Set<number>(),
    awarded: false,
  });

  const pickups = useMemo(() => {
    const list: Array<{ id: number; worldX: number }> = [];
    for (let m = 75; m < SUMMIT_METERS; m += 85) {
      list.push({ id: m, worldX: m * PIXELS_PER_METER });
    }
    return list;
  }, []);

  const resetRun = (startImmediately: boolean) => {
    soundEngine.playClick();
    simRef.current = {
      status: startImmediately ? 'playing' : 'ready',
      worldX: 40,
      vx: 0,
      energy: 100,
      gasHeld: false,
      brakeHeld: false,
      fourLow: fourLowLocked,
      elapsed: 0,
      collectedIds: new Set<number>(),
      awarded: false,
    };
    setStatus(startImmediately ? 'playing' : 'ready');
    setHud({
      meters: 0,
      speedMph: 0,
      energy: 100,
      slopePct: 6,
      timeSec: 0,
    });
  };

  useEffect(() => {
    resetRun(false);
  }, [playerVehicle.id]);

  useEffect(() => {
    simRef.current.fourLow = fourLowLocked;
  }, [fourLowLocked]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        if (simRef.current.status === 'ready') resetRun(true);
        simRef.current.gasHeld = true;
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        simRef.current.brakeHeld = true;
      } else if (e.code === 'KeyL') {
        e.preventDefault();
        soundEngine.playClick();
        setFourLowLocked((v) => !v);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        simRef.current.gasHeld = false;
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        simRef.current.brakeHeld = false;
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
      const { slope } = computeHillSlope(s.worldX);

      if (s.status === 'playing') {
        s.elapsed += dt;
        const torqueBoost =
          profile.torqueClimbBonus * (s.fourLow ? 2.15 : 1.0);
        const maxVx = s.fourLow
          ? 210
          : Math.min(460, 175 + profile.maxSpeedMph * 1.1);

        // Mud resistance on steep uphills unless 4-Low Diff Lock is ON
        const mudDrag = slope > 0.25 && !s.fourLow ? 165 : 0;
        const gravityPull = slope * 210;

        let accel = -gravityPull - mudDrag;
        if (s.gasHeld && s.energy > 0) {
          accel += 145 * torqueBoost;
          s.energy = Math.max(0, s.energy - dt * (s.fourLow ? 5.2 : 6.4));
        }
        if (s.brakeHeld) {
          accel -= 240;
        }
        // Rolling friction
        accel -= s.vx * 0.48;

        s.vx = Math.max(-90, Math.min(maxVx, s.vx + accel * dt));
        s.worldX = Math.max(20, s.worldX + s.vx * dt);

        // Energy pickups
        for (const p of pickups) {
          if (!s.collectedIds.has(p.id) && Math.abs(s.worldX - p.worldX) < 38) {
            s.collectedIds.add(p.id);
            s.energy = Math.min(100, s.energy + 35);
            soundEngine.playCorrect();
          }
        }

        if (s.worldX >= SUMMIT_X) {
          s.status = 'won';
          setStatus('won');
          if (!s.awarded) {
            s.awarded = true;
            soundEngine.playUnlockFanfare();
            addBonusXp(60);
          }
        } else if (s.energy <= 0 && Math.abs(s.vx) < 8) {
          s.status = 'empty';
          setStatus('empty');
          soundEngine.playTryAgain();
        }
      }

      // Render Side-Scrolling Mountain
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#0c142b');
        grad.addColorStop(1, '#1e293b');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        const camX = s.worldX - 180;
        const carTerrain = computeHillSlope(s.worldX);
        const camY = carTerrain.height - 40;

        const worldToScreen = (wx: number, wy: number) => ({
          sx: wx - camX,
          sy: h * 0.68 - (wy - camY),
        });

        // Draw Mountain Ridge
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let sx = 0; sx <= w; sx += 10) {
          const wx = camX + sx;
          const { height } = computeHillSlope(wx);
          const { sy } = worldToScreen(wx, height);
          ctx.lineTo(sx, sy);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = '#3f2e21';
        ctx.fill();

        // Top Trail Line (Muddy highlights on steep slopes)
        ctx.lineWidth = 5;
        ctx.strokeStyle = s.fourLow ? '#84cc16' : '#f59e0b';
        ctx.beginPath();
        for (let sx = 0; sx <= w; sx += 10) {
          const wx = camX + sx;
          const { height } = computeHillSlope(wx);
          const { sy } = worldToScreen(wx, height);
          if (sx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();

        // Draw Pickups
        ctx.font = '22px sans-serif';
        ctx.textAlign = 'center';
        for (const p of pickups) {
          if (s.collectedIds.has(p.id)) continue;
          const { height } = computeHillSlope(p.worldX);
          const { sx, sy } = worldToScreen(p.worldX, height + 24);
          if (sx > -30 && sx < w + 30) {
            ctx.fillText(profile.isEv ? '🔋' : '⛽', sx, sy);
          }
        }

        // Draw Summit Flag
        const sumTerrain = computeHillSlope(SUMMIT_X);
        const sumPt = worldToScreen(SUMMIT_X, sumTerrain.height);
        if (sumPt.sx > -40 && sumPt.sx < w + 40) {
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(sumPt.sx, sumPt.sy - 64, 4, 64);
          ctx.font = '26px sans-serif';
          ctx.fillText('🏁', sumPt.sx + 16, sumPt.sy - 46);
        }

        // Draw Player Vehicle rotated to slope
        const carScreen = worldToScreen(s.worldX, carTerrain.height);
        const angle = -Math.atan(carTerrain.slope);
        ctx.save();
        ctx.translate(carScreen.sx, carScreen.sy - 14);
        ctx.rotate(angle);
        ctx.fillStyle = profile.colorHex;
        ctx.beginPath();
        ctx.roundRect(-28, -18, 56, 22, 6);
        ctx.fill();
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(4, -14, 16, 10);
        // Wheels
        ctx.fillStyle = '#020617';
        ctx.strokeStyle = s.fourLow ? '#a3e635' : '#94a3b8';
        ctx.lineWidth = 3;
        [-16, 16].forEach((wx) => {
          ctx.beginPath();
          ctx.arc(wx, 6, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        ctx.restore();
      }

      uiSync += dt;
      if (uiSync >= 0.08) {
        uiSync = 0;
        setHud({
          meters: Math.min(SUMMIT_METERS, Math.round(s.worldX / PIXELS_PER_METER)),
          speedMph: Math.max(0, Math.round(Math.abs(s.vx) / 5)),
          energy: Math.round(s.energy),
          slopePct: Math.round(slope * 100),
          timeSec: Number(s.elapsed.toFixed(1)),
        });
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [profile, pickups, addBonusXp]);

  return (
    <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-bold text-white">
            ⛰️ 4x4 & Heavy-Haul Mountain Climb (500m)
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Torque wins hills! Toggle <strong className="text-lime-300">🔒 4-Low + Diff Lock</strong> on steep muddy grades and collect {profile.isEv ? '🔋 Batteries' : '⛽ Fuel'}!
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono-tech">
          <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-amber-300 font-bold">
            {hud.meters} / {SUMMIT_METERS}m
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-emerald-300 font-bold">
            {profile.isEv ? '🔋' : '⛽'} {hud.energy}%
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-sky-300 font-bold">
            Grade: {hud.slopePct}% • {hud.timeSec}s
          </span>
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={860}
          height={250}
          className="w-full rounded-2xl border border-slate-700 bg-slate-950 block"
        />

        {status !== 'playing' && (
          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-xs rounded-2xl flex flex-col items-center justify-center p-4 text-center space-y-3">
            <div className="text-4xl">
              {status === 'won' ? '🏆' : status === 'empty' ? '⛽' : '🏔️'}
            </div>
            <h4 className="font-display text-2xl font-bold text-white">
              {status === 'won' &&
                `SUMMIT REACHED in ${hud.timeSec}s! (+60 XP)`}
              {status === 'empty' &&
                `Ran out of ${profile.isEv ? 'battery' : 'fuel'} at ${hud.meters}m!`}
              {status === 'ready' &&
                `Climb 500m With ${playerVehicle.brandName} ${playerVehicle.name} (${playerVehicle.specs.torqueNm} Nm Torque)`}
            </h4>
            <button
              type="button"
              onClick={() => resetRun(true)}
              className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer shadow-lg"
            >
              {status === 'ready' ? (
                <Play className="w-5 h-5 fill-current" />
              ) : (
                <RotateCcw className="w-5 h-5" />
              )}
              <span>{status === 'ready' ? 'Start Mountain Climb!' : 'Climb Again!'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onPointerDown={() => (simRef.current.brakeHeld = true)}
          onPointerUp={() => (simRef.current.brakeHeld = false)}
          onPointerLeave={() => (simRef.current.brakeHeld = false)}
          className="py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 active:scale-95 border border-slate-600 font-display font-bold text-sm sm:text-base text-rose-200 cursor-pointer select-none"
        >
          🛑 HOLD BRAKE
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setFourLowLocked((v) => !v);
          }}
          className={`py-4 rounded-2xl font-display font-bold text-sm sm:text-base flex items-center justify-center gap-1.5 border cursor-pointer transition ${
            fourLowLocked
              ? 'bg-lime-400 text-slate-950 border-lime-200 shadow-lg'
              : 'bg-slate-800 text-slate-200 border-slate-600 hover:border-slate-500'
          }`}
        >
          {fourLowLocked ? (
            <Lock className="w-4 h-4" />
          ) : (
            <Unlock className="w-4 h-4" />
          )}
          <span>{fourLowLocked ? '4-LOW LOCKED!' : '4-LOW OFF (L)'}</span>
        </button>

        <button
          type="button"
          onPointerDown={() => {
            if (simRef.current.status === 'ready') resetRun(true);
            simRef.current.gasHeld = true;
          }}
          onPointerUp={() => (simRef.current.gasHeld = false)}
          onPointerLeave={() => (simRef.current.gasHeld = false)}
          className="py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 active:scale-95 text-slate-950 font-display font-bold text-sm sm:text-base cursor-pointer select-none shadow-lg"
        >
          🚀 HOLD GAS (→)
        </button>
      </div>
    </div>
  );
};
