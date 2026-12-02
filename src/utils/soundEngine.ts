import type { SoundProfile } from '../types/brand';
import { REAL_AUDIO_CLIPS } from '../data/audioCredits';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private bufferCache = new Map<string, AudioBuffer>();
  private loadingPromises = new Map<string, Promise<AudioBuffer | null>>();
  private activeSource: AudioBufferSourceNode | null = null;
  private activeHtmlAudio: HTMLAudioElement | null = null;

  public setEnabled(val: boolean) {
    this.enabled = val;
    if (!val) {
      this.stopCurrentEngine();
    }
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

  private stopCurrentEngine() {
    if (this.activeSource) {
      try {
        this.activeSource.stop();
      } catch {
        // ignore if already stopped
      }
      this.activeSource = null;
    }
    if (this.activeHtmlAudio) {
      try {
        this.activeHtmlAudio.pause();
        this.activeHtmlAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.activeHtmlAudio = null;
    }
  }

  private loadAudioBuffer(url: string): Promise<AudioBuffer | null> {
    const cached = this.bufferCache.get(url);
    if (cached) return Promise.resolve(cached);

    const existing = this.loadingPromises.get(url);
    if (existing) return existing;

    const ctx = this.getContext();
    if (!ctx || typeof fetch === 'undefined') return Promise.resolve(null);

    const p = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Audio fetch failed');
        return res.arrayBuffer();
      })
      .then((arr) => ctx.decodeAudioData(arr))
      .then((decoded) => {
        this.bufferCache.set(url, decoded);
        return decoded;
      })
      .catch(() => null)
      .finally(() => {
        this.loadingPromises.delete(url);
      });

    this.loadingPromises.set(url, p);
    return p;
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
    if (!this.enabled || typeof window === 'undefined') return;
    const ctx = this.getContext();

    this.stopCurrentEngine();

    // Pure EV brands run whisper-quiet (no artificial noise or crowd recordings)
    if (profile === 'ev') {
      this.playClick();
      return;
    }

    const resolvedKey = profile === 'v8' ? 'muscle' : profile;
    const clip = REAL_AUDIO_CLIPS[resolvedKey];

    if (clip && ctx) {
      // Fast path if decoded buffer is cached, else fetch+decode (with HTMLAudio backup)
      const cached = this.bufferCache.get(clip.path);
      if (cached) {
        this.playBufferOneShot(ctx, cached);
        return;
      }

      // Play immediately with HTMLAudioElement for zero delay on first tap, and also warm WebAudio cache
      try {
        const audio = new Audio(clip.path);
        audio.volume = 0.85;
        this.activeHtmlAudio = audio;
        audio.play().catch(() => {
          this.playSynthEngineFallback(profile);
        });
        this.loadAudioBuffer(clip.path);
        return;
      } catch {
        // fall through to buffer decode / synth
      }
    }

    this.playSynthEngineFallback(profile);
  }

  private playBufferOneShot(ctx: AudioContext, buffer: AudioBuffer) {
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.85, now + 0.08);
    const fadeStart = Math.max(0.2, buffer.duration - 0.35);
    gain.gain.setValueAtTime(0.85, now + fadeStart);
    gain.gain.exponentialRampToValueAtTime(0.001, now + buffer.duration);
    src.connect(gain);
    gain.connect(ctx.destination);
    this.activeSource = src;
    src.onended = () => {
      if (this.activeSource === src) this.activeSource = null;
    };
    src.start(now);
  }

  private playSynthEngineFallback(profile: SoundProfile) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = profile === 'ev' ? 'sine' : 'sawtooth';
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(profile === 'diesel' ? 240 : 850, now);
    const startHz = profile === 'ev' ? 220 : profile === 'diesel' ? 45 : 95;
    const peakHz = profile === 'ev' ? 880 : profile === 'diesel' ? 92 : 290;
    osc.frequency.setValueAtTime(startHz, now);
    osc.frequency.exponentialRampToValueAtTime(peakHz, now + 0.45);
    osc.frequency.exponentialRampToValueAtTime(startHz * 1.15, now + 1.0);
    gain.gain.setValueAtTime(0.02, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.08);
  }

  public playTruckHorn() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [185, 233];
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

  /** Loops a real recorded engine buffer and scales playbackRate live with RPM */
  public createContinuousEngineSound(mode: 'gas' | 'diesel' | 'ev' = 'gas') {
    const ctx = this.getContext();
    if (!ctx) {
      return {
        setRpm: (_rpm: number) => {},
        stop: () => {},
      };
    }

    const clipKey: SoundProfile =
      mode === 'diesel' ? 'diesel' : mode === 'ev' ? 'hybrid' : 'v12';
    const clip = mode === 'ev' ? undefined : REAL_AUDIO_CLIPS[clipKey];

    let stopped = false;
    let currentRpm = 1800;
    let bufferSrc: AudioBufferSourceNode | null = null;
    let gainNode: GainNode | null = null;

    const applyRpmToSource = (rpm: number) => {
      if (!bufferSrc || stopped) return;
      const norm = Math.max(0, Math.min(1, (rpm - 800) / 8200));
      const rate = 0.62 + norm * 1.48;
      bufferSrc.playbackRate.setTargetAtTime(rate, ctx.currentTime, 0.06);
    };

    if (clip) {
      this.loadAudioBuffer(clip.path).then((buf) => {
        if (stopped || !buf || !this.enabled) return;
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        src.loopStart = 0.4;
        src.loopEnd = Math.max(1.2, buf.duration - 0.4);
        const g = ctx.createGain();
        g.gain.value = 0.42;
        src.connect(g);
        g.connect(ctx.destination);
        bufferSrc = src;
        gainNode = g;
        applyRpmToSource(currentRpm);
        src.start();
      });
    }

    return {
      setRpm: (rpm: number) => {
        currentRpm = rpm;
        if (stopped || !this.enabled) return;
        applyRpmToSource(rpm);
      },
      stop: () => {
        if (stopped) return;
        stopped = true;
        if (bufferSrc && gainNode) {
          try {
            gainNode.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.04);
            bufferSrc.stop(ctx.currentTime + 0.08);
          } catch {
            // ignore
          }
        }
      },
    };
  }
}

export const soundEngine = new SoundEngine();
