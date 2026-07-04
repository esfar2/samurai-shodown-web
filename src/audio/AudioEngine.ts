export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private enabled = true;

  constructor() {
    if (typeof window !== 'undefined' && window.AudioContext !== undefined) {
      this.ctx = new window.AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.ctx.destination);
    }
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  setVolume(volume: number): void {
    const clamped = Math.max(0, Math.min(1, volume));
    if (this.master !== null && this.ctx !== null) {
      this.master.gain.setValueAtTime(clamped, this.ctx.currentTime);
    }
  }

  playLightHit(): void {
    if (!this.enabled) return;
    this.playTone({ frequency: 900, duration: 0.04, type: 'square', volume: 0.15 });
  }

  playHeavyHit(): void {
    if (!this.enabled) return;
    this.playTone({ frequency: 180, duration: 0.12, type: 'sawtooth', volume: 0.25 });
  }

  playBlock(): void {
    if (!this.enabled) return;
    this.playTone({ frequency: 1400, duration: 0.06, type: 'triangle', volume: 0.12 });
  }

  playSwing(): void {
    if (!this.enabled) return;
    this.playNoise({ duration: 0.08, volume: 0.1 });
  }

  playJustDefense(): void {
    if (!this.enabled) return;
    this.playTone({ frequency: 2200, duration: 0.08, type: 'sine', volume: 0.18 });
  }

  playGuardBreak(): void {
    if (!this.enabled) return;
    this.playNoise({ duration: 0.18, volume: 0.25 });
    this.playTone({ frequency: 120, duration: 0.18, type: 'sawtooth', volume: 0.22 });
  }

  private async resume(): Promise<void> {
    if (this.ctx !== null && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  private playTone(options: {
    frequency: number;
    duration: number;
    type: OscillatorType;
    volume: number;
  }): void {
    if (this.ctx === null || this.master === null) return;

    const now = this.ctx.currentTime;
    const oscillator = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    oscillator.type = options.type;
    oscillator.frequency.setValueAtTime(options.frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(
      Math.max(1, options.frequency * 0.5),
      now + options.duration,
    );

    gain.gain.setValueAtTime(options.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + options.duration);

    oscillator.connect(gain);
    gain.connect(this.master);

    oscillator.start(now);
    oscillator.stop(now + options.duration);

    void this.resume();
  }

  private playNoise(options: { duration: number; volume: number }): void {
    if (this.ctx === null || this.master === null) return;

    const sampleRate = this.ctx.sampleRate;
    const samples = Math.floor(sampleRate * options.duration);
    const buffer = this.ctx.createBuffer(1, samples, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < samples; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2000, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(
      200,
      this.ctx.currentTime + options.duration,
    );

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(options.volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + options.duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);

    source.start(this.ctx.currentTime);

    void this.resume();
  }
}
