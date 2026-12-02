import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

type CvtMode = 'eco' | 'step-shift' | 'hill-climb';

const MODE_OPTIONS: Array<{
  id: CvtMode;
  label: string;
  desc: string;
  emoji: string;
}> = [
  {
    id: 'eco',
    label: 'Eco Smooth CVT',
    desc: 'Pulleys slide seamlessly with zero gear-shift jerks — holding ideal RPM!',
    emoji: '♾️',
  },
  {
    id: 'step-shift',
    label: 'Sport Step-Shift',
    desc: 'Simulates 6 discrete steps so you can feel traditional stepped shifts!',
    emoji: '⚡',
  },
  {
    id: 'hill-climb',
    label: 'Steep Hill Climb',
    desc: 'Squeezes the primary pulley narrow & widens secondary for deep torque.',
    emoji: '⛰️',
  },
];

export const CvtTransmissionLab: React.FC = () => {
  const [speedMph, setSpeedMph] = useState(45);
  const [mode, setMode] = useState<CvtMode>('eco');
  const [playing, setPlaying] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Calculate continuous or stepped ratio (0 = lowest crawler ratio, 1 = tallest overdrive)
  const rawProgress = Math.max(0, Math.min(1, speedMph / 120));
  const modeProgress =
    mode === 'step-shift'
      ? Math.floor(rawProgress * 6) / 6 + (rawProgress * 6 % 1) * 0.15
      : mode === 'hill-climb'
        ? Math.max(0, rawProgress * 0.55)
        : rawProgress;

  const clampedT = Math.max(0, Math.min(1, modeProgress));
  const cvtRatio = Number((2.6 - clampedT * 2.1).toFixed(2)); // 2.60:1 -> 0.50:1

  const engineRpm =
    mode === 'eco'
      ? Math.round(1400 + Math.min(1, speedMph / 30) * 900 + Math.max(0, speedMph - 70) * 28)
      : mode === 'hill-climb'
        ? Math.round(2800 + speedMph * 22)
        : Math.round(1800 + ((rawProgress * 6) % 1) * 3200 + rawProgress * 1200);

  const engineRpmRef = useRef(engineRpm);
  engineRpmRef.current = engineRpm;
  const tRef = useRef(clampedT);
  tRef.current = clampedT;
  const speedRef = useRef(speedMph);
  speedRef.current = speedMph;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let last: number | null = null;
    let beltPhase = 0;
    let smoothedT = tRef.current;

    const render = (now: number) => {
      const dt =
        last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;

      if (playing) {
        beltPhase = (beltPhase + dt * (1.2 + speedRef.current * 0.08)) % 1;
        smoothedT += (tRef.current - smoothedT) * Math.min(1, dt * 8);
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Background
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#09111f');
      bg.addColorStop(1, '#020617');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Pulley geometry
      const p1x = 145;
      const p2x = 415;
      const cy = 112;
      const r1 = 26 + smoothedT * 42; // Primary grows as car speeds up
      const r2 = 68 - smoothedT * 42; // Secondary shrinks as car speeds up

      // Top & bottom tangent approximation
      const dx = p2x - p1x;
      const angle = Math.asin(Math.max(-0.95, Math.min(0.95, (r2 - r1) / dx)));

      // Draw Steel Push-Belt Loop
      ctx.save();
      ctx.beginPath();
      ctx.arc(p1x, cy, r1 + 6, Math.PI / 2 - angle, (Math.PI * 3) / 2 + angle);
      ctx.arc(p2x, cy, r2 + 6, (Math.PI * 3) / 2 + angle, Math.PI / 2 - angle);
      ctx.closePath();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 7;
      ctx.stroke();

      // Animated steel belt links
      ctx.setLineDash([8, 8]);
      ctx.lineDashOffset = -beltPhase * 160;
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Draw Pulleys (Conical Sheaves)
      const drawPulley = (
        cx: number,
        rOuter: number,
        rBelt: number,
        accent: string,
        label: string,
        spinFactor: number
      ) => {
        // Outer pulley rim
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fillStyle = '#0f172a';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#334155';
        ctx.stroke();

        // Conical gradient rings showing variable groove width
        const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, rOuter);
        grad.addColorStop(0, '#475569');
        grad.addColorStop(0.55, '#1e293b');
        grad.addColorStop(1, '#0f172a');
        ctx.beginPath();
        ctx.arc(cx, cy, rBelt, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = accent;
        ctx.stroke();

        // Rotating spokes inside pulley
        const spokeAng = beltPhase * Math.PI * 2 * spinFactor;
        for (let k = 0; k < 4; k++) {
          const a = spokeAng + (k * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(
            cx + Math.cos(a) * (rBelt - 6),
            cy + Math.sin(a) * (rBelt - 6)
          );
          ctx.strokeStyle = accent;
          ctx.globalAlpha = 0.55;
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        // Center shaft
        ctx.beginPath();
        ctx.arc(cx, cy, 11, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();

        // Label
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(label, cx, 208);
      };

      drawPulley(
        p1x,
        74,
        r1,
        '#38bdf8',
        'PRIMARY (ENGINE SIDE)',
        1 + engineRpmRef.current / 2500
      );
      drawPulley(
        p2x,
        74,
        r2,
        '#fb923c',
        'SECONDARY (WHEEL SIDE)',
        (1 + engineRpmRef.current / 2500) * cvtRatio * 0.45
      );

      // Center Ratio Badge
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(238, 16, 86, 30, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${cvtRatio.toFixed(2)} : 1`, 281, 35);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [playing, cvtRatio]);

  return (
    <div className="grid gap-5 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 bg-slate-950/90 border border-slate-700 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/40">
            Stepless Ratio: {cvtRatio.toFixed(2)}:1
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-slate-800 text-slate-200 border border-slate-600 cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Pause' : 'Run'}</span>
          </button>
        </div>

        <canvas
          ref={canvasRef}
          width={560}
          height={224}
          className="w-full h-auto rounded-xl border border-slate-800 bg-slate-950"
        />

        {/* Mini RPM Trace Comparison */}
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="bg-slate-900 rounded-xl p-2.5">
            <div className="text-[11px] text-slate-400">Road Speed</div>
            <div className="font-mono-tech text-base font-bold text-sky-300">
              {speedMph} MPH
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl p-2.5">
            <div className="text-[11px] text-slate-400">Engine Speed</div>
            <div className="font-mono-tech text-base font-bold text-amber-300">
              {engineRpm.toLocaleString()} RPM
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl p-2.5">
            <div className="text-[11px] text-slate-400">Shift Feel</div>
            <div className="font-mono-tech text-sm font-bold text-emerald-300">
              {mode === 'eco' ? '0 Jerks ∞' : mode === 'hill-climb' ? 'Max Climb' : '6 Steps'}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="bg-slate-950/80 border border-slate-700 rounded-2xl p-4 space-y-2">
          <div className="flex items-center justify-between text-sm font-bold">
            <span className="text-slate-200">Accelerator Speed Target</span>
            <span className="font-mono-tech text-sky-300">{speedMph} mph</span>
          </div>
          <input
            type="range"
            min={5}
            max={120}
            value={speedMph}
            onChange={(e) => setSpeedMph(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <p className="text-xs text-slate-400">
            Slide faster to watch the Primary Pulley squeeze wider while the Secondary opens narrower — changing ratio smoothly without uncoupling power!
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-bold text-slate-200">Test CVT Mode:</div>
          {MODE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMode(opt.id);
              }}
              className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer ${
                mode === opt.id
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg'
                  : 'bg-slate-800/80 text-slate-200 border-slate-700 hover:border-slate-500'
              }`}
            >
              <div className="font-bold text-sm">
                {opt.emoji} {opt.label}
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  mode === opt.id ? 'text-slate-900' : 'text-slate-400'
                }`}
              >
                {opt.desc}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
