// The SSH door to odonckers.dev: `ssh term.odonckers.dev` opens the site in your terminal.
//
// Anyone may come in, with any name and no password or key. The server does one thing: it starts the
// native app (term/app.ts, built to build/app) on a fresh terminal for each visitor and joins the two.
// No shell, no commands, no file access, no forwarding. One app per visitor, so a crash ends one visit.
//
//   PORT       where to listen; 2222 by default, 22 on the server
//   HOST_KEY   the private host key file; the server keeps it in Parameter Store (infra repo)
//   APP        the app to run; build/app beside this file by default
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import ssh2 from "ssh2";
import pty from "node-pty";

const PORT = Number(process.env.PORT ?? 2222);
const HOST = process.env.HOST ?? "::";
const APP = process.env.APP ?? fileURLToPath(new URL("./build/app", import.meta.url));
const HOST_KEY = readFileSync(process.env.HOST_KEY ?? fileURLToPath(new URL("./build/host-key", import.meta.url)));
const MAX_VISITORS = Number(process.env.MAX_VISITORS ?? 60);
const MAX_PER_ADDRESS = 4; // visits open at once from one address
const IDLE_MS = 30 * 60_000; // a visit with no keys for this long ends
const LONGEST_MS = 4 * 60 * 60_000; // and no visit lasts longer than this

let visitors = 0;
const perAddress = new Map();
const log = (event, fields = {}) => console.log(JSON.stringify({ t: new Date().toISOString(), event, visitors, ...fields }));

const goodbye = (why) => `\r\n  ${why}\r\n  The site is also at https://odonckers.dev\r\n\r\n`;

/** Runs the app on its own terminal for one SSH channel, until either side ends. */
function visit(channel, size, env) {
  const app = pty.spawn(APP, [], {
    name: "xterm-256color",
    cols: size.cols,
    rows: size.rows,
    cwd: "/",
    env: { TERM: env.TERM ?? "xterm-256color", COLORTERM: env.COLORTERM ?? "", LANG: "C.UTF-8", HOME: "/" },
  });
  let idle;
  const touch = () => {
    clearTimeout(idle);
    idle = setTimeout(() => end(goodbye("Thirty quiet minutes, so this visit closed. Come back any time.")), IDLE_MS);
  };
  const longest = setTimeout(() => end(goodbye("That was a long visit. Go talk to someone.")), LONGEST_MS);
  let ended = false;
  const end = (note) => {
    if (ended) return;
    ended = true;
    clearTimeout(idle);
    clearTimeout(longest);
    try { app.kill(); } catch {}
    if (note && channel.writable) channel.write(note);
    channel.exit(0);
    channel.end();
  };
  touch();
  app.onData((data) => channel.writable && channel.write(data));
  app.onExit(() => end());
  channel.on("data", (data) => { touch(); app.write(data.toString()); });
  channel.on("close", () => end());
  channel.on("error", () => end());
  return { resize: (cols, rows) => { try { app.resize(Math.max(cols, 20), Math.max(rows, 6)); } catch {} } };
}

const server = new ssh2.Server({ hostKeys: [HOST_KEY], ident: "odonckers.dev" }, (client, info) => {
  const address = info.ip;
  const open = (perAddress.get(address) ?? 0) + 1;
  if (visitors >= MAX_VISITORS || open > MAX_PER_ADDRESS) {
    log("refused", { reason: visitors >= MAX_VISITORS ? "full" : "per-address" });
    client.end();
    return;
  }
  visitors++;
  perAddress.set(address, open);
  log("connect");
  let left = false;
  const leave = () => {
    if (left) return;
    left = true;
    visitors--;
    const n = (perAddress.get(address) ?? 1) - 1;
    if (n > 0) perAddress.set(address, n);
    else perAddress.delete(address);
    log("disconnect");
  };
  client.on("close", leave);
  client.on("error", () => {});

  // Everyone is welcome: any name, no password, no key.
  client.on("authentication", (ctx) => ctx.accept());
  client.on("ready", () => {
    client.on("session", (accept) => {
      const session = accept();
      let size = { cols: 80, rows: 24 };
      let env = {};
      let running = null;
      session.on("env", (ok, _no, e) => { if (e.key === "TERM" || e.key === "COLORTERM") env[e.key] = e.val; ok?.(); });
      session.on("pty", (ok, _no, p) => { size = { cols: p.cols || 80, rows: p.rows || 24 }; env.TERM ??= p.term; ok?.(); });
      session.on("window-change", (ok, _no, p) => { ok?.(); running?.resize(p.cols, p.rows); });
      session.on("shell", (ok) => {
        const channel = ok();
        running = visit(channel, size, env);
      });
      // `ssh term.odonckers.dev some-command` gets a note instead of a shell.
      session.on("exec", (ok) => {
        const channel = ok();
        channel.write("This server only shows odonckers.dev. Run `ssh term.odonckers.dev` on its own.\r\n");
        channel.exit(0);
        channel.end();
      });
      session.on("subsystem", (_ok, no) => no?.());
      session.on("sftp", (_ok, no) => no?.());
    });
    client.on("request", (_ok, no) => no?.()); // no port forwarding
    client.on("tcpip", (_ok, no) => no?.());
  });
});

server.on("error", (e) => { log("error", { message: e.message }); process.exit(1); });
server.listen(PORT, HOST, () => log("listening", { port: PORT }));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => { log("stopping"); server.close(); process.exit(0); });
