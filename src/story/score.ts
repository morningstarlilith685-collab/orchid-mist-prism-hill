/** Original score. Oscillators and noise only — nothing sampled, nothing licensed. */

export class Score {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private air: GainNode | null = null;
  private drones: GainNode[] = [];
  muted = false;
  private started = false;

  async start() {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!this.ctx) {
      const ctx = new Ctx();
      const master = ctx.createGain();
      master.gain.value = 0.35;
      master.connect(ctx.destination);

      const make = (freq: number, type: OscillatorType, level: number) => {
        const osc = ctx.createOscillator();
        osc.type = type;
        osc.frequency.value = freq;
        const gain = ctx.createGain();
        gain.gain.value = level;
        osc.connect(gain);
        gain.connect(master);
        osc.start();
        this.drones.push(gain);
      };

      make(49, "sine", 0.34);
      make(73.4, "sine", 0.08);
      make(98, "triangle", 0.04);

      const seconds = 2;
      const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 320;
      const air = ctx.createGain();
      air.gain.value = 0.045;
      noise.connect(filter);
      filter.connect(air);
      air.connect(master);
      noise.start();

      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.02;
      lfo.connect(lfoGain);
      lfoGain.connect(air.gain);
      lfo.start();

      this.ctx = ctx;
      this.master = master;
      this.air = air;
    }
    await this.ctx.resume();
    this.started = true;
    this.applyMute();
  }

  get alive() {
    return this.started;
  }

  toggleMute() {
    this.muted = !this.muted;
    this.applyMute();
    return this.muted;
  }

  private applyMute() {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.muted ? 0 : 0.22, now);
  }

  /** The pretty, programmed thunder. */
  staged() {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    this.crack(now, 180, 0.25, 0.9);
    const tone = this.ctx.createOscillator();
    tone.type = "sine";
    tone.frequency.setValueAtTime(196, now);
    tone.frequency.exponentialRampToValueAtTime(392, now + 1.2);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
    tone.connect(gain);
    gain.connect(this.master);
    tone.start(now);
    tone.stop(now + 2.5);
  }

  /** The one that is not in the program. */
  shock() {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0.0001, now + 0.12);
    if (this.muted) return;
    this.crack(now + 0.55, 70, 0.55, 1.6);
    const sub = this.ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(38, now + 0.55);
    sub.frequency.exponentialRampToValueAtTime(28, now + 2.2);
    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.0001, now + 0.55);
    subGain.gain.exponentialRampToValueAtTime(0.45, now + 0.6);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
    sub.connect(subGain);
    subGain.connect(this.ctx.destination);
    sub.start(now + 0.55);
    sub.stop(now + 3.4);

    const thin = this.ctx.createOscillator();
    thin.type = "sine";
    thin.frequency.value = 740;
    const thinGain = this.ctx.createGain();
    thinGain.gain.setValueAtTime(0.0001, now + 2.4);
    thinGain.gain.exponentialRampToValueAtTime(0.03, now + 3);
    thinGain.gain.exponentialRampToValueAtTime(0.0001, now + 8);
    thin.connect(thinGain);
    thinGain.connect(this.ctx.destination);
    thin.start(now + 2.4);
    thin.stop(now + 8.2);

    window.setTimeout(() => {
      if (!this.ctx || !this.master || this.muted) return;
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(0.0001, t);
      this.master.gain.linearRampToValueAtTime(0.08, t + 2.5);
    }, 4200);
  }

  private crack(when: number, freq: number, level: number, decay: number) {
    if (!this.ctx) return;
    const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * decay, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = freq;
    filter.Q.value = 0.6;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(level, when);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + decay);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(when);
    src.stop(when + decay + 0.05);
  }

  stop() {
    if (this.air) this.air.gain.value = 0;
    void this.ctx?.close();
    this.ctx = null;
    this.started = false;
  }
}
