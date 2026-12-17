/** Music and sounds of the lucky wheel, made in the browser: no files to load and nobody's music to license.
 * Phones only allow sound after a tap, so `unlock` runs inside the tap that starts the turn. */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
/** What is playing now; a new piece fades it out. */
let piece: GainNode | null = null;
let muted = false;

export function unlock() {
  try {
    if (!ctx) {
      ctx = new AudioContext();
      const soft = ctx.createDynamicsCompressor();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.85;
      master.connect(soft).connect(ctx.destination);
    }
    if (ctx.state !== "running") void ctx.resume().catch(() => {});
  } catch {
    // No sound on this device: the wheel works without it.
    ctx = null;
  }
}

export function setMuted(v: boolean) {
  muted = v;
  if (ctx && master) master.gain.setTargetAtTime(v ? 0 : 0.85, ctx.currentTime, 0.02);
}

export function stopSound() {
  if (!ctx || !piece) return;
  const old = piece;
  piece = null;
  old.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
  setTimeout(() => old.disconnect(), 400);
}

/** Starts a new piece and returns where its notes go, and the time it begins. */
function begin(): [AudioContext, GainNode, number] | null {
  if (!ctx || !master) return null;
  stopSound();
  piece = ctx.createGain();
  piece.connect(master);
  return [ctx, piece, ctx.currentTime + 0.03];
}

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

function note(c: AudioContext, out: AudioNode, t: number, f: number, len: number, vol: number, type: OscillatorType = "triangle", glide?: number) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + len);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + len + 0.02);
}

let hiss: AudioBuffer | null = null;
function noise(c: AudioContext, out: AudioNode, t: number, len: number, vol: number, freq: number, type: BiquadFilterType = "highpass") {
  if (!hiss) {
    hiss = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const d = hiss.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = c.createBufferSource();
  const f = c.createBiquadFilter();
  const g = c.createGain();
  s.buffer = hiss;
  s.loop = true;
  f.type = type;
  f.frequency.value = freq;
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  s.connect(f).connect(g).connect(out);
  s.start(t, Math.random() * 0.5);
  s.stop(t + len + 0.02);
}
const kick = (c: AudioContext, out: AudioNode, t: number, vol = 0.5) => note(c, out, t, 150, 0.16, vol, "sine", 45);

/** A merry tune while the wheel is fast, then a drum roll that grows until it stops. */
export function playSpin(seconds: number) {
  const b = begin();
  if (!b) return;
  const [c, out, t0] = b;
  const eighth = 0.19;
  const fast = seconds * 0.56;
  const chords = [60, 57, 65, 67];
  const steps = [0, 4, 7, 12, 7, 4, 12, 16];
  for (let i = 0; i * eighth < fast; i++) {
    const t = t0 + i * eighth;
    const root = chords[Math.floor(i / 8) % 4];
    const minor = root === 57;
    const s = steps[i % 8];
    note(c, out, t, hz(root + 12 + (minor && (s === 4 || s === 16) ? s - 1 : s)), 0.2, 0.16);
    if (i % 2 === 0) kick(c, out, t, 0.4);
    else noise(c, out, t, 0.05, 0.07, 7000);
    if (i % 4 === 0) note(c, out, t, hz(root - 12), 0.34, 0.2, "sawtooth");
  }
  const roll = seconds - fast;
  for (let t = 0; t < roll; t += 0.062) noise(c, out, t0 + fast + t, 0.06, 0.1 + 0.4 * (t / roll), 1400, "bandpass");
  // A heartbeat under the roll.
  for (let t = 0.1; t < roll - 0.1; t += 0.62) {
    kick(c, out, t0 + fast + t, 0.7);
    kick(c, out, t0 + fast + t + 0.17, 0.5);
  }
  note(c, out, t0 + fast, hz(45), roll, 0.1, "triangle", hz(57));
  noise(c, out, t0 + seconds, 0.7, 0.16, 5000);
  kick(c, out, t0 + seconds, 0.6);
}

let ticked = 0;
/** The pointer passing a slice. */
export function playTick() {
  if (!ctx || !master || ctx.currentTime - ticked < 0.045) return;
  ticked = ctx.currentTime;
  note(ctx, master, ctx.currentTime, 1250, 0.035, 0.16, "square");
}

/** A knock on the egg or the box; each one a little higher. */
export function playKnock(n: number) {
  if (!ctx || !master) return;
  const t = ctx.currentTime;
  noise(ctx, master, t, 0.14, 0.4, 2200, "bandpass");
  note(ctx, master, t, 190 + n * 40, 0.14, 0.5, "sine", 70);
  for (let i = 0; i < 3; i++) noise(ctx, master, t + 0.05 + i * 0.035, 0.03, 0.2, 3600 + i * 700);
  note(ctx, master, t + 0.1, hz(72 + n * 4), 0.3, 0.12);
}

/** It opens: a rising sparkle, then a fanfare. */
export function playWin() {
  const b = begin();
  if (!b) return;
  const [c, out, t0] = b;
  noise(c, out, t0, 0.5, 0.3, 1800);
  for (let i = 0; i < 12; i++) note(c, out, t0 + i * 0.06, hz(72 + [0, 4, 7][i % 3] + 12 * Math.floor(i / 3)), 0.3, 0.07, "sine");
  const t = t0 + 0.75;
  const tune: [number, number, number][] = [[0, 67, 0.14], [0.16, 67, 0.14], [0.32, 67, 0.14], [0.48, 72, 0.42], [0.96, 69, 0.2], [1.2, 72, 0.2], [1.44, 76, 0.44], [1.92, 74, 0.2], [2.16, 76, 0.2], [2.4, 79, 1.6]];
  for (const [at, m, len] of tune) {
    note(c, out, t + at, hz(m), len, 0.15, "sawtooth");
    note(c, out, t + at, hz(m - 5), len, 0.1);
    note(c, out, t + at, hz(m + 12), len, 0.06, "sine");
  }
  for (const at of [0, 0.48, 0.96, 1.44, 1.92, 2.4]) kick(c, out, t + at, 0.5);
  for (const at of [0.48, 1.44, 2.4]) noise(c, out, t + at, 0.8, 0.14, 5500);
  for (const m of [48, 55, 60, 64]) note(c, out, t + 2.4, hz(m), 1.9, 0.12);
  for (let i = 0; i < 14; i++) note(c, out, t + 2.5 + i * 0.09, hz(84 + [0, 4, 7, 12][(i * 3) % 4]), 0.35, 0.05, "sine");
}

/** No prize this time: a small, friendly "oh well". */
export function playLost() {
  const b = begin();
  if (!b) return;
  const [c, out, t] = b;
  [67, 66, 65].forEach((m, i) => note(c, out, t + i * 0.28, hz(m), 0.26, 0.2));
  note(c, out, t + 0.84, hz(64), 0.9, 0.2, "triangle", hz(60));
}

/** "Spin again": two happy notes. */
export function playAgain() {
  const b = begin();
  if (!b) return;
  const [c, out, t] = b;
  [72, 76, 79, 84].forEach((m, i) => note(c, out, t + i * 0.11, hz(m), 0.3, 0.18));
}
