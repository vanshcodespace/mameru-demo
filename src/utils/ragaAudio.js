/**
 * Local Original Instrumental Audio Synthesizer (Web Audio API)
 * -------------------------------------------------------------
 * Creates a serene, soft traditional Indian classical Raga Bhupali
 * (pentatonic: Sa Re Ga Pa Dha) plucked santoor-like chime over a
 * warm gentle tanpura drone. 100% locally synthesized — zero external
 * audio files or network fetches required.
 */

class RagaInstrumentalEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.droneOscillators = [];
    this.melodyTimer = null;
    this.isPlaying = false;
    this.noteIndex = 0;

    // Raga Bhupali frequencies in C# / D scale (warm meditative register)
    // Sa=293.66 (D4), Re=329.63 (E4), Ga=369.99 (F#4), Pa=440.00 (A4), Dha=493.88 (B4), Sa'=587.33 (D5)
    this.phrase = [
      369.99, 329.63, 293.66, null,
      329.63, 369.99, 440.0, 493.88,
      587.33, 493.88, 440.0, null,
      440.0, 369.99, 329.63, 293.66,
      293.66, 440.0, 369.99, 329.63,
      293.66, null, 440.0, 587.33,
    ];
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  startDrone() {
    if (!this.ctx || this.droneOscillators.length > 0) return;

    // Soft Tanpura-like warm fifth drone (D3 & A3)
    const freqs = [146.83, 220.0];
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = freq;

      filter.type = 'lowpass';
      filter.frequency.value = 420;

      gain.gain.value = idx === 0 ? 0.045 : 0.025;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      this.droneOscillators.push(osc);
    });
  }

  stopDrone() {
    this.droneOscillators.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    this.droneOscillators = [];
  }

  playSantoorNote(freq) {
    if (!this.ctx || !this.isPlaying || !freq) return;

    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const noteGain = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    // Subtle harmonic shimmer (octave overtone)
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + 2.2);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.09, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.25;

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.5);
    osc2.stop(now + 2.5);
  }

  start() {
    if (this.isPlaying) return true;
    const ok = this.initContext();
    if (!ok) return false;

    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.55, now + 1.2);

    this.startDrone();

    const tick = () => {
      if (!this.isPlaying) return;
      const freq = this.phrase[this.noteIndex % this.phrase.length];
      this.noteIndex += 1;
      if (freq) {
        this.playSantoorNote(freq);
      }
      this.melodyTimer = window.setTimeout(tick, 950);
    };
    tick();
    return true;
  }

  stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.melodyTimer) {
      clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
      window.setTimeout(() => {
        if (!this.isPlaying) this.stopDrone();
      }, 500);
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }
}

export const ragaAudio = new RagaInstrumentalEngine();
