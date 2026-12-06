// The site's own icons (drawn by scripts/icons.mjs, rules in ICONS.md) and the brand marks it shows
// (copied from Simple Icons by scripts/logos.mjs).
const load = (files: Record<string, string>, dir: string) =>
  new Map(Object.entries(files).map(([path, svg]) => [path.slice(dir.length, -".svg".length), svg]));
const icons = load(import.meta.glob<string>("./icons/*.svg", { query: "?raw", import: "default", eager: true }), "./icons/");
const logos = load(import.meta.glob<string>("./logos/*.svg", { query: "?raw", import: "default", eager: true }), "./logos/");

export function icon(name: string): string {
  const svg = icons.get(name);
  if (!svg) throw new Error(`no icon named "${name}" in src/icons/`);
  return svg;
}

export function logo(slug: string): string {
  const svg = logos.get(slug);
  if (!svg) throw new Error(`no mark "${slug}" in src/logos/: run node scripts/logos.mjs`);
  return svg;
}
