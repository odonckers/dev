// Draws a link-preview card (1200×630 PNG) in Calmshell's look. Satori lays out the card and turns its text into
// paths; resvg paints the SVG. Both run in Node at build time, so no browser is needed.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

export const WIDTH = 1200;
export const HEIGHT = 630;
const INNER = WIDTH - 2 * 72;

export type Theme = "light" | "dark";
export interface Card {
  eyebrow: string; // the file path, as the page's eyebrow shows it
  title: string;
  description?: string;
}

// Newsprint Fog by day, Charcoal Atelier by night: the same values as src/styles/site.css.
const THEMES = {
  light: { paper: "#f2f2f0", tile: "#e8e8e6", ink: "#222222", ink2: "#4f4f4d", ink3: "#696967", rule: "#cdcdcb", accent: "#b3402e" },
  dark: { paper: "#161616", tile: "#262626", ink: "#efece7", ink2: "#b5b1ab", ink3: "#8f8c88", rule: "#4b4a48", accent: "#e05d3a" },
} as const;

const require = createRequire(import.meta.url);
const file = (pkg: string, name: string) => readFileSync(require.resolve(`${pkg}/files/${name}`));
/** Commit Mono carries an `ltag` table that trips Satori's font parser. Renaming it in the WOFF table directory
 *  makes the parser skip it; the table only names languages, so nothing drawn changes. */
function withoutLtag(woff: Buffer): Buffer {
  const tables = woff.readUInt16BE(12);
  for (let i = 0; i < tables; i++) {
    const at = 44 + i * 20;
    if (woff.toString("latin1", at, at + 4) === "ltag") woff.write("xtag", at, "latin1");
  }
  return woff;
}
const fonts = [
  { name: "Inter", data: file("@fontsource/inter", "inter-latin-500-normal.woff"), weight: 500, style: "normal" },
  { name: "Inter", data: file("@fontsource/inter", "inter-latin-700-normal.woff"), weight: 700, style: "normal" },
  { name: "Commit Mono", data: withoutLtag(file("@fontsource/commit-mono", "commit-mono-latin-400-normal.woff")), weight: 400, style: "normal" },
] as const;
const photo = `data:image/jpeg;base64,${readFileSync(new URL("../../public/owen.jpg", import.meta.url)).toString("base64")}`;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string | false | undefined | "")[]): Node => ({
  type,
  props: { style: { display: "flex", ...style }, children: children.filter(Boolean) },
});

/** Shorter titles set bigger, so one word never sits alone and a long one still fits in three lines. */
const titleSize = (t: string) => (t.length <= 24 ? 84 : t.length <= 44 ? 68 : 56);
const clip = (s: string, n: number) => (s.length <= n ? s : `${s.slice(0, s.lastIndexOf(" ", n - 1))}…`);

function layout(card: Card, theme: Theme, portrait = false): Node {
  const c = THEMES[theme];
  const size = titleSize(card.title) * (portrait ? 0.86 : 1);
  const text = portrait ? INNER - 380 : INNER;
  return h(
    "div",
    { width: WIDTH, height: HEIGHT, boxSizing: "border-box", flexDirection: "column", padding: "56px 72px", background: c.paper, color: c.ink, fontFamily: "Inter" },
    h("div", { fontFamily: "Commit Mono", fontSize: 26, color: c.ink3 }, card.eyebrow),
    h(
      "div",
      { flexDirection: "column", gap: 22, width: text, marginTop: "auto", marginBottom: "auto" },
      // Satori has no inline flow, so the title wraps as a row of words and the block cursor that ends the site's
      // hero rides after the last one. A line break in the title starts a new row.
      h(
        "div",
        { flexWrap: "wrap", width: text, alignItems: "baseline", fontSize: size, fontWeight: 700, lineHeight: 1.06, letterSpacing: "-0.035em" },
        ...card.title.split("\n").flatMap((line, i) => [
          i > 0 && h("div", { width: "100%", height: 0 }),
          ...line.split(" ").map((word) => h("span", { marginRight: size * 0.24 }, word)),
        ]),
        h("span", { width: size * 0.42, height: size * 0.74, background: c.accent, alignSelf: "center", marginTop: size * 0.08 }),
      ),
      card.description && h("div", { fontSize: 28, fontWeight: 500, lineHeight: 1.4, color: c.ink2, maxWidth: Math.min(940, text) }, clip(card.description, 160)),
    ),
    h(
      "div",
      { alignItems: "center", justifyContent: "space-between", width: INNER, height: 84, borderTop: `1px solid ${c.rule}`, paddingTop: 28 },
      h(
        "div",
        { alignItems: "center", gap: 18 },
        !portrait && { type: "img", props: { src: photo, width: 56, height: 56, style: { borderRadius: 12 } } },
        h("div", { fontFamily: "Commit Mono", fontSize: 26, color: c.ink }, "owen donckers", h("span", { color: c.accent }, "_")),
      ),
      h("div", { fontFamily: "Commit Mono", fontSize: 26, color: c.ink3 }, "odonckers.dev"),
    ),
    portrait && { type: "img", props: { src: photo, width: 340, height: 340, style: { position: "absolute", top: 56, right: 72, borderRadius: 28 } } },
  );
}

/** Owen picks the look: his photo beside the words (portrait) or the words alone, on light or dark paper. */
export async function renderCard(card: Card, { theme = "light", portrait = true }: { theme?: Theme; portrait?: boolean } = {}): Promise<Buffer> {
  const svg = await satori(layout(card, theme, portrait) as never, { width: WIDTH, height: HEIGHT, fonts: fonts as never });
  return new Resvg(svg, { fitTo: { mode: "width", value: WIDTH } }).render().asPng();
}
