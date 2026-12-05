// Writes src/zones.txt: each time zone's rough latitude and longitude, from the system tz database.
// src/sky.js reads it to estimate the reader's sunrise and sunset without asking for their location.
// Run again when the tz database changes: node scripts/zones.mjs [/usr/share/zoneinfo]
import { readFileSync, writeFileSync } from "node:fs";

const dir = process.argv[2] ?? "/usr/share/zoneinfo";
const deg = (s, n) => Math.round((s[0] === "-" ? -1 : 1) * (+s.slice(1, 1 + n) + +s.slice(1 + n, 3 + n) / 60));
const coords = new Map();
for (const file of ["zone.tab", "zone1970.tab"]) {
  for (const line of readFileSync(`${dir}/${file}`, "utf8").split("\n")) {
    if (!line || line.startsWith("#")) continue;
    const [, c, name] = line.split("\t");
    const [, lat, lon] = /^([+-]\d+)([+-]\d+)$/.exec(c);
    coords.set(name, [deg(lat, 2), deg(lon, 3)]);
  }
}
// Old and alternate names (Asia/Calcutta, US/Eastern) point at the zone they link to.
for (const line of readFileSync(`${dir}/tzdata.zi`, "utf8").split("\n")) {
  const [kind, target, name] = line.split(" ");
  if (kind === "L" && coords.has(target) && !coords.has(name)) coords.set(name, coords.get(target));
}
const out = [...coords].sort(([a], [b]) => a.localeCompare(b)).map(([n, [a, o]]) => `${n} ${a} ${o}`).join(";");
writeFileSync(new URL("../src/zones.txt", import.meta.url), out + "\n");
console.log(`${coords.size} zones, ${out.length} bytes`);
