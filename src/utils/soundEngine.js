let audioCtx = null;
let soundEnabled = false;
let noiseBuffer = null;

function getContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx) {
  if (noiseBuffer) return noiseBuffer;
  const length = Math.floor(ctx.sampleRate * 0.018);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    // Fast exponential decay for dry tactile key/switch snap
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.22));
  }
  noiseBuffer = buffer;
  return noiseBuffer;
}

export function setSoundEnabled(enabled) {
  soundEnabled = Boolean(enabled);
  if (soundEnabled) {
    getContext();
    playClickSound("toggle", 1);
  }
}

export function isSoundEnabled() {
  return soundEnabled;
}

export function playClickSound(type = "tap", intensity = 1) {
  if (!soundEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const level = Math.min(1.3, Math.max(0.25, intensity));

  // Dry tactile snap (filtered noise burst)
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = type === "hover" ? 2.4 : 1.6;
  filter.frequency.setValueAtTime(
    type === "hover" ? 2600 : type === "orb" ? 1450 : 1950,
    now
  );

  const noiseGain = ctx.createGain();
  const snapAmp =
    type === "hover" ? 0.022 : type === "orb" ? 0.045 : 0.065;
  noiseGain.gain.setValueAtTime(snapAmp * level, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.018);

  // Subtle short body thud (no pitch glide)
  if (type !== "hover") {
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = "triangle";
    bodyOsc.frequency.setValueAtTime(type === "orb" ? 165 : 210, now);

    const bodyAmp = type === "orb" ? 0.035 : 0.045;
    bodyGain.gain.setValueAtTime(bodyAmp * level, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(ctx.destination);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.024);
  }
}
