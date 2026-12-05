// The site's colour follows the sun where the reader is. Sunrise and sunset come from the
// reader's time zone (its rough place on the map, from src/zones.txt), so the site never asks
// for their location. Daylight and night each run 0 to 1 with a colour stop at every 0.1,
// blended in between: lilac at sunrise, yellow through the middle of the day, coral at sunset,
// then plum, navy through the night, and purple before dawn.
// Inlined in <head> so the first paint already has the right sky. Plain JS on purpose.
// Sets --color-field, --color-field-ink and --color-field-ink-2 on <html>, and data-sun
// ("day" or "night") for the header's sun or moon. Preview another hour with ?at=21:30 or :time 21.
(() => {
  // [lightness, chroma, hue] in OKLCH, one per 0.1 of daylight, sunrise to sunset.
  const DAY = [
    [0.76, 0.1, 315], // 0.0 sunrise: lavender
    [0.8, 0.1, 340], // 0.1 pink lilac
    [0.84, 0.11, 45], // 0.2 peach
    [0.86, 0.15, 80], // 0.3 warm yellow
    [0.87, 0.17, 95], // 0.4 the yellow field
    [0.88, 0.17, 98], // 0.5 noon
    [0.87, 0.17, 95], // 0.6
    [0.85, 0.16, 85], // 0.7 gold
    [0.8, 0.15, 65], // 0.8 amber
    [0.75, 0.15, 45], // 0.9 orange
    [0.71, 0.15, 30], // 1.0 sunset: coral
  ];
  // One per 0.1 of the night, sunset to sunrise. The field turns dark at sunset and light at sunrise.
  const NIGHT = [
    [0.41, 0.12, 335], // 0.0 dusk: plum
    [0.33, 0.1, 295], // 0.1 violet
    [0.27, 0.08, 272], // 0.2 deep blue
    [0.25, 0.07, 265], // 0.3 navy
    [0.24, 0.07, 265], // 0.4
    [0.23, 0.065, 265], // 0.5 the middle of the night
    [0.24, 0.07, 266], // 0.6
    [0.25, 0.07, 268], // 0.7
    [0.28, 0.09, 280], // 0.8 indigo
    [0.33, 0.11, 292], // 0.9
    [0.39, 0.13, 308], // 1.0 first light: purple
  ];
  const ZONES = "__ZONES__"; // "Area/City lat lon;..." filled in by Base.astro

  const mix = (a, b, t) => a + (b - a) * t;
  const mixHue = (a, b, t) => (a + ((((b - a + 540) % 360) - 180) * t) + 360) % 360; // the short way round
  const along = (stops, f) => {
    const x = Math.min(1, Math.max(0, f)) * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(x));
    const [a, b, t] = [stops[i], stops[i + 1], x - i];
    return [mix(a[0], b[0], t), mix(a[1], b[1], t), mixHue(a[2], b[2], t)];
  };

  // Where the reader probably is: their time zone's main city, or a guess from the UTC offset.
  const place = () => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const hit = ZONES.split(";").find((z) => z.startsWith(tz + " "));
    if (hit) return hit.split(" ").slice(1).map(Number);
    return [40, -new Date().getTimezoneOffset() / 4];
  };

  // Sunrise and sunset in local clock hours (NOAA's approximation, good to a few minutes).
  const sunTimes = (date, [lat, lon]) => {
    const start = new Date(date.getFullYear(), 0, 0);
    const day = Math.floor((date - start) / 86_400_000);
    const g = ((2 * Math.PI) / 365) * (day - 1);
    const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    const rad = (d) => (d * Math.PI) / 180;
    // Clamped so polar summers and winters still get a short night or a short day.
    const c = Math.cos(rad(90.833)) / (Math.cos(rad(lat)) * Math.cos(decl)) - Math.tan(rad(lat)) * Math.tan(decl);
    const ha = (Math.acos(Math.min(0.97, Math.max(-0.97, c))) * 180) / Math.PI;
    const local = -date.getTimezoneOffset();
    const hours = (m) => ((((m + local) / 60) % 24) + 24) % 24;
    return [hours(720 - 4 * (lon + ha) - eq), hours(720 - 4 * (lon - ha) - eq)];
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
  const where = place();
  const paint = (h) => {
    const [rise, set] = sunTimes(new Date(), where);
    const daylight = (set - rise + 24) % 24;
    const sinceRise = (h - rise + 24) % 24;
    const day = sinceRise < daylight;
    const field = day ? along(DAY, sinceRise / daylight) : along(NIGHT, (sinceRise - daylight) / (24 - daylight));
    const hue = field[2];
    const dark = [0.19, 0.02, hue];
    const light = [0.97, 0.015, hue];
    const onLight = contrast(field, dark) >= contrast(field, light);
    root.style.setProperty("--color-field", css(field));
    root.style.setProperty("--color-field-ink", css(onLight ? dark : light));
    root.style.setProperty("--color-field-ink-2", css(onLight ? [0.33, 0.04, hue] : [0.86, 0.04, hue]));
    root.dataset.sun = day ? "day" : "night";
    root.dataset.sunTimes = `${rise.toFixed(2)} ${set.toFixed(2)}`;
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
