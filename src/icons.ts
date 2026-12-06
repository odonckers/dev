// The icons in the main navigation, drawn by scripts/icons.mjs into src/icons/. ICONS.md holds the rules.
const files = import.meta.glob<string>("./icons/*.svg", { query: "?raw", import: "default", eager: true });
const byName = new Map(Object.entries(files).map(([path, svg]) => [path.slice("./icons/".length, -".svg".length), svg]));

export function icon(name: string): string {
  const svg = byName.get(name);
  if (!svg) throw new Error(`no icon named "${name}" in src/icons/`);
  return svg;
}
