// Drives the real server and the native app over SSH, the way a visitor does: connect, read the
// screen, press keys, resize, quit. Needs build/app (npm run build).
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { generateKeyPairSync } from "node:crypto";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import ssh2 from "ssh2";
import xterm from "@xterm/headless";

const PORT = 22000 + Math.floor(Math.random() * 1000);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let server;

before(async () => {
  const dir = mkdtempSync(join(tmpdir(), "term-test-"));
  // ssh2 reads OpenSSH and PKCS#1 keys; an RSA PKCS#1 key keeps this test free of ssh-keygen.
  const rsa = generateKeyPairSync("rsa", { modulusLength: 2048, privateKeyEncoding: { type: "pkcs1", format: "pem" }, publicKeyEncoding: { type: "spki", format: "pem" } });
  writeFileSync(join(dir, "key"), rsa.privateKey);
  server = spawn(process.execPath, ["server.mjs"], { env: { ...process.env, PORT: String(PORT), HOST: "127.0.0.1", HOST_KEY: join(dir, "key") }, stdio: ["ignore", "pipe", "inherit"] });
  await new Promise((resolve) => server.stdout.once("data", resolve));
});
after(() => server.kill());

function connect(cols = 100, rows = 30) {
  return new Promise((resolve, reject) => {
    const term = new xterm.Terminal({ cols, rows, allowProposedApi: true });
    const client = new ssh2.Client();
    const v = { term, client, closed: false, said: "" };
    client
      .on("ready", () => client.shell({ term: "xterm-256color", cols, rows }, (err, stream) => {
        if (err) return reject(err);
        v.stream = stream;
        stream.on("data", (d) => { v.said += d.toString(); term.write(d); });
        stream.on("close", () => { v.closed = true; client.end(); });
        resolve(v);
      }))
      .on("error", reject)
      .connect({ host: "127.0.0.1", port: PORT, username: "anyone" });
  });
}
const screen = (v) => { const b = v.term.buffer.active; return Array.from({ length: v.term.rows }, (_, y) => b.getLine(y).translateToString(true)).join("\n"); };
const statusline = (v) => screen(v).split("\n").at(-2);
async function press(v, keys, wait = 250) { v.stream.write(keys); await sleep(wait); }

test("a visitor sees the home page, header and statusline", async () => {
  const v = await connect();
  await sleep(600);
  const s = screen(v);
  assert.match(s, /owen donckers/);
  assert.match(s, /journal\s+now\s+writing\s+projects\s+stack/);
  assert.match(s, /Hand the busywork to agents/);
  assert.match(statusline(v), /NORMAL\s+README\.md.*Top/);
  v.client.end();
});

test("j, G and gg move through the page", async () => {
  const v = await connect();
  await sleep(500);
  await press(v, "jjj");
  assert.match(statusline(v), /\d+%/);
  await press(v, "G");
  assert.match(statusline(v), /Bot/);
  await press(v, "gg");
  assert.match(statusline(v), /Top/);
  v.client.end();
});

test(":e opens a page by name, Tab completes, Ctrl-o goes back", async () => {
  const v = await connect();
  await sleep(500);
  await press(v, ":e jour\t\r");
  assert.match(statusline(v), /journal\//);
  assert.match(screen(v), /What I worked on each day/);
  await press(v, ":e nosuchpage\r");
  assert.match(screen(v), /E492: No such file: nosuchpage/);
  await press(v, "\x0f");
  assert.match(statusline(v), /README\.md/);
  v.client.end();
});

test("the page follows a resize", async () => {
  const v = await connect(100, 30);
  await sleep(500);
  v.stream.setWindow(12, 60, 0, 0);
  v.term.resize(60, 12);
  await sleep(400);
  assert.equal(screen(v).split("\n").length, 12);
  assert.match(statusline(v), /NORMAL/);
  v.client.end();
});

test(":q ends the visit with a note, and other visitors carry on", async () => {
  const a = await connect();
  const b = await connect();
  await sleep(500);
  await press(a, ":q\r", 600);
  assert.equal(a.closed, true);
  assert.match(a.said, /Close the laptop/);
  await press(b, "j");
  assert.equal(b.closed, false);
  assert.match(statusline(b), /NORMAL/);
  b.client.end();
});

test("commands other than a shell get a note, not a shell", async () => {
  const client = new ssh2.Client();
  const out = await new Promise((resolve, reject) => {
    client.on("ready", () => client.exec("cat /etc/passwd", (err, stream) => {
      if (err) return reject(err);
      let said = "";
      stream.on("data", (d) => { said += d; }).on("close", () => { client.end(); resolve(said); });
    })).on("error", reject).connect({ host: "127.0.0.1", port: PORT, username: "x" });
  });
  assert.match(out, /only shows odonckers\.dev/);
  assert.doesNotMatch(out, /root:/);
});
