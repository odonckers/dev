// The header's living background: a field of characters that drifts like weather, faded in from the right.
// A steady sun by day or moon by night sits in it, and the pulse ripples out from there.
// Where the field runs dense, words from the journal surface and scroll past.
// Day and night come from <html data-hour>, set by src/sky.js, which also colours the field.
// Decoration only: aria-hidden, paused off screen, one still frame for reduced motion.

const RAMP = " .·:-~=+*";
const FPS = 12;
const DISC = "-=+*#%@";
const RISE = 6.5; // in step with the colours in src/sky.js
const SET = 18.75;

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
    const h = parseFloat(document.documentElement.dataset.hour ?? "") || new Date().getHours();
    const day = h >= RISE && h < SET;
    // The sun or moon: right of the headline, high on wide screens; lower on phones, where the top is masked.
    const narrow = cols < 90;
    const bx = cols * (narrow ? 0.74 : 0.84);
    const by = rows * (narrow ? 0.62 : 0.3);
    const r = Math.max(2.5, Math.min(4.5, rows * 0.09)); // in rows; columns are half as wide
    const fx = bx;
    const fy = by * 2; // cells are about twice as tall as wide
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
        const b = Math.hypot((x - bx) / 2, y - by) / r; // distance from the sun or moon, in radii
        if (b < 1.55) { out += body((x - bx) / 2, y - by, b, r, day); continue; }
        out += v > 0.72 ? stream[offset + x] : RAMP[Math.min(RAMP.length - 1, Math.floor((v / 0.72) * RAMP.length))];
      }
      out += "\n";
    }
    el.textContent = out;
  };

  // A plain disc for the sun with eight short rays; a crescent for the moon. Both hold still.
  const body = (dx: number, dy: number, b: number, r: number, day: boolean) => {
    if (day) {
      if (b <= 1) return DISC[Math.min(DISC.length - 1, Math.round((1 - b * b * 0.7) * (DISC.length - 1)))];
      const a = Math.atan2(dy, dx);
      if (b > 1.2 && Math.cos(a * 8) > 0.9) {
        const deg = ((a * 180) / Math.PI + 360) % 180;
        return deg < 22 || deg > 158 ? "-" : deg < 68 ? "\\" : deg < 112 ? "|" : "/";
      }
      return " ";
    }
    if (b > 1) return " ";
    const inner = Math.hypot(dx - r * 0.45, dy + r * 0.2) / r; // a second disc bites the crescent out
    return inner < 0.85 ? " " : b > 0.85 ? "o" : "@";
  };

  measure();
  const start = performance.now();
  const now = () => (performance.now() - start) / 1000 + 40;
  frame(now());
  if (still) {
    new ResizeObserver(() => { measure(); frame(now()); }).observe(host);
    document.addEventListener("sky", () => frame(now()));
    setInterval(() => frame(now()), 60_000);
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
  document.addEventListener("sky", () => frame(now()));
  run();
}
