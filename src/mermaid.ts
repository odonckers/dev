// Turns ```mermaid blocks in write-ups into diagrams. Mermaid is large, so it loads only on pages that
// have one. With scripting off, the block stays readable as text.

const SELECTOR = "pre:has(> code.language-mermaid)";

// Mermaid can't read oklch, so these are the site tokens in hex.
const palette = (dark: boolean) =>
  dark
    ? { paper: "#1b1a16", paper2: "#24231e", ink: "#efede6", ink2: "#c4c1b8", rule: "#3d3b35", field: "#f5cf3a", fieldInk: "#24221c" }
    : { paper: "#fdfcf8", paper2: "#f3f1ea", ink: "#24221c", ink2: "#5b584f", rule: "#d6d3ca", field: "#f5cf3a", fieldInk: "#24221c" };

export async function renderDiagrams() {
  const blocks = [...document.querySelectorAll<HTMLPreElement>(SELECTOR)];
  if (!blocks.length) return;
  const { default: mermaid } = await import("mermaid");
  const scheme = matchMedia("(prefers-color-scheme: dark)");
  const sources = blocks.map((pre) => pre.textContent ?? "");
  const hosts = blocks.map((pre) => {
    const figure = document.createElement("figure");
    figure.className = "diagram";
    pre.replaceWith(figure);
    return figure;
  });

  const draw = async () => {
    const c = palette(scheme.matches);
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
      fontFamily: '"Commit Mono", ui-monospace, monospace',
      themeVariables: {
        background: c.paper,
        primaryColor: c.paper2,
        primaryTextColor: c.ink,
        primaryBorderColor: c.ink,
        secondaryColor: c.field,
        tertiaryColor: c.paper,
        lineColor: c.ink2,
        textColor: c.ink,
        clusterBkg: c.paper,
        clusterBorder: c.rule,
        edgeLabelBackground: c.paper,
        fontSize: "15px",
      },
    });
    for (const [i, host] of hosts.entries()) {
      try {
        const { svg } = await mermaid.render(`diagram-${i}-${Date.now()}`, sources[i]);
        host.innerHTML = svg;
        host.querySelector("svg")?.setAttribute("role", "img");
      } catch {
        host.innerHTML = "";
        const pre = document.createElement("pre");
        pre.textContent = sources[i];
        host.append(pre);
      }
    }
  };
  await draw();
  scheme.addEventListener("change", draw);
}
