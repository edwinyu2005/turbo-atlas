import type { SoundProfile } from '../types/brand';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(val: boolean) {
    this.enabled = val;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public playClick() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.055);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  public playCorrect() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + idx * 0.085;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  public playTryAgain() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.linearRampToValueAtTime(210, now + 0.22);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  public playUnlockFanfare() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const melody = [523.25, 659.25, 783.99, 1046.5];
    melody.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === melody.length - 1 ? 'triangle' : 'sine';
      const start = now + i * 0.11;
      const dur = i === melody.length - 1 ? 0.55 : 0.22;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.16, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    });
  }

  public playEngineRev(profile: SoundProfile) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (profile === 'ev') {
      // Futuristic electric spaceship-whine sweep
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc2.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.55);
      osc.frequency.exponentialRampToValueAtTime(310, now + 1.05);
      osc2.frequency.setValueAtTime(440, now);
      osc2.frequency.exponentialRampToValueAtTime(1470, now + 0.55);
      osc2.frequency.exponentialRampToValueAtTime(465, now + 1.05);
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + 1.12);
      osc2.stop(now + 1.12);
      return;
    }

    if (profile === 'diesel') {
      this.playTruckHorn();
      // Deep diesel chug underneath
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(240, now);
      osc.frequency.setValueAtTime(42, now);
      osc.frequency.linearRampToValueAtTime(86, now + 0.45);
      osc.frequency.linearRampToValueAtTime(48, now + 1.0);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.08);
      return;
    }

    const freqMap: Record<
      Exclude<SoundProfile, 'ev' | 'diesel'>,
      { start: number; peak: number; end: number; filterHz: number }
    > = {
      v12: { start: 135, peak: 480, end: 170, filterHz: 1400 },
      flat6: { start: 115, peak: 380, end: 140, filterHz: 1100 },
      v8: { start: 78, peak: 250, end: 90, filterHz: 780 },
      muscle: { start: 64, peak: 220, end: 72, filterHz: 650 },
      hybrid: { start: 140, peak: 310, end: 150, filterHz: 900 },
    };

    const cfg = freqMap[profile];
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'square';
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cfg.filterHz, now);

    osc1.frequency.setValueAtTime(cfg.start, now);
    osc1.frequency.exponentialRampToValueAtTime(cfg.peak, now + 0.42);
    osc1.frequency.exponentialRampToValueAtTime(cfg.end, now + 1.05);

    osc2.frequency.setValueAtTime(cfg.start * 1.5, now);
    osc2.frequency.exponentialRampToValueAtTime(cfg.peak * 1.5, now + 0.42);
    osc2.frequency.exponentialRampToValueAtTime(cfg.end * 1.5, now + 1.05);

    gain.gain.setValueAtTime(0.02, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.12);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 1.15);
    osc2.stop(now + 1.15);
  }

  public playTruckHorn() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [185, 233]; // Dual-tone air horn
    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(700, now);
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.05);
      gain.gain.setValueAtTime(0.11, now + 0.45);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.75);
    });
  }

  public playAirBrakeHiss() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 0.45;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.Q.setValueAtTime(1.2, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.45);
  }

  public playTurboFlutter() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 0.35;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const pulse = Math.sin((i / ctx.sampleRate) * 45) > 0 ? 1 : 0.25;
      data[i] = (Math.random() * 2 - 1) * pulse;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1800, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.35);
  }

  /** Creates a controllable continuous engine hum for interactive Mechanics Labs */
  public createContinuousEngineSound(mode: 'gas' | 'diesel' | 'ev' = 'gas') {
    const ctx = this.getContext();
    if (!ctx) {
      return {
        setRpm: (_rpm: number) => {},
        stop: () => {},
      };
    }

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = mode === 'ev' ? 'sine' : 'sawtooth';
    filter.type = 'lowpass';
    filter.frequency.value = mode === 'diesel' ? 280 : mode === 'ev' ? 1600 : 750;
    gain.gain.value = 0.055;
    osc.frequency.value = mode === 'diesel' ? 45 : mode === 'ev' ? 180 : 75;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start();

    let stopped = false;
    return {
      setRpm: (rpm: number) => {
        if (stopped || !this.enabled) return;
        const normalized = Math.max(0, Math.min(1, (rpm - 800) / 8000));
        const freq =
          mode === 'diesel'
            ? 38 + normalized * 95
            : mode === 'ev'
              ? 160 + normalized * 780
              : 65 + normalized * 280;
        osc.frequency.setTargetAtTime(freq, ctx.currentTime, 0.05);
      },
      stop: () => {
        if (stopped) return;
        stopped = true;
        try {
          gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.04);
          osc.stop(ctx.currentTime + 0.08);
        } catch {
          // ignore if already stopped
        }
      },
    };
  }
}

export const soundEngine = new SoundEngine();
