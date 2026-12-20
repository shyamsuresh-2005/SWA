// Gentle Web Audio API music-box / soft felt piano synthesizer
// Zero external audio dependencies — always plays smoothly when user presses Play.

export type MelodyPreset = 'birthday' | 'nocturne' | 'waltz' | 'lullaby';

interface NoteEvent {
  freq: number;
  time: number; // in beats
  dur: number;
  vel: number;
}

const NOTE_FREQ: Record<string, number> = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

function buildScore(preset: MelodyPreset): {events: NoteEvent[]; bpm: number; totalBeats: number} {
  if (preset === 'birthday') {
    // Tender slow music-box "Happy Birthday" in F major with soft bass accompaniment
    const seq: [string, number, number, number][] = [
      // Phrase 1: Hap-py Birth-day to you
      ['C4', 0.0, 0.75, 0.42],
      ['C4', 0.75, 0.35, 0.38],
      ['D4', 1.0, 1.0, 0.48],
      ['F3', 1.0, 2.8, 0.28],
      ['A3', 1.0, 2.6, 0.2],
      ['C4', 2.0, 1.0, 0.46],
      ['F4', 3.0, 1.0, 0.52],
      ['E4', 4.0, 1.8, 0.48],
      ['C3', 4.0, 2.8, 0.28],
      ['G3', 4.0, 2.5, 0.2],
      // Phrase 2: Hap-py Birth-day to you
      ['C4', 6.0, 0.75, 0.42],
      ['C4', 6.75, 0.35, 0.38],
      ['D4', 7.0, 1.0, 0.48],
      ['C3', 7.0, 2.8, 0.26],
      ['Bb3', 7.0, 2.5, 0.2],
      ['C4', 8.0, 1.0, 0.46],
      ['G4', 9.0, 1.0, 0.52],
      ['F4', 10.0, 1.8, 0.48],
      ['F3', 10.0, 2.8, 0.28],
      ['C4', 10.0, 2.2, 0.18],
      // Phrase 3: Hap-py Birth-day dear Swa-thi
      ['C4', 12.0, 0.75, 0.42],
      ['C4', 12.75, 0.35, 0.38],
      ['C5', 13.0, 1.0, 0.54],
      ['F3', 13.0, 2.8, 0.28],
      ['A3', 13.0, 2.6, 0.2],
      ['A4', 14.0, 1.0, 0.5],
      ['F4', 15.0, 1.0, 0.48],
      ['E4', 16.0, 1.0, 0.46],
      ['Bb3', 16.0, 2.8, 0.28],
      ['D4', 17.0, 1.5, 0.46],
      // Phrase 4: Hap-py Birth-day to you
      ['Bb4', 18.5, 0.75, 0.46],
      ['Bb4', 19.25, 0.35, 0.42],
      ['A4', 19.5, 1.0, 0.5],
      ['F3', 19.5, 2.4, 0.28],
      ['F4', 20.5, 1.0, 0.48],
      ['G4', 21.5, 1.0, 0.5],
      ['C3', 21.5, 1.6, 0.26],
      ['F4', 22.5, 2.6, 0.52],
      ['F3', 22.5, 3.0, 0.3],
      ['A3', 22.5, 2.8, 0.2],
      ['C4', 22.5, 2.6, 0.18],
    ];
    return {
      bpm: 88,
      totalBeats: 26,
      events: seq.map(([n, time, dur, vel]) => ({freq: NOTE_FREQ[n], time, dur, vel})),
    };
  }

  if (preset === 'waltz') {
    const seq: [string, number, number, number][] = [
      // Bar 1 (Fmaj7)
      ['F3', 0, 2.8, 0.35],
      ['A4', 0, 1.5, 0.5],
      ['C4', 1, 1.2, 0.25],
      ['E4', 1, 1.2, 0.22],
      ['G4', 2, 1.0, 0.45],
      // Bar 2 (Em7)
      ['E3', 3, 2.8, 0.35],
      ['B4', 3, 1.6, 0.52],
      ['G4', 4, 1.1, 0.25],
      ['D5', 5, 1.2, 0.48],
      // Bar 3 (Dm9)
      ['D3', 6, 2.8, 0.34],
      ['C5', 6, 1.5, 0.5],
      ['F4', 7, 1.2, 0.24],
      ['A4', 8, 1.2, 0.44],
      // Bar 4 (Cmaj9)
      ['C3', 9, 2.9, 0.36],
      ['G4', 9, 2.0, 0.5],
      ['E4', 10, 1.4, 0.25],
      ['B4', 11, 1.2, 0.36],
    ];
    return {
      bpm: 86,
      totalBeats: 12,
      events: seq.map(([n, time, dur, vel]) => ({freq: NOTE_FREQ[n], time, dur, vel})),
    };
  }

  if (preset === 'lullaby') {
    const seq: [string, number, number, number][] = [
      ['G3', 0, 3.8, 0.34],
      ['D4', 0.5, 1.8, 0.3],
      ['B4', 1, 2.2, 0.5],
      ['A4', 2.5, 1.5, 0.44],
      ['E3', 4, 3.8, 0.34],
      ['B3', 4.5, 1.8, 0.28],
      ['G4', 5, 2.4, 0.48],
      ['E4', 6.5, 1.5, 0.4],
      ['C3', 8, 3.8, 0.35],
      ['G3', 8.5, 2.0, 0.3],
      ['E5', 9, 2.0, 0.48],
      ['D5', 10.5, 1.6, 0.44],
      ['D3', 12, 3.8, 0.34],
      ['A3', 12.5, 2.0, 0.3],
      ['B4', 13, 2.6, 0.46],
      ['G4', 14.5, 1.6, 0.38],
    ];
    return {
      bpm: 72,
      totalBeats: 16,
      events: seq.map(([n, time, dur, vel]) => ({freq: NOTE_FREQ[n], time, dur, vel})),
    };
  }

  // Default: Nocturne in C major / A minor
  const seq: [string, number, number, number][] = [
    ['C3', 0, 3.8, 0.36],
    ['G3', 0.5, 2.2, 0.25],
    ['E4', 1.0, 2.0, 0.34],
    ['B4', 1.5, 2.2, 0.5],
    ['D5', 2.5, 1.6, 0.44],
    ['C5', 3.2, 1.2, 0.4],
    ['A3', 4, 3.8, 0.34],
    ['E4', 4.5, 2.0, 0.26],
    ['G4', 5.0, 2.2, 0.36],
    ['B4', 5.5, 1.8, 0.48],
    ['A4', 6.5, 1.8, 0.42],
    ['F3', 8, 3.8, 0.36],
    ['C4', 8.5, 2.2, 0.28],
    ['A4', 9.0, 2.2, 0.44],
    ['C5', 9.5, 2.2, 0.5],
    ['E5', 10.5, 1.8, 0.46],
    ['D5', 11.4, 1.0, 0.38],
    ['G3', 12, 3.8, 0.34],
    ['D4', 12.5, 2.0, 0.26],
    ['B4', 13.0, 2.2, 0.46],
    ['A4', 14.0, 1.5, 0.42],
    ['G4', 14.8, 1.4, 0.36],
  ];
  return {
    bpm: 68,
    totalBeats: 16,
    events: seq.map(([n, time, dur, vel]) => ({freq: NOTE_FREQ[n], time, dur, vel})),
  };
}

export class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private progressTimer: number | null = null;
  private isPlaying = false;
  private preset: MelodyPreset = 'nocturne';
  private volume = 0.55;
  private loopStartAt = 0;
  private onProgress?: (progress: number) => void;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.45;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.45, this.ctx.currentTime, 0.05);
    }
  }

  public setPreset(preset: MelodyPreset): void {
    this.preset = preset;
    if (this.isPlaying) {
      this.stop();
      this.play(this.onProgress);
    }
  }

  public play(onProgress?: (progress: number) => void): void {
    this.onProgress = onProgress;
    if (this.isPlaying) return;
    this.isPlaying = true;
    const ctx = this.ensureContext();
    const {events, bpm, totalBeats} = buildScore(this.preset);
    const beatSec = 60 / bpm;
    const loopMs = totalBeats * beatSec * 1000;

    const scheduleLoop = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      const now = ctx.currentTime + 0.08;
      this.loopStartAt = performance.now();

      for (const note of events) {
        const start = now + note.time * beatSec;
        const stop = start + note.dur * beatSec;

        // Warm fundamental sine
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note.freq, start);

        // Soft felt harmonic overtone
        const over = ctx.createOscillator();
        const overGain = ctx.createGain();
        over.type = 'triangle';
        over.frequency.setValueAtTime(note.freq * 2, start);
        overGain.gain.setValueAtTime(0.08, start);

        env.gain.setValueAtTime(0.0001, start);
        env.gain.exponentialRampToValueAtTime(note.vel, start + 0.035);
        env.gain.exponentialRampToValueAtTime(note.vel * 0.35, start + 0.35);
        env.gain.exponentialRampToValueAtTime(0.0001, stop);

        osc.connect(env);
        over.connect(overGain);
        overGain.connect(env);
        env.connect(this.masterGain);

        osc.start(start);
        over.start(start);
        osc.stop(stop + 0.05);
        over.stop(stop + 0.05);
      }

      this.timer = window.setTimeout(scheduleLoop, loopMs);
    };

    scheduleLoop();
    this.progressTimer = window.setInterval(() => {
      if (!this.isPlaying || !this.onProgress) return;
      const elapsed = performance.now() - this.loopStartAt;
      const pct = Math.max(0, Math.min(1, (elapsed % loopMs) / loopMs));
      this.onProgress(pct);
    }, 120);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.progressTimer !== null) {
      window.clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
