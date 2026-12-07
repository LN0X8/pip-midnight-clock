export class SoundSystem {
  constructor() {
    this.muted = false;
    this.ctx = null;
  }

  init() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    } catch {
      // Headless or unsupported audio
      this.ctx = null;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playBleep(freq = 440, type = 'sine', duration = 0.08) {
    if (this.muted || !this.ctx) return;
    try {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Ignore audio failure in headless
    }
  }

  playClick() {
    this.playBleep(620, 'sine', 0.05);
  }

  playSuccess() {
    if (this.muted || !this.ctx) return;
    setTimeout(() => this.playBleep(523, 'triangle', 0.1), 0);
    setTimeout(() => this.playBleep(659, 'triangle', 0.1), 100);
    setTimeout(() => this.playBleep(784, 'triangle', 0.2), 200);
  }
}
