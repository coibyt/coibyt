/** Share of the way travelled at time `p` (0…1): a short run-up, full speed, then slower and slower.
 * `creep` is the share that passes at a crawl, so the last slices take their time. */
function eased(p: number, creep: number) {
  const a = 0.1;
  const run = (p < a ? (p * p) / (2 * a) : p - a / 2) / (1 - a / 2);
  return 1 - (1 - creep) * (1 - run) ** 4 - creep * (1 - run) ** 1.6;
}

export const lessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Turns the wheel `g` until the pointer is on slice `slice` of `n`, then calls `show`. Returns the new angle.
 * `onTick` is called each time the pointer passes from one slice to the next. */
export function spinTo(g: SVGGElement, from: number, n: number, slice: number, show: () => void, { seconds = 4.8, crawl = 0, onTick }: { seconds?: number; /** Degrees that pass slowly at the end. */ crawl?: number; onTick?: () => void } = {}): number {
  // Where in the slice it stops is left to chance: it never pretends to have nearly hit another prize.
  const aim = 360 - ((slice + 0.5) * 360) / n + (Math.random() - 0.5) * (360 / n) * 0.6;
  const to = from - (from % 360) + 360 * Math.max(6, Math.round(seconds)) + aim;
  const put = (deg: number) => {
    g.style.transform = `rotate(${deg}deg)`;
  };
  g.style.transition = "none";
  if (lessMotion()) {
    put(to);
    setTimeout(show, 900);
    return to;
  }
  let done = false;
  const end = () => {
    if (done) return;
    done = true;
    put(to);
    // A moment to see where it stopped.
    setTimeout(show, 900);
  };
  const start = performance.now();
  let last = Math.floor((from * n) / 360);
  const step = (now: number) => {
    if (done) return;
    const p = Math.min(1, Math.max(0, (now - start) / (seconds * 1000)));
    const deg = from + (to - from) * eased(p, crawl / (to - from));
    put(deg);
    const passed = Math.floor((deg * n) / 360);
    if (passed !== last) onTick?.();
    last = passed;
    if (p < 1) requestAnimationFrame(step);
    else end();
  };
  requestAnimationFrame(step);
  // A page in the background gets no frames.
  setTimeout(end, seconds * 1000 + 1500);
  return to;
}
