// The header's living background: a field of characters that drifts like weather, faded in from the right.
// Where the field runs dense, words from the journal surface and scroll past. The pointer stirs it.
// Decoration only: aria-hidden, paused off screen, one still frame for reduced motion.

const RAMP = " .·:-~=+*";
const FPS = 12;

export function startAscii() {
  const el = document.querySelector<HTMLPreElement>("[data-ascii]");
  if (!el) return;
  const host = el.parentElement!;
  const words = (el.dataset.words || "owen donckers").toLowerCase();
  const stream = `${words} · `.repeat(Math.ceil(400 / (words.length + 3)));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let cols = 0;
  let rows = 0;
  let cell = { w: 8, h: 16 };
  let focus = { x: 0.72, y: 0.45 }; // where the ripple starts, as a share of the box
  let target = { ...focus };

  const measure = () => {
    const probe = document.createElement("span");
    probe.textContent = "M".repeat(10);
    el.append(probe);
    const r = probe.getBoundingClientRect();
    probe.remove();
    cell = { w: r.width / 10 || 8, h: parseFloat(getComputedStyle(el).lineHeight) || 16 };
    const box = host.getBoundingClientRect();
    cols = Math.ceil(box.width / cell.w) + 1;
    rows = Math.ceil(box.height / cell.h) + 1;
  };

  const frame = (t: number) => {
    focus.x += (target.x - focus.x) * 0.06;
    focus.y += (target.y - focus.y) * 0.06;
    const fx = focus.x * cols;
    const fy = focus.y * rows * 2; // cells are about twice as tall as wide
    const shift = Math.floor(t * 2.2);
    let out = "";
    for (let y = 0; y < rows; y++) {
      const offset = (y * 37 + shift + (y % 2 ? shift : 0)) % (stream.length - cols - 1);
      for (let x = 0; x < cols; x++) {
        const dx = x - fx;
        const dy = y * 2 - fy;
        const d = Math.sqrt(dx * dx + dy * dy);
        // Two layers of slow waves, the second bent by the first, so the shapes wander instead of repeat.
        const wx = x + Math.sin(y * 0.17 + t * 0.3) * 6;
        const wy = y + Math.sin(x * 0.05 - t * 0.2) * 3;
        let v =
          Math.sin(wx * 0.07 + t * 0.45) +
          Math.sin(wy * 0.13 - t * 0.31) +
          Math.sin((wx - wy * 1.8) * 0.04 + t * 0.19) +
          Math.sin(d * 0.2 - t * 1.2) * Math.max(0, 1 - d / 70) * 1.6;
        v = Math.min(1, Math.max(0, (v + 1.6) / 4.6)); // to 0..1, most cells low
        v = v * v * (3 - 2 * v);
        out += v > 0.72 ? stream[offset + x] : RAMP[Math.min(RAMP.length - 1, Math.floor((v / 0.72) * RAMP.length))];
      }
      out += "\n";
    }
    el.textContent = out;
  };

  measure();
  const start = performance.now();
  const now = () => (performance.now() - start) / 1000 + 40;
  frame(now());
  if (still) {
    new ResizeObserver(() => { measure(); frame(now()); }).observe(host);
    return;
  }

  let visible = true;
  let last = 0;
  let raf = 0;
  const loop = (ms: number) => {
    raf = requestAnimationFrame(loop);
    if (ms - last < 1000 / FPS) return;
    last = ms;
    frame(now());
  };
  const run = () => { cancelAnimationFrame(raf); if (visible && !document.hidden) raf = requestAnimationFrame(loop); };

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(host);
  document.addEventListener("visibilitychange", run);
  new ResizeObserver(() => measure()).observe(host);
  host.addEventListener("pointermove", (e) => {
    const r = host.getBoundingClientRect();
    target = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  }, { passive: true });
  host.addEventListener("pointerleave", () => { target = { x: 0.72, y: 0.45 }; });
  run();
}
