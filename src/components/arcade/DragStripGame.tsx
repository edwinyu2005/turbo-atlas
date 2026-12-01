import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Shuffle, Zap } from 'lucide-react';
import type { FlagshipVehicle } from '../../types/brand';
import { ALL_FLAGSHIP_CARDS } from '../../data/brands';
import {
  computeQuarterMileStep,
  getVehicleArcadeProfile,
} from '../../utils/arcadePhysics';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/soundEngine';

interface DragStripGameProps {
  playerVehicle: FlagshipVehicle;
}

type RacePhase = 'ready' | 'countdown' | 'racing' | 'finished';

const QUARTER_MILE_FT = 1320;

function pickRival(player: FlagshipVehicle): FlagshipVehicle {
  const others = ALL_FLAGSHIP_CARDS.filter((c) => c.id !== player.id);
  const similar = others.filter(
    (c) => Math.abs(c.specs.topSpeedMph - player.specs.topSpeedMph) <= 55
  );
  const pool = similar.length > 0 ? similar : others;
  return pool[Math.floor(Math.random() * pool.length)];
}

export const DragStripGame: React.FC<DragStripGameProps> = ({
  playerVehicle,
}) => {
  const { addBonusXp } = useProgress();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [rival, setRival] = useState<FlagshipVehicle>(() =>
    pickRival(playerVehicle)
  );
  const [phase, setPhase] = useState<RacePhase>('ready');
  const [treeStep, setTreeStep] = useState<number>(0); // 0 idle, 1-2 yellow, 3 green, -1 foul
  const [hud, setHud] = useState({
    playerMph: 0,
    rivalMph: 0,
    playerPct: 0,
    rivalPct: 0,
    gear: 1,
    rpmPct: 20,
    boostAvailable: true,
    reactionMs: null as number | null,
    falseStart: false,
    playerEt: null as number | null,
    rivalEt: null as number | null,
    shiftMsg: '',
  });

  const playerProfile = useMemo(
    () => getVehicleArcadeProfile(playerVehicle),
    [playerVehicle]
  );
  const rivalProfile = useMemo(() => getVehicleArcadeProfile(rival), [rival]);

  const simRef = useRef({
    phase: 'ready' as RacePhase,
    greenAt: 0,
    raceStartAt: 0,
    playerDistFt: 0,
    rivalDistFt: 0,
    playerMph: 0,
    rivalMph: 0,
    gear: 1,
    rpmPct: 20,
    shiftBoost: 1,
    shiftBoostUntil: 0,
    boostAvailable: true,
    playerEt: null as number | null,
    rivalEt: null as number | null,
    falseStart: false,
    reactionMs: null as number | null,
    shiftMsg: '',
    awarded: false,
  });

  // Reset when vehicle changes
  useEffect(() => {
    setRival(pickRival(playerVehicle));
    simRef.current = {
      phase: 'ready',
      greenAt: 0,
      raceStartAt: 0,
      playerDistFt: 0,
      rivalDistFt: 0,
      playerMph: 0,
      rivalMph: 0,
      gear: 1,
      rpmPct: 20,
      shiftBoost: 1,
      shiftBoostUntil: 0,
      boostAvailable: true,
      playerEt: null,
      rivalEt: null,
      falseStart: false,
      reactionMs: null,
      shiftMsg: '',
      awarded: false,
    };
    setPhase('ready');
    setTreeStep(0);
    setHud({
      playerMph: 0,
      rivalMph: 0,
      playerPct: 0,
      rivalPct: 0,
      gear: 1,
      rpmPct: 20,
      boostAvailable: true,
      reactionMs: null,
      falseStart: false,
      playerEt: null,
      rivalEt: null,
      shiftMsg: '',
    });
  }, [playerVehicle.id]);

  const startCountdown = () => {
    soundEngine.playClick();
    simRef.current = {
      phase: 'countdown',
      greenAt: 0,
      raceStartAt: 0,
      playerDistFt: 0,
      rivalDistFt: 0,
      playerMph: 0,
      rivalMph: 0,
      gear: 1,
      rpmPct: 28,
      shiftBoost: 1,
      shiftBoostUntil: 0,
      boostAvailable: true,
      playerEt: null,
      rivalEt: null,
      falseStart: false,
      reactionMs: null,
      shiftMsg: 'Wait for GREEN light...',
      awarded: false,
    };
    setPhase('countdown');
    setTreeStep(1);
    setHud((h) => ({
      ...h,
      playerMph: 0,
      rivalMph: 0,
      playerPct: 0,
      rivalPct: 0,
      gear: 1,
      rpmPct: 28,
      boostAvailable: true,
      reactionMs: null,
      falseStart: false,
      playerEt: null,
      rivalEt: null,
      shiftMsg: 'Wait for GREEN light...',
    }));

    setTimeout(() => {
      if (simRef.current.phase !== 'countdown') return;
      soundEngine.playClick();
      setTreeStep(2);
    }, 650);

    setTimeout(() => {
      if (simRef.current.phase !== 'countdown') return;
      soundEngine.playCorrect();
      const now = performance.now();
      simRef.current.phase = 'racing';
      simRef.current.greenAt = now;
      simRef.current.raceStartAt = now;
      simRef.current.shiftMsg = 'GO!! Tap LAUNCH or SHIFT UP!';
      setPhase('racing');
      setTreeStep(3);
    }, 1350);
  };

  const handleActionPress = () => {
    const s = simRef.current;
    if (s.phase === 'ready') {
      startCountdown();
      return;
    }
    if (s.phase === 'countdown') {
      // False start!
      soundEngine.playTryAgain();
      s.falseStart = true;
      s.shiftMsg = '⚠️ FALSE START! (+0.45s Penalty) Wait for GREEN!';
      setTreeStep(-1);
      return;
    }
    if (s.phase !== 'racing') return;

    const now = performance.now();
    // First tap measures reaction time & launches!
    if (s.reactionMs === null) {
      const rx = Math.round(now - s.greenAt);
      s.reactionMs = rx;
      soundEngine.playTurboFlutter();
      if (rx < 350 && !s.falseStart) {
        s.shiftBoost = 1.28;
        s.shiftBoostUntil = now + 900;
        s.shiftMsg = `⚡ LIGHTNING LAUNCH! (${rx} ms)`;
      } else {
        s.shiftBoost = 1.08;
        s.shiftBoostUntil = now + 700;
        s.shiftMsg = `🚀 Launched! (${rx} ms)`;
      }
      return;
    }

    // EV Overboost or Gas Gear Shift!
    if (playerProfile.isEv) {
      if (s.boostAvailable) {
        s.boostAvailable = false;
        s.shiftBoost = 1.32;
        s.shiftBoostUntil = now + 1100;
        s.shiftMsg = '⚡ EV OVERBOOST ENGAGED!';
        soundEngine.playEngineRev('ev');
      }
      return;
    }

    if (s.gear < 6) {
      if (s.rpmPct >= 72 && s.rpmPct <= 95) {
        s.shiftBoost = 1.32;
        s.shiftBoostUntil = now + 850;
        s.shiftMsg = `🔥 PERFECT SHIFT → GEAR ${s.gear + 1}!`;
        soundEngine.playTurboFlutter();
      } else if (s.rpmPct > 95) {
        s.shiftBoost = 1.1;
        s.shiftBoostUntil = now + 600;
        s.shiftMsg = `⚠️ Over-Rev Shift → Gear ${s.gear + 1}`;
        soundEngine.playClick();
      } else {
        s.shiftBoost = 0.88;
        s.shiftBoostUntil = now + 500;
        s.shiftMsg = `🐢 Early Shift → Gear ${s.gear + 1}`;
        soundEngine.playClick();
      }
      s.gear += 1;
      s.rpmPct = 42;
    }
  };

  // Keyboard support (Space / Enter)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        handleActionPress();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Main 60fps Animation & Physics Loop
  useEffect(() => {
    let raf = 0;
    let last: number | null = null;
    let uiSyncAccum = 0;

    const tick = (now: number) => {
      const dt =
        last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;

      const s = simRef.current;
      if (s.phase === 'racing') {
        const elapsedSec = (now - s.raceStartAt) / 1000;
        const boost = now < s.shiftBoostUntil ? s.shiftBoost : 1;

        // Player step (slower if haven't tapped launch yet)
        if (s.playerEt === null) {
          const launchMult =
            s.reactionMs === null ? 0.35 : s.falseStart ? boost * 0.86 : boost;
          const step = computeQuarterMileStep(
            s.playerMph,
            dt,
            playerProfile,
            launchMult
          );
          s.playerMph = step.nextSpeedMph;
          s.playerDistFt += step.deltaFeet;
          if (!playerProfile.isEv) {
            const gearCeiling = (s.gear / 6) * playerProfile.maxSpeedMph;
            const rpmGain = dt * (34 + (s.playerMph / Math.max(40, gearCeiling)) * 38);
            s.rpmPct = Math.min(100, s.rpmPct + rpmGain);
          } else {
            s.rpmPct = Math.min(
              100,
              Math.round((s.playerMph / playerProfile.maxSpeedMph) * 100)
            );
          }
          if (s.playerDistFt >= QUARTER_MILE_FT) {
            s.playerDistFt = QUARTER_MILE_FT;
            s.playerEt = Number(
              (elapsedSec + (s.falseStart ? 0.45 : 0)).toFixed(2)
            );
          }
        }

        // Rival AI step
        if (s.rivalEt === null) {
          const aiSkill = 1.04 + Math.sin(elapsedSec * 2) * 0.04;
          const rStep = computeQuarterMileStep(
            s.rivalMph,
            dt,
            rivalProfile,
            aiSkill
          );
          s.rivalMph = rStep.nextSpeedMph;
          s.rivalDistFt += rStep.deltaFeet;
          if (s.rivalDistFt >= QUARTER_MILE_FT) {
            s.rivalDistFt = QUARTER_MILE_FT;
            s.rivalEt = Number(elapsedSec.toFixed(2));
          }
        }

        if (s.playerEt !== null && s.rivalEt !== null) {
          s.phase = 'finished';
          setPhase('finished');
          if (!s.awarded) {
            s.awarded = true;
            if (s.playerEt <= s.rivalEt) {
              soundEngine.playUnlockFanfare();
              addBonusXp(50);
            } else {
              soundEngine.playTryAgain();
            }
          }
        }
      }

      // Draw Canvas Track
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        // Sky & Stadium Strip
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#090d1a');
        sky.addColorStop(0.45, '#1e293b');
        sky.addColorStop(1, '#0f172a');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Track Asphalt
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 62, w, h - 75);

        // Distance Markers (Start, 330ft, 660ft, 1000ft, FINISH)
        const trackStartX = 78;
        const trackSpan = w - 138;
        ctx.strokeStyle = 'rgba(148,163,184,0.28)';
        ctx.lineWidth = 2;
        [0, 0.25, 0.5, 0.75, 1].forEach((frac, idx) => {
          const mx = trackStartX + frac * trackSpan;
          ctx.beginPath();
          ctx.moveTo(mx, 64);
          ctx.lineTo(mx, h - 16);
          ctx.stroke();
          ctx.fillStyle = idx === 4 ? '#facc15' : '#94a3b8';
          ctx.font = 'bold 11px monospace';
          ctx.fillText(
            idx === 4 ? '🏁 1320ft' : `${Math.round(frac * 1320)}ft`,
            mx - 18,
            54
          );
        });

        // Lane Divider
        ctx.setLineDash([16, 12]);
        ctx.strokeStyle = '#fbbf24';
        ctx.beginPath();
        ctx.moveTo(20, 148);
        ctx.lineTo(w - 20, 148);
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw Vehicles
        const drawRacer = (
          y: number,
          pct: number,
          color: string,
          label: string,
          mph: number
        ) => {
          const x = trackStartX + pct * trackSpan - 44;
          // Speed Flame / EV Glow
          if (mph > 25 && s.phase === 'racing') {
            ctx.fillStyle = playerProfile.isEv ? '#38bdf8' : '#f97316';
            ctx.beginPath();
            ctx.moveTo(x, y + 10);
            ctx.lineTo(x - 16 - Math.random() * 14, y + 16);
            ctx.lineTo(x, y + 22);
            ctx.fill();
          }
          // Body
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.roundRect(x, y + 4, 58, 22, 7);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(x + 28, y + 7, 16, 8);
          // Wheels
          ctx.fillStyle = '#020617';
          ctx.beginPath();
          ctx.arc(x + 13, y + 26, 7, 0, Math.PI * 2);
          ctx.arc(x + 45, y + 26, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText(`${label} • ${Math.round(mph)} mph`, x, y - 4);
        };

        drawRacer(
          92,
          Math.min(1, s.playerDistFt / QUARTER_MILE_FT),
          playerProfile.colorHex,
          `YOU: ${playerVehicle.name}`,
          s.playerMph
        );
        drawRacer(
          176,
          Math.min(1, s.rivalDistFt / QUARTER_MILE_FT),
          rivalProfile.colorHex,
          `RIVAL: ${rival.name}`,
          s.rivalMph
        );
      }

      uiSyncAccum += dt;
      if (uiSyncAccum >= 0.06) {
        uiSyncAccum = 0;
        setHud({
          playerMph: Math.round(s.playerMph),
          rivalMph: Math.round(s.rivalMph),
          playerPct: Math.round((s.playerDistFt / QUARTER_MILE_FT) * 100),
          rivalPct: Math.round((s.rivalDistFt / QUARTER_MILE_FT) * 100),
          gear: s.gear,
          rpmPct: Math.round(s.rpmPct),
          boostAvailable: s.boostAvailable,
          reactionMs: s.reactionMs,
          falseStart: s.falseStart,
          playerEt: s.playerEt,
          rivalEt: s.rivalEt,
          shiftMsg: s.shiftMsg,
        });
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playerProfile, rivalProfile, playerVehicle.name, rival.name]);

  const won =
    hud.playerEt !== null &&
    hud.rivalEt !== null &&
    hud.playerEt <= hud.rivalEt;

  return (
    <div className="space-y-4">
      <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              🏎️ Quarter-Mile Drag Strip (1,320 ft)
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              {playerProfile.isEv
                ? 'Launch on GREEN, then fire your ⚡ EV Overboost!'
                : 'Launch on GREEN, then tap SHIFT UP when the RPM bar hits the glowing green zone (72–95%)!'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Pro Tree Lights */}
            <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-700 rounded-2xl px-3 py-2">
              <span
                className={`w-4 h-4 rounded-full ${
                  treeStep === -1
                    ? 'bg-rose-500 shadow-[0_0_10px_#f43f5e]'
                    : 'bg-slate-800'
                }`}
              />
              <span
                className={`w-4 h-4 rounded-full ${
                  treeStep >= 1 && treeStep < 3
                    ? 'bg-amber-400 shadow-[0_0_10px_#fbbf24]'
                    : 'bg-slate-800'
                }`}
              />
              <span
                className={`w-4 h-4 rounded-full ${
                  treeStep === 2
                    ? 'bg-amber-400 shadow-[0_0_10px_#fbbf24]'
                    : 'bg-slate-800'
                }`}
              />
              <span
                className={`w-4 h-4 rounded-full ${
                  treeStep === 3
                    ? 'bg-emerald-400 shadow-[0_0_12px_#34d399]'
                    : 'bg-slate-800'
                }`}
              />
            </div>

            <button
              type="button"
              onClick={() => setRival(pickRival(playerVehicle))}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-sky-300 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>New Rival</span>
            </button>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={860}
          height={235}
          className="w-full rounded-2xl border border-slate-700 bg-slate-950 block"
        />

        {/* Tachometer + Launch/Shift Controls */}
        <div className="grid sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-7 bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-300">
                {playerProfile.isEv
                  ? 'EV Power Output'
                  : `Gear ${hud.gear} / 6 • RPM Zone`}
              </span>
              <span className="font-mono-tech text-amber-300">
                {hud.playerMph} MPH • {hud.shiftMsg || 'Ready on the line!'}
              </span>
            </div>
            <div className="relative h-5 bg-slate-900 rounded-full overflow-hidden border border-slate-700">
              {!playerProfile.isEv && (
                <div
                  className="absolute inset-y-0 bg-emerald-500/35 border-x border-emerald-400"
                  style={{ left: '72%', width: '23%' }}
                />
              )}
              <div
                className="h-full bg-gradient-to-r from-sky-400 via-amber-400 to-rose-500 transition-all duration-75"
                style={{ width: `${hud.rpmPct}%` }}
              />
            </div>
          </div>

          <div className="sm:col-span-5 flex gap-2">
            {phase === 'finished' ? (
              <button
                type="button"
                onClick={startCountdown}
                className="w-full py-4 px-5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Race Again!</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleActionPress}
                className={`w-full py-4 px-5 rounded-2xl font-display font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg transition active:scale-95 ${
                  phase === 'ready'
                    ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950'
                    : phase === 'countdown'
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950'
                }`}
              >
                <Zap className="w-5 h-5" />
                <span>
                  {phase === 'ready' && 'START LIGHTS! (Space)'}
                  {phase === 'countdown' && 'WAIT FOR GREEN...'}
                  {phase === 'racing' &&
                    (hud.reactionMs === null
                      ? '🚀 LAUNCH NOW!'
                      : playerProfile.isEv
                        ? hud.boostAvailable
                          ? '⚡ FIRE EV OVERBOOST!'
                          : '⚡ FULL ELECTRIC PULL!'
                        : `⚙️ SHIFT UP (Gear ${hud.gear}→${Math.min(6, hud.gear + 1)})`)}
                </span>
              </button>
            )}
          </div>
        </div>

        {phase === 'finished' && (
          <div
            className={`rounded-2xl p-4 border-2 flex flex-wrap items-center justify-between gap-3 ${
              won
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                : 'bg-rose-500/15 border-rose-400 text-rose-100'
            }`}
          >
            <div>
              <div className="font-display text-xl font-bold">
                {won
                  ? `🏆 YOU WON! (+50 XP) Beat ${rival.name}!`
                  : `🏁 Close Race! ${rival.name} edged ahead — try a faster shift!`}
              </div>
              <div className="text-xs font-mono-tech mt-1">
                Your 1/4-Mile Time: <strong>{hud.playerEt}s</strong> • Rival Time:{' '}
                <strong>{hud.rivalEt}s</strong>
                {hud.reactionMs !== null ? ` • Reaction: ${hud.reactionMs} ms` : ''}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
