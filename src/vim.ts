// The page answers to a small set of Neovim keys. Everything here is extra:
// with scripting off the page reads and links work the same.

const QUIT = "You can’t quit a web page. You can close the laptop, though. Go talk to someone.";

export function startVim() {
  const dialog = document.querySelector<HTMLDialogElement>(".cmdline")!;
  const input = dialog.querySelector<HTMLInputElement>("input")!;
  const mode = document.querySelector<HTMLElement>("[data-mode]")!;
  const fileName = document.querySelector<HTMLElement>("[data-file-name]")!;
  const msg = document.querySelector<HTMLElement>("[data-msg]")!;
  const pct = document.querySelector<HTMLElement>("[data-pct]")!;
  const targets: Record<string, string> = JSON.parse(document.getElementById("targets")!.textContent || "{}");
  // Leaf sections only: main carries a fallback name but holds sections of its own.
  const sections = () =>
    [...document.querySelectorAll<HTMLElement>("[data-file]")].filter((s) => !s.querySelector("[data-file]") && s.getClientRects().length > 0);
  const pad = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const smooth = matchMedia("(prefers-reduced-motion: no-preference)").matches ? "smooth" : "auto";

  const say = (text: string) => { msg.textContent = text; };

  // The rail's section links. On the home page the one for the section in view is marked as you scroll.
  const railLinks = new Map([...document.querySelectorAll<HTMLAnchorElement>("[data-section]")].map((a) => [a.dataset.section!, a]));
  const markSection = (id: string | undefined) => {
    for (const [key, a] of railLinks) {
      if (key === id) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    }
  };

  // Statusline: which "file" is under the reader, and how far down they are.
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const y = scrollY;
    pct.textContent = y <= 2 ? "Top" : y >= max - 2 ? "Bot" : `${Math.round((y / max) * 100)}%`;
    const mid = innerHeight * 0.35;
    let current: HTMLElement | undefined;
    for (const s of sections()) if (s.getBoundingClientRect().top <= mid) current = s;
    fileName.textContent = (current ?? document.querySelector<HTMLElement>("main"))?.dataset.file ?? "";
    // Past the last section (the footer), the last one stays marked; above the first (the hero), none is.
    const tracked = sections().filter((s) => railLinks.has(s.id));
    const inView = y >= max - 2 ? tracked.at(-1) : [...tracked].reverse().find((s) => s.getBoundingClientRect().top <= mid);
    markSection(inView?.id);
  };
  let ticking = false;
  addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); }
  }, { passive: true });
  onScroll();

  const jump = (dir: 1 | -1) => {
    const list = sections();
    const top = (el: HTMLElement) => el.getBoundingClientRect().top;
    const edge = pad();
    const target = dir === 1 ? list.find((s) => top(s) > edge + 8) : [...list].reverse().find((s) => top(s) < edge - 8);
    if (target) target.scrollIntoView({ behavior: smooth, block: "start" });
    else scrollTo({ top: dir === 1 ? document.documentElement.scrollHeight : 0, behavior: smooth });
  };

  const openCmd = () => {
    say("");
    mode.textContent = "COMMAND";
    input.value = "";
    dialog.show();
    input.focus();
  };
  const closeCmd = () => { dialog.close(); mode.textContent = "NORMAL"; };

  const go = (href: string) => { location.href = href; };

  const run = (raw: string) => {
    const cmd = raw.trim().replace(/^:/, "");
    if (!cmd) return;
    const [head, ...rest] = cmd.split(/\s+/);
    const arg = rest.join(" ");
    if (/^(q|q!|qa|qa!|wq|x|quit)$/.test(head)) return say(QUIT);
    if (head === "w") return say("Nothing to write. It’s all Markdown in the repo.");
    if (head === "h" || head === "help") {
      const keys = document.getElementById("keys");
      return keys ? keys.scrollIntoView({ behavior: smooth }) : go(`${targets.home}#keys`);
    }
    if (head === "$") return scrollTo({ top: document.documentElement.scrollHeight, behavior: smooth });
    if (/^\d+$/.test(head)) return scrollTo({ top: 0, behavior: smooth });
    if ((head === "e" || head === "edit") && arg) {
      const key = Object.keys(targets).find((k) => k === arg) ?? Object.keys(targets).find((k) => k.startsWith(arg));
      return key ? go(targets[key]) : say(`E492: No such file: ${arg}`);
    }
    if (targets[head]) return go(targets[head]);
    say(`E492: Not an editor command: ${cmd}`);
  };

  dialog.querySelector("form")!.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = input.value;
    closeCmd();
    run(value);
  });
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); closeCmd(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); closeCmd(); }
    if (e.key === "Tab") {
      e.preventDefault();
      const [head, arg = ""] = input.value.split(/\s+/, 2);
      if (head === "e" || head === "edit") {
        const hits = Object.keys(targets).filter((k) => k.startsWith(arg));
        if (hits.length) input.value = `${head} ${hits[0]}`;
      } else {
        const hit = ["help", "journal", "articles", "projects", "now", "stack", "home", "quit"].find((c) => c.startsWith(head));
        if (hit) input.value = hit;
      }
    }
  });
  document.querySelectorAll("[data-open-cmd]").forEach((b) => b.addEventListener("click", openCmd));

  // On a phone the rail opens from the corner; a link or Escape closes it.
  const toggle = document.querySelector<HTMLButtonElement>("[data-rail-toggle]");
  const rail = document.querySelector<HTMLElement>("#rail");
  const setRail = (open: boolean) => {
    document.documentElement.classList.toggle("rail-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
    if (open) rail?.querySelector<HTMLElement>("a")?.focus();
  };
  toggle?.addEventListener("click", () => setRail(!document.documentElement.classList.contains("rail-open")));
  rail?.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) setRail(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && document.documentElement.classList.contains("rail-open")) { setRail(false); toggle?.focus(); } });

  let pending = "";
  addEventListener("keydown", (e) => {
    if (e.defaultPrevented) return;
    // ⌘K or Ctrl+K opens the command line too, the way a search field opens on a Mac.
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !dialog.open) { e.preventDefault(); return openCmd(); }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target as HTMLElement;
    if (dialog.open || t.closest("input, textarea, select, [contenteditable]")) return;
    const k = e.key;
    if (k === ":") { e.preventDefault(); return openCmd(); }
    if (k === "j") return jump(1);
    if (k === "k") return jump(-1);
    if (k === "G") return scrollTo({ top: document.documentElement.scrollHeight, behavior: smooth });
    if (k === "?") return run("help");
    if (k === "g") {
      if (pending === "g") { pending = ""; return scrollTo({ top: 0, behavior: smooth }); }
      pending = "g";
      setTimeout(() => { pending = ""; }, 600);
      return;
    }
    if (k === "Escape") say("");
  });
}
