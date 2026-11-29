// Harici ses dosyasına ihtiyaç duymayan, düşük gecikmeli Web Audio efekt üreticisi

class SoundEffects {
  private ctx: AudioContext | null = null;
  private muted = false;

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted() {
    return this.muted;
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = "sine",
    gainValue = 0.14,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.tone(520, 0.08, "triangle", 0.1);
  }

  playFlip() {
    this.tone(420, 0.09, "sine", 0.11);
  }

  playMatch() {
    this.tone(523.25, 0.12, "triangle", 0.15, 0);
    this.tone(659.25, 0.16, "triangle", 0.15, 0.08);
  }

  playWrong() {
    this.tone(240, 0.14, "sawtooth", 0.08, 0);
    this.tone(190, 0.18, "sawtooth", 0.08, 0.1);
  }

  playWin() {
    this.tone(523.25, 0.12, "triangle", 0.15, 0);
    this.tone(659.25, 0.12, "triangle", 0.15, 0.1);
    this.tone(783.99, 0.14, "triangle", 0.15, 0.2);
    this.tone(1046.5, 0.28, "triangle", 0.18, 0.32);
  }
}

export const soundFx = new SoundEffects();
