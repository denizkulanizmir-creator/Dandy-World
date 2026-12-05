export class AudioEngine {
  ctx: AudioContext | null = null;

  private ensure() {
    if (!this.ctx) this.ctx = new AudioContext();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  playTone(freq: number, duration: number, type: OscillatorType = 'square', volume = 0.08) {
    const ctx = this.ensure();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  jump() { this.playTone(520, 0.12, 'square', 0.06); }
  coin() {
    this.playTone(880, 0.08, 'triangle', 0.07);
    setTimeout(() => this.playTone(1320, 0.1, 'triangle', 0.07), 60);
  }
  hit() { this.playTone(160, 0.25, 'sawtooth', 0.1); }
  win() {
    [523, 659, 784, 1047].forEach((f, i) =>
      setTimeout(() => this.playTone(f, 0.18, 'triangle', 0.08), i * 100));
  }
}