// Copies the official brand marks the site uses from Simple Icons (CC0) into src/logos/.
// The marks are the brands' own; we never redraw them. Run `node scripts/logos.mjs` after adding a `logo:` to a
// file in src/content/tech/, then commit src/logos/.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const VERSION = "16.39.0";
const root = new URL("..", import.meta.url).pathname;
// Marks the site shows outside the stack: the GitHub, X and LinkedIn links in the sidebar.
const extra = ["github", "x"];
// Marks Simple Icons later dropped at the brand's request, taken from the last release that had them.
const older = { linkedin: "13.21.0" };

const techDir = join(root, "src/content/tech");
const fromTech = readdirSync(techDir)
  .filter((f) => f.endsWith(".md"))
  .map((f) => readFileSync(join(techDir, f), "utf8").match(/^logo:\s*([\w-]+)\s*$/m)?.[1])
  .filter(Boolean);
const slugs = [...new Set([...fromTech, ...extra])].sort();

const tmp = mkdtempSync(join(tmpdir(), "simple-icons-"));
// Unpacks one release of Simple Icons and returns its icons folder.
const unpack = (version) => {
  const dir = join(tmp, version);
  mkdirSync(dir);
  execFileSync("npm", ["pack", `simple-icons@${version}`, "--silent"], { cwd: dir });
  execFileSync("tar", ["xzf", `simple-icons-${version}.tgz`], { cwd: dir });
  return join(dir, "package/icons");
};
try {
  const icons = { [VERSION]: unpack(VERSION) };
  for (const v of new Set(Object.values(older))) icons[v] = unpack(v);
  const out = join(root, "src/logos");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out);
  for (const slug of [...slugs, ...Object.keys(older)]) {
    const svg = readFileSync(join(icons[older[slug] ?? VERSION], `${slug}.svg`), "utf8")
      .replace(/<title>.*?<\/title>/, "")
      .replace(' role="img"', "")
      .replace("<svg ", '<svg fill="currentColor" ');
    writeFileSync(join(out, `${slug}.svg`), svg.trim() + "\n");
  }
  console.log(`${slugs.length + Object.keys(older).length} marks from Simple Icons written to src/logos/`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
