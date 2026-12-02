import React, { useEffect, useRef, useState } from 'react';
import { Eye, Pause, Play } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

export const RotaryWankelLab: React.FC = () => {
  const [rpm, setRpm] = useState(3600);
  const [slowMo, setSlowMo] = useState(true);
  const [playing, setPlaying] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const rpmRef = useRef(rpm);
  rpmRef.current = rpm;
  const slowMoRef = useRef(slowMo);
  slowMoRef.current = slowMo;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let last: number | null = null;
    let shaftAngle = 0;

    const drawFrame = (now: number) => {
      const dt =
        last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;

      if (playing) {
        const speedFactor = slowMoRef.current ? 0.28 : 1.15;
        const radPerSec = (0.8 + (rpmRef.current / 9000) * 7.5) * speedFactor;
        shaftAngle = (shaftAngle + radPerSec * dt) % (Math.PI * 6);
      }

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2 + 4;
      ctx.clearRect(0, 0, w, h);

      // Backdrop
      ctx.fillStyle = '#040a18';
      ctx.fillRect(0, 0, w, h);

      // Epitrochoid housing parameters: e = eccentricity, R = rotor tip radius
      const e = 13;
      const R = 76;

      // Chamber Stroke Glow Zones (Fixed around the housing)
      const zoneGlows = [
        { ang: -Math.PI * 0.72, color: 'rgba(56, 189, 248, 0.25)', label: 'INTAKE' },
        { ang: -Math.PI * 0.1, color: 'rgba(250, 204, 21, 0.22)', label: 'SQUEEZE' },
        { ang: Math.PI * 0.2, color: 'rgba(239, 68, 68, 0.42)', label: 'BANG!' },
        { ang: Math.PI * 0.78, color: 'rgba(148, 163, 184, 0.22)', label: 'EXHAUST' },
      ];

      // Draw epitrochoid chamber outline
      ctx.beginPath();
      const steps = 160;
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2;
        const x = cx + e * Math.cos(3 * theta) + R * Math.cos(theta);
        const y = cy + e * Math.sin(3 * theta) + R * Math.sin(theta);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#334155';
      ctx.stroke();

      // Clip interior zones to housing
      ctx.save();
      ctx.clip();
      for (const z of zoneGlows) {
        const gx = cx + Math.cos(z.ang) * 58;
        const gy = cy + Math.sin(z.ang) * 58;
        const grad = ctx.createRadialGradient(gx, gy, 5, gx, gy, 58);
        grad.addColorStop(0, z.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Rotating Reuleaux Triangular Rotor!
      // Eccentric shaft angle = shaftAngle; rotor spins at 1/3 shaftAngle!
      const rotorAngle = shaftAngle / 3;
      const rx = cx + e * Math.cos(shaftAngle);
      const ry = cy + e * Math.sin(shaftAngle);

      const verts = [0, 1, 2].map((i) => {
        const a = rotorAngle + (i * Math.PI * 2) / 3;
        return {
          x: rx + R * Math.cos(a),
          y: ry + R * Math.sin(a),
        };
      });

      // Curved triangular faces
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const pA = verts[i];
        const pB = verts[(i + 1) % 3];
        const midAngle = rotorAngle + ((i + 0.5) * Math.PI * 2) / 3;
        const ctrlX = rx + Math.cos(midAngle) * (R * 0.72);
        const ctrlY = ry + Math.sin(midAngle) * (R * 0.72);
        if (i === 0) ctx.moveTo(pA.x, pA.y);
        ctx.quadraticCurveTo(ctrlX, ctrlY, pB.x, pB.y);
      }
      ctx.closePath();
      const rotorGrad = ctx.createLinearGradient(rx - 50, ry - 50, rx + 50, ry + 50);
      rotorGrad.addColorStop(0, '#475569');
      rotorGrad.addColorStop(1, '#1e293b');
      ctx.fillStyle = rotorGrad;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#94a3b8';
      ctx.stroke();

      // Apex Seals at the 3 rotor tips
      for (const v of verts) {
        ctx.beginPath();
        ctx.arc(v.x, v.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#fbbf24';
        ctx.fill();
      }

      // Central Rotor Gear + Stationary Ring Gear
      ctx.beginPath();
      ctx.arc(rx, ry, 24, 0, Math.PI * 2);
      ctx.fillStyle = '#090f1d';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#38bdf8';
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Eccentric center shaft
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#f59e0b';
      ctx.fill();

      ctx.restore();

      // Twin Spark Plugs firing on the right combustion side!
      const sparkFlash = Math.abs(Math.sin(shaftAngle * 1.5)) > 0.78;
      for (const sy of [cy - 16, cy + 16]) {
        ctx.beginPath();
        ctx.moveTo(cx + R + e + 4, sy);
        ctx.lineTo(cx + R + e + 22, sy);
        ctx.strokeStyle = sparkFlash ? '#fde047' : '#64748b';
        ctx.lineWidth = sparkFlash ? 4 : 3;
        ctx.stroke();

        if (sparkFlash) {
          ctx.beginPath();
          ctx.arc(cx + R + e + 2, sy, 6, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(251, 191, 36, 0.85)';
          ctx.fill();
        }
      }

      // Labels around outer housing
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#7dd3fc';
      ctx.fillText('1. INTAKE', cx - 108, cy - 55);
      ctx.fillStyle = '#fde047';
      ctx.fillText('2. COMPRESSION', cx + 82, cy - 68);
      ctx.fillStyle = '#fca5a5';
      ctx.fillText('3. SPARK BANG!', cx + 115, cy + 4);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText('4. EXHAUST', cx - 105, cy + 68);

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  const rotorRpm = Math.round(rpm / 3);
  const powerStrokesPerSec = Math.round(rpm / 60);

  return (
    <div className="grid gap-5 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 bg-slate-950/90 border border-slate-700 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/40">
            🔺 Spinning Dorito Power • 1 Rotor = 3 Chambers!
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSlowMo((s) => !s);
              }}
              className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border cursor-pointer ${
                slowMo
                  ? 'bg-amber-400 text-slate-950 border-amber-300'
                  : 'bg-slate-800 text-slate-200 border-slate-600'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{slowMo ? 'Slow-Mo X-Ray ON' : 'Full Speed'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-slate-800 text-slate-200 border border-slate-600 cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={420}
          height={230}
          className="w-full h-auto rounded-xl border border-slate-800 bg-slate-950"
        />

        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="bg-slate-900 rounded-xl p-2.5">
            <div className="text-[11px] text-slate-400">Output Shaft</div>
            <div className="font-mono-tech text-base font-bold text-amber-300">
              {rpm.toLocaleString()} RPM
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl p-2.5">
            <div className="text-[11px] text-slate-400">Rotor Spin (1/3)</div>
            <div className="font-mono-tech text-base font-bold text-sky-300">
              {rotorRpm.toLocaleString()} RPM
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl p-2.5">
            <div className="text-[11px] text-slate-400">Power Pulses / Sec</div>
            <div className="font-mono-tech text-base font-bold text-rose-300">
              {powerStrokesPerSec}/sec
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="bg-slate-950/80 border border-slate-700 rounded-2xl p-4 space-y-2.5">
          <div className="flex items-center justify-between text-sm font-bold">
            <span className="text-slate-200">Engine Redline Throttle</span>
            <span className="font-mono-tech text-rose-300">
              {rpm.toLocaleString()} RPM
            </span>
          </div>
          <input
            type="range"
            min={1000}
            max={9000}
            step={200}
            value={rpm}
            onChange={(e) => setRpm(Number(e.target.value))}
            className="w-full accent-rose-500 cursor-pointer"
          />
          <p className="text-xs text-slate-400">
            With no heavy pistons slamming up and down, a Mazda 13B or 26B rotary revs smoothly past 9,000 RPM like an electric turbine!
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-4 space-y-2">
          <div className="font-display font-bold text-base text-white">
            Why All 3 Rotor Sides Work At Once:
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Every single side of the curved triangle seals against the figure-8 wall — so while Side A sucks fresh air on the left, Side B is squishing fuel up top, and Side C is exploding at the spark plugs!
          </p>
        </div>
      </div>
    </div>
  );
};
