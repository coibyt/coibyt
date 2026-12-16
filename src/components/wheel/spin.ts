/** Turns the wheel `g` until the pointer is on slice `slice` of `n`, then calls `show`. Returns the new angle. */
export function spinTo(g: SVGGElement, from: number, n: number, slice: number, show: () => void): number {
  const aim = 360 - ((slice + 0.5) * 360) / n + (Math.random() - 0.5) * (360 / n) * 0.6;
  const to = from - (from % 360) + 360 * 6 + aim;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    g.style.transition = "none";
    g.style.transform = `rotate(${to}deg)`;
    setTimeout(show, 900);
    return to;
  }
  let shown = false;
  const end = () => {
    if (shown) return;
    shown = true;
    // A moment to see where it stopped.
    setTimeout(show, 800);
  };
  g.addEventListener("transitionend", end, { once: true });
  setTimeout(end, 7000);
  g.style.transition = "transform 4.8s cubic-bezier(.12,.7,.1,1)";
  g.getBoundingClientRect();
  g.style.transform = `rotate(${to}deg)`;
  return to;
}
