// The site's colour follows the reader's clock: navy at night, purple before dawn,
// lilac in the morning, the yellow field through the day, coral at sunset, plum at dusk.
// Inlined in <head> so the first paint already has the right sky. Plain JS on purpose.
// Sets --color-field, --color-field-ink and --color-field-ink-2 on <html>, and data-hour
// (decimal hours) for the header scene. Preview another hour with ?at=21:30 or :time 21.
(() => {
  // [hour, lightness, chroma, hue] in OKLCH. Light and dark stops sit 15 minutes apart
  // so the field never lingers in the middle tones where neither ink reads well.
  const STOPS = [
    [0, 0.25, 0.07, 265], // night: deep navy
    [4.75, 0.25, 0.07, 270],
    [5.75, 0.33, 0.11, 292], // before dawn: indigo
    [6.5, 0.39, 0.13, 308], // first light: purple
    [6.75, 0.76, 0.1, 306], // sunrise: lavender
    [8, 0.82, 0.09, 330], // morning: pink lilac
    [9.5, 0.86, 0.12, 60], // warming: peach
    [10.5, 0.87, 0.17, 95], // day: the yellow field
    [16, 0.87, 0.17, 95],
    [17.5, 0.8, 0.15, 65], // late afternoon: amber
    [18.5, 0.71, 0.15, 38], // sunset: coral
    [18.75, 0.7, 0.15, 30],
    [18.85, 0.41, 0.12, 335], // dusk: plum
    [20, 0.32, 0.1, 295], // evening: violet
    [21, 0.25, 0.07, 265], // night again
    [24, 0.25, 0.07, 265],
  ];

  const mix = (a, b, t) => a + (b - a) * t;
  const mixHue = (a, b, t) => {
    const d = ((b - a + 540) % 360) - 180; // the short way round
    return (a + d * t + 360) % 360;
  };

  const at = (h) => {
    h = ((h % 24) + 24) % 24;
    let i = 0;
    while (STOPS[i + 1][0] < h) i++;
    const [h0, l0, c0, u0] = STOPS[i];
    const [h1, l1, c1, u1] = STOPS[i + 1];
    const t = h1 === h0 ? 0 : (h - h0) / (h1 - h0);
    return [mix(l0, l1, t), mix(c0, c1, t), mixHue(u0, u1, t)];
  };

  // Relative luminance of an OKLCH colour, for picking the ink with more contrast.
  const luminance = ([L, C, H]) => {
    const a = C * Math.cos((H * Math.PI) / 180);
    const b = C * Math.sin((H * Math.PI) / 180);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const c = (v) => Math.min(1, Math.max(0, v));
    return (
      0.2126 * c(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s) +
      0.7152 * c(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s) +
      0.0722 * c(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)
    );
  };
  const contrast = (x, y) => {
    const [hi, lo] = [luminance(x), luminance(y)].sort((p, q) => q - p);
    return (hi + 0.05) / (lo + 0.05);
  };
  const css = ([L, C, H]) => `oklch(${(L * 100).toFixed(1)}% ${C.toFixed(3)} ${H.toFixed(1)})`;

  const root = document.documentElement;
  const paint = (h) => {
    const field = at(h);
    const hue = field[2];
    const dark = [0.19, 0.02, hue];
    const light = [0.97, 0.015, hue];
    const onLight = contrast(field, dark) >= contrast(field, light);
    root.style.setProperty("--color-field", css(field));
    root.style.setProperty("--color-field-ink", css(onLight ? dark : light));
    root.style.setProperty("--color-field-ink-2", css(onLight ? [0.33, 0.04, hue] : [0.86, 0.04, hue]));
    root.dataset.hour = h.toFixed(3);
    root.dataset.sky = onLight ? "light" : "dark";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", css(field));
  };

  const parse = (v) => {
    const m = /^(\d{1,2})(?::(\d{2}))?$/.exec(String(v ?? "").trim());
    return m && +m[1] < 24 ? +m[1] + (+m[2] || 0) / 60 : null;
  };
  let pinned = parse(new URLSearchParams(location.search).get("at"));
  const clock = () => {
    const d = new Date();
    return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
  };
  const tick = () => paint(pinned ?? clock());

  // :time 21 pins an hour, :time on its own goes back to the clock.
  document.addEventListener("sky", (e) => {
    pinned = e.detail == null ? null : parse(e.detail);
    tick();
  });
  tick();
  setInterval(tick, 60_000);
})();
