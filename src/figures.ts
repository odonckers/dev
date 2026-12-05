// Diagrams drawn with the diagram-design skill ship as SVG files beside a write-up.
// Markdown links them as images; here each one is inlined so it takes the site's faces,
// and its skin colours are swapped for site tokens so it follows light and dark.
// With scripting off the image still shows, in light.

// The light skin from docs/diagram-style-guide.md, mapped to tokens in site.css.
const TOKENS: Record<string, string> = {
  "#fdfcf8": "--d-paper",
  "#f3f1ea": "--d-paper-2",
  "#24221c": "--d-ink",
  "#111111": "--d-ink-strong",
  "#5b584f": "--d-muted",
  "#625e55": "--d-soft",
  "#d6d3ca": "--d-rule",
  "#7a5a00": "--d-accent",
  "#2f5c9e": "--d-link",
  "#ffffff": "--d-paper",
};
const INK_ALPHA = /^rgba\(\s*36\s*,\s*34\s*,\s*28\s*,\s*([\d.]+)\s*\)$/;
const YELLOW_ALPHA = /^rgba\(\s*245\s*,\s*207\s*,\s*58\s*,\s*([\d.]+)\s*\)$/;

function token(value: string): string | undefined {
  const v = value.trim().toLowerCase();
  if (TOKENS[v]) return `var(${TOKENS[v]})`;
  const ink = v.match(INK_ALPHA);
  if (ink) return `color-mix(in oklab, var(--d-ink) ${Math.round(+ink[1] * 100)}%, transparent)`;
  if (YELLOW_ALPHA.test(v)) return "var(--d-accent-tint)";
}

function retheme(svg: SVGSVGElement) {
  for (const el of svg.querySelectorAll<SVGElement>("[fill], [stroke]")) {
    for (const attr of ["fill", "stroke"] as const) {
      const v = el.getAttribute(attr);
      const t = v && token(v);
      if (t) el.style.setProperty(attr, t);
    }
  }
}

export async function inlineFigures() {
  const imgs = [...document.querySelectorAll<HTMLImageElement>('.prose img[src$=".svg"]')];
  await Promise.all(imgs.map(async (img) => {
    try {
      const text = await (await fetch(img.src)).text();
      const svg = new DOMParser().parseFromString(text, "image/svg+xml").querySelector("svg");
      if (!svg) return;
      svg.querySelectorAll("style").forEach((s) => s.remove()); // the page's own faces and tokens apply
      svg.removeAttribute("width");
      svg.removeAttribute("height");
      const vbw = svg.viewBox.baseVal?.width || 768;
      svg.style.minInlineSize = `${Math.round(vbw * 0.8)}px`;
      retheme(svg as unknown as SVGSVGElement);
      const figure = document.createElement("figure");
      figure.className = "diagram drawn";
      figure.append(document.importNode(svg, true));
      (img.closest("p") ?? img).replaceWith(figure);
    } catch {
      // keep the plain image
    }
  }));
}
