// The header's living background: an ASCII sky that follows the reader's clock.
// The sun crosses from sunrise to sunset, the moon (in tonight's real phase) through the night.
// Below, waves roll in and break on a shore, where a small figure sits and breathes.
// The hour comes from <html data-hour>, set by src/sky.js. Decoration only: aria-hidden,
// paused off screen, one still frame for reduced motion.

const FPS = 12;
const SYNODIC = 29.530589; // days from new moon to new moon
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14); // a known new moon
const FIGURE = [" o ", "/|)", "/ >"]; // sitting on the sand, facing the water
const DISC = " .:-=+*#%@";
const RISE = 6.5;
const SET = 18.75;

type Grid = string[][];

// A stable 0..1 value per cell, so stars and sand stay put between frames.
const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function moonPhase(date = new Date()) {
  const days = (date.getTime() - NEW_MOON) / 86_400_000;
  return (((days / SYNODIC) % 1) + 1) % 1; // 0 new, 0.25 first quarter, 0.5 full, 0.75 last quarter
}

export function startAscii() {
  const el = document.querySelector<HTMLPreElement>("[data-ascii]");
  if (!el) return;
  const host = el.parentElement!;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The figure gets its own layer so it can breathe in sub-pixel steps instead of whole characters.
  const figure = document.createElement("pre");
  figure.className = "ascii-figure";
  figure.setAttribute("aria-hidden", "true");
  figure.textContent = FIGURE.join("\n");
  host.append(figure);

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

  const hour = () => parseFloat(document.documentElement.dataset.hour ?? "") || new Date().getHours();

  const frame = (t: number) => {
    const h = hour();
    const g: Grid = Array.from({ length: rows }, () => Array(cols).fill(" "));
    const put = (x: number, y: number, c: string) => {
      if (x >= 0 && x < cols && y >= 0 && y < rows) g[y][x] = c;
    };

    // The stage: the right of the field, clear of the headline. Narrow screens get more of it.
    const narrow = cols < 90;
    const left = Math.round(cols * (narrow ? 0.4 : 0.64));
    const right = cols - 3;
    const sea = Math.max(4, Math.min(13, Math.round(rows * 0.3)));
    const horizon = rows - sea - 1;
    const top = Math.max(9, Math.round(rows * (narrow ? 0.45 : 0.16))); // clear of the name and nav

    // The sun is up from 6:30 to 18:45, in step with the colours in src/sky.js. The moon has the rest.
    const day = h >= RISE && h < SET;
    const progress = day ? (h - RISE) / (SET - RISE) : ((h - SET + 24) % 24) / (24 - SET + RISE);
    const bx = left + 4 + (right - left - 8) * progress;
    const by = horizon - (horizon - top) * Math.sin(Math.PI * progress);
    const r = Math.max(2, Math.min(4, (horizon - top) * 0.22)); // in rows; columns are half as wide
    // How dark the sky is: 1 deep at night, 0 by full day. Stars come out with it.
    const dark = 1 - smooth(5, 7.5, h) + smooth(17.5, 20, h);
    const nearHorizon = 1 - Math.sin(Math.PI * progress); // dawn and dusk glow

    // Sky: stars at night, slow drifting cloud by day, long bands near the horizon at dawn and dusk.
    for (let y = 0; y < horizon; y++) {
      for (let x = 0; x < cols; x++) {
        const s = hash(x, y);
        if (dark > 0.3 && s > 1 - 0.018 * dark) {
          const tw = Math.sin(t * (0.6 + s * 2) + s * 40);
          put(x, y, tw > 0.6 ? "*" : tw > -0.2 ? "+" : tw > -0.7 ? "·" : ".");
          continue;
        }
        const drift = x * 0.09 - t * 0.06;
        const cloud = Math.sin(drift + Math.sin(y * 0.5 + t * 0.03) * 1.4) + Math.sin(drift * 0.43 + y * 0.31 - t * 0.02) * 0.8;
        const band = y / horizon; // 0 top, 1 at the horizon
        const near = (x - bx) / (cols * 0.22);
        const glow = nearHorizon * band ** 3 * Math.exp(-near * near); // gathers round a low sun or moon
        const v = cloud * 0.5 + glow * 1.1 - 0.75 - dark * 0.35;
        if (v > 0.35) put(x, y, v > 0.65 ? "=" : v > 0.5 ? "-" : s > 0.5 ? "~" : "-");
        else if (v > 0.2 && s > 0.55) put(x, y, ".");
      }
    }

    // The sun or the moon, then its halo.
    const phase = moonPhase();
    const k = Math.cos(2 * Math.PI * phase);
    for (let y = Math.floor(by - r * 3); y <= Math.ceil(by + r * 3); y++) {
      if (y >= horizon) break;
      for (let x = Math.floor(bx - r * 6); x <= Math.ceil(bx + r * 6); x++) {
        const dx = (x - bx) / 2;
        const dy = y - by;
        const d = Math.hypot(dx, dy) / r;
        if (d <= 1) {
          if (day) {
            put(x, y, DISC[Math.min(DISC.length - 1, Math.round((1 - d * d * 0.6) * (DISC.length - 1)))]);
          } else {
            const u = dx / r;
            const v = dy / r;
            const edge = Math.sqrt(Math.max(0, 1 - v * v));
            const lit = phase < 0.5 ? u > k * edge : u < -k * edge;
            // The dark side shows faintly, the way earthshine does.
            put(x, y, lit ? (d > 0.85 ? "o" : hash(x, y) > 0.7 ? "%" : "@") : d > 0.8 ? ":" : hash(x, y) > 0.75 ? "." : " ");
          }
        } else if (day && d < 2.1) {
          // Rays: a ring of short strokes on eight slow-turning spokes, each drawn with the stroke that matches its angle.
          const a = Math.atan2(dy, dx);
          const spoke = Math.cos((a + t * 0.04) * 8);
          const pulse = 1.75 + Math.sin(t * 0.9) * 0.15;
          if (d > 1.3 && d < pulse && spoke > 0.9) {
            const deg = ((a * 180) / Math.PI + 360) % 180;
            put(x, y, deg < 22 || deg > 158 ? "-" : deg < 68 ? "\\" : deg < 112 ? "|" : "/");
          } else if (d < 1.2 && hash(x, y) > 0.6) put(x, y, ".");
        } else if (!day && d < 1.7 && hash(x, y) > 0.82) put(x, y, "·");
      }
    }

    // The shore: sand rising to the bottom right. Its edge, row by row.
    const beach = Math.max(12, Math.round((right - left) * 0.42));
    const shore = (y: number) => cols - Math.round(beach * Math.pow((y - horizon) / sea, 1.6));

    // The sea: rows grow taller and slower toward the viewer, waves roll right toward the shore.
    for (let y = horizon; y < rows; y++) {
      const depth = (y - horizon) / sea; // 0 at the horizon, 1 at the front
      const edge = shore(y);
      for (let x = 0; x < edge; x++) {
        if (y === horizon) {
          put(x, y, hash(x, t | 0) > 0.85 ? "~" : "_");
          continue;
        }
        const roll = Math.sin(x * (0.32 - depth * 0.18) - t * (1.1 + depth * 0.6) + y * 1.7);
        const swell = Math.sin(x * 0.07 - t * 0.5 + y * 0.6);
        const v = roll * 0.6 + swell * 0.4;
        let c = v > 0.62 ? "~" : v > 0.25 ? "-" : v > -0.1 && depth > 0.4 ? "_" : " ";
        // The light's reflection: a broken column of glints under the sun or moon.
        const off = Math.abs(x - bx);
        if (off < 2 + depth * 6 && hash(x, y + Math.floor(t * 3)) > 0.45 + off * 0.06) c = day ? "=" : "-";
        put(x, y, c);
      }

      // The break: foam surges up the sand as each set of waves arrives, then slides back.
      const set = Math.sin(t * 0.55 - y * 0.35);
      const reach = Math.max(0, set) * (2 + depth * 4);
      for (let i = -2; i < reach; i++) {
        const fx = edge + Math.round(i);
        const f = hash(fx, y + Math.floor(t * 4));
        put(fx, y, i < 0 ? (f > 0.4 ? "~" : "-") : f > 0.6 ? "*" : f > 0.3 ? "°" : ".");
      }
      if (set > 0.85 && depth > 0.3) put(edge - 1, y - 1, hash(y, Math.floor(t * 6)) > 0.5 ? "'" : "`"); // spray

      // Sand: sparse grains behind the wet line.
      for (let x = edge + Math.ceil(reach) + 1; x < cols; x++) if (hash(x, y) > 0.55) put(x, y, hash(y, x) > 0.4 ? "." : ":");
    }

    // Seat the figure on the sand, a few cells up the beach from the water's edge.
    const seat = rows - 4; // the last rows sit under the statusline
    const fx = Math.min(cols - 8, shore(seat) + Math.round(beach * 0.35));
    figure.style.transform = `translate(${fx * cell.w}px, ${(seat - FIGURE.length + 1) * cell.h}px)`;
    // Clear the sand under it.
    for (let y = 0; y < FIGURE.length; y++) for (let x = 0; x < 3; x++) put(fx + x, seat - FIGURE.length + 1 + y, " ");
    el.textContent = g.map((row) => row.join("")).join("\n");
  };

  measure();
  const start = performance.now();
  const now = () => (performance.now() - start) / 1000 + 40;
  frame(now());
  document.addEventListener("sky", () => requestAnimationFrame(() => frame(now())));

  if (still) {
    new ResizeObserver(() => { measure(); frame(now()); }).observe(host);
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
  run();
}
