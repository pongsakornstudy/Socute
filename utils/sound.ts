// Cute Web Audio API sound effects synthesizer — no external files required!

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.12,
  delay = 0,
  endFreq?: number
) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const sfx = {
  pop(enabled = true) {
    if (!enabled) return;
    playTone(520, 0.09, 'sine', 0.1, 0, 780);
  },

  petCute(enabled = true) {
    if (!enabled) return;
    playTone(660, 0.12, 'triangle', 0.12, 0, 880);
    playTone(880, 0.16, 'sine', 0.11, 0.1, 1046);
  },

  chomp(enabled = true) {
    if (!enabled) return;
    // Cute double-chomp + happy sparkle
    playTone(320, 0.08, 'triangle', 0.12, 0, 180);
    playTone(350, 0.08, 'triangle', 0.12, 0.16, 200);
    playTone(380, 0.08, 'triangle', 0.12, 0.32, 220);
    playTone(784, 0.14, 'sine', 0.1, 0.48, 1046);
    playTone(1046, 0.22, 'sine', 0.1, 0.6, 1318);
  },

  scanTick(enabled = true) {
    if (!enabled) return;
    playTone(920, 0.06, 'sine', 0.06, 0, 1180);
  },

  aiSuccess(enabled = true) {
    if (!enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.22, 'triangle', 0.12, idx * 0.09);
    });
  },

  aiReject(enabled = true) {
    if (!enabled) return;
    playTone(380, 0.16, 'triangle', 0.1, 0, 300);
    playTone(280, 0.24, 'triangle', 0.1, 0.16, 220);
  },

  buy(enabled = true) {
    if (!enabled) return;
    playTone(740, 0.1, 'sine', 0.1, 0, 987);
    playTone(987, 0.18, 'sine', 0.11, 0.09, 1318);
  },

  scream(enabled = true) {
    if (!enabled) return;
    playTone(440, 0.22, 'sawtooth', 0.045, 0, 620);
    playTone(620, 0.18, 'triangle', 0.08, 0.06, 520);
  },
};
